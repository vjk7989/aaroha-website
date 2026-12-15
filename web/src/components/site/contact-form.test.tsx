import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "@/components/site/contact-form";
import { buildEnquiryWhatsApp } from "@/lib/contact";

let openSpy: ReturnType<typeof vi.fn>;
const originalOpen = window.open;

beforeEach(() => {
  openSpy = vi.fn();
  window.open = openSpy as unknown as typeof window.open;
});

afterEach(() => {
  window.open = originalOpen;
});

const submit = () => screen.getByRole("button", { name: /send on whatsapp/i });

describe("ContactForm", () => {
  it("labels every field accessibly", () => {
    render(<ContactForm />);
    expect(screen.getByRole("textbox", { name: /^name$/i })).toHaveAttribute("id", "name");
    expect(screen.getByRole("textbox", { name: /phone/i })).toHaveAttribute("id", "phone");
    expect(screen.getByRole("textbox", { name: /occasion/i })).toHaveAttribute("id", "occasion");
    expect(screen.getByRole("textbox", { name: /date/i })).toHaveAttribute("id", "date");
    expect(screen.getByRole("textbox", { name: /guests/i })).toHaveAttribute("id", "guests");
    expect(screen.getByRole("textbox", { name: /message/i })).toHaveAttribute("id", "message");
  });

  it("has no email field at all", () => {
    const { container } = render(<ContactForm />);
    expect(screen.queryByLabelText(/email/i)).toBeNull();
    expect(container.querySelector('input[type="email"]')).toBeNull();
    expect(container.querySelector('[name="email"], #email')).toBeNull();
    expect(container.innerHTML).not.toContain("mailto:");
  });

  it('has a submit button "Send on WhatsApp"', () => {
    render(<ContactForm />);
    expect(submit()).toHaveAttribute("type", "submit");
  });

  it("starts with no errors and no aria-invalid", () => {
    render(<ContactForm />);
    expect(screen.getByLabelText(/^name$/i)).not.toHaveAttribute("aria-invalid");
    expect(screen.getByLabelText(/message/i)).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("empty submit shows inline errors with aria-invalid/aria-describedby and does not open WhatsApp", async () => {
    const user = userEvent.setup();
    const { container } = render(<ContactForm />);
    await user.click(submit());
    const name = screen.getByLabelText(/^name$/i);
    const message = screen.getByLabelText(/message/i);
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name).toHaveAttribute("aria-describedby", "name-error");
    expect(message).toHaveAttribute("aria-invalid", "true");
    expect(message).toHaveAttribute("aria-describedby", "message-error");
    expect(container.querySelector("#name-error")?.textContent).toBeTruthy();
    expect(container.querySelector("#message-error")?.textContent).toBeTruthy();
    expect(openSpy).not.toHaveBeenCalled();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("whitespace-only name and message are rejected", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(screen.getByLabelText(/^name$/i), "   ");
    await user.type(screen.getByLabelText(/message/i), "   ");
    await user.click(submit());
    expect(screen.getByLabelText(/^name$/i)).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText(/message/i)).toHaveAttribute("aria-invalid", "true");
    expect(openSpy).not.toHaveBeenCalled();
  });

  it("only the missing field is flagged", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(screen.getByLabelText(/^name$/i), "Asha");
    await user.click(submit());
    expect(screen.getByLabelText(/^name$/i)).not.toHaveAttribute("aria-invalid");
    expect(screen.getByLabelText(/message/i)).toHaveAttribute("aria-invalid", "true");
    expect(openSpy).not.toHaveBeenCalled();
  });

  it("valid submit (phone empty) opens the WhatsApp link in a new tab", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(screen.getByLabelText(/^name$/i), "Asha");
    await user.type(screen.getByLabelText(/message/i), "Hello there");
    await user.click(submit());
    expect(openSpy).toHaveBeenCalledTimes(1);
    const [url, target] = openSpy.mock.calls[0];
    expect(url).toBe(
      buildEnquiryWhatsApp({
        name: "Asha",
        phone: "",
        occasion: "",
        date: "",
        guests: "",
        message: "Hello there",
      }),
    );
    expect(String(url)).toMatch(/^https:\/\/wa\.me\/919742722000\?text=/);
    expect(target).toBe("_blank");
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("valid submit carries optional fields into the WhatsApp text", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(screen.getByLabelText(/^name$/i), "Asha");
    await user.type(screen.getByLabelText(/phone/i), "98450 00000");
    await user.type(screen.getByLabelText(/occasion/i), "Birthday");
    await user.type(screen.getByLabelText(/guests/i), "30");
    await user.type(screen.getByLabelText(/message/i), "Hi");
    await user.click(submit());
    const text = decodeURIComponent(String(openSpy.mock.calls[0][0]).split("?text=")[1]);
    const lines = text.split("\n");
    expect(lines).toContain("Name: Asha");
    expect(lines).toContain("Phone: 98450 00000");
    expect(lines).toContain("Occasion: Birthday");
    expect(lines).toContain("Guests: 30");
    expect(text).not.toContain("Date:");
  });

  it("fixing errors and resubmitting clears aria-invalid and opens WhatsApp", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.click(submit());
    await user.type(screen.getByLabelText(/^name$/i), "Asha");
    await user.type(screen.getByLabelText(/message/i), "Hi");
    await user.click(submit());
    expect(screen.getByLabelText(/^name$/i)).not.toHaveAttribute("aria-invalid");
    expect(screen.getByLabelText(/^name$/i)).not.toHaveAttribute("aria-describedby");
    expect(openSpy).toHaveBeenCalledTimes(1);
  });
});
