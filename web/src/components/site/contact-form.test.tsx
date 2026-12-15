import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "@/components/site/contact-form";
import { buildEnquiryMailto } from "@/lib/contact";

const originalLocation = window.location;
let fakeLocation: { href: string };

beforeEach(() => {
  fakeLocation = { href: "http://localhost/contact" };
  Object.defineProperty(window, "location", {
    configurable: true,
    writable: true,
    value: fakeLocation,
  });
});

afterEach(() => {
  Object.defineProperty(window, "location", {
    configurable: true,
    writable: true,
    value: originalLocation,
  });
});

const field = (name: RegExp) => screen.getByLabelText(name);
const submit = () => screen.getByRole("button", { name: /send enquiry/i });

describe("ContactForm", () => {
  it("labels every field accessibly", () => {
    render(<ContactForm />);
    expect(screen.getByRole("textbox", { name: /^name$/i })).toHaveAttribute("id", "name");
    expect(screen.getByRole("textbox", { name: /^email$/i })).toHaveAttribute("id", "email");
    expect(screen.getByRole("textbox", { name: /phone/i })).toHaveAttribute("id", "phone");
    expect(screen.getByRole("textbox", { name: /dates/i })).toHaveAttribute("id", "dates");
    expect(screen.getByRole("textbox", { name: /message/i })).toHaveAttribute("id", "message");
  });

  it('has a submit button "Send enquiry"', () => {
    render(<ContactForm />);
    const btn = submit();
    expect(btn).toHaveAttribute("type", "submit");
    expect(btn).toHaveTextContent("Send enquiry");
  });

  it("shows no errors, no aria-invalid and no status before submitting", () => {
    render(<ContactForm />);
    expect(screen.queryByText(/please/i)).toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
    for (const n of [/^name$/i, /^email$/i, /message/i]) {
      expect(field(n)).not.toHaveAttribute("aria-invalid");
      expect(field(n)).not.toHaveAttribute("aria-describedby");
    }
  });

  it("submitting empty shows 3 linked errors and does not navigate", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.click(submit());

    const cases: [RegExp, string][] = [
      [/^name$/i, "Please tell us your name"],
      [/^email$/i, "Please enter a valid email"],
      [/message/i, "Please add a short message"],
    ];
    for (const [label, msg] of cases) {
      const input = field(label);
      expect(input).toHaveAttribute("aria-invalid", "true");
      const id = input.getAttribute("aria-describedby");
      expect(id).toBeTruthy();
      const errEl = document.getElementById(id!);
      expect(errEl).not.toBeNull();
      expect(errEl).toHaveTextContent(msg);
      expect(input).toHaveAccessibleDescription(msg);
    }
    expect(field(/phone/i)).not.toHaveAttribute("aria-invalid");
    expect(field(/dates/i)).not.toHaveAttribute("aria-invalid");
    expect(fakeLocation.href).toBe("http://localhost/contact");
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("whitespace-only fields are still rejected and do not navigate", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(field(/^name$/i), "   ");
    await user.type(field(/^email$/i), "   ");
    await user.type(field(/message/i), "   ");
    await user.click(submit());
    expect(screen.getByText("Please tell us your name")).toBeInTheDocument();
    expect(screen.getByText("Please enter a valid email")).toBeInTheDocument();
    expect(screen.getByText("Please add a short message")).toBeInTheDocument();
    expect(fakeLocation.href).toBe("http://localhost/contact");
  });

  it("fixing a field and resubmitting clears only that error", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.click(submit());
    await user.type(field(/^name$/i), "Asha");
    await user.click(submit());

    expect(screen.queryByText("Please tell us your name")).toBeNull();
    expect(field(/^name$/i)).not.toHaveAttribute("aria-invalid");
    expect(field(/^name$/i)).not.toHaveAttribute("aria-describedby");
    expect(screen.getByText("Please enter a valid email")).toBeInTheDocument();
    expect(screen.getByText("Please add a short message")).toBeInTheDocument();
    expect(fakeLocation.href).toBe("http://localhost/contact");
  });

  it("an invalid email (a@b) keeps the email error after resubmit", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(field(/^name$/i), "Asha");
    await user.type(field(/^email$/i), "a@b");
    await user.type(field(/message/i), "Hi");
    await user.click(submit());
    expect(field(/^email$/i)).toHaveAttribute("aria-invalid", "true");
    expect(field(/^email$/i)).toHaveAccessibleDescription("Please enter a valid email");
    expect(fakeLocation.href).toBe("http://localhost/contact");
  });

  it("a valid submit sets window.location.href to the mailto and shows the status", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(field(/^name$/i), "Asha Rao");
    await user.type(field(/^email$/i), " guest@example.co.in ");
    await user.type(field(/phone/i), "+91 98765 43210");
    await user.type(field(/dates/i), "12-14 March");
    await user.type(field(/message/i), "Two nights & a & b?");
    await user.click(submit());

    expect(fakeLocation.href).toBe(
      buildEnquiryMailto({
        name: "Asha Rao",
        email: " guest@example.co.in ",
        phone: "+91 98765 43210",
        dates: "12-14 March",
        message: "Two nights & a & b?",
      }),
    );
    expect(fakeLocation.href.startsWith("mailto:stay@nakshatra.retreat?subject=")).toBe(true);
    expect(screen.getByRole("status")).toHaveTextContent("Opening your email app…");
    expect(screen.queryByText(/^Please /)).toBeNull();
  });

  it("valid submit after errors clears all errors and navigates", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.click(submit());
    await user.type(field(/^name$/i), "A");
    await user.type(field(/^email$/i), "a@b.co");
    await user.type(field(/message/i), "x");
    await user.click(submit());
    expect(screen.queryByText(/^Please /)).toBeNull();
    for (const n of [/^name$/i, /^email$/i, /message/i]) {
      expect(field(n)).not.toHaveAttribute("aria-invalid");
    }
    expect(fakeLocation.href.startsWith("mailto:")).toBe(true);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("hides the status again if a later submit is invalid", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(field(/^name$/i), "A");
    await user.type(field(/^email$/i), "a@b.co");
    await user.type(field(/message/i), "x");
    await user.click(submit());
    expect(screen.getByRole("status")).toBeInTheDocument();
    await user.clear(field(/message/i));
    await user.click(submit());
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.getByText("Please add a short message")).toBeInTheDocument();
  });
});
