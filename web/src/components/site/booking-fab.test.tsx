import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BookingFab } from "@/components/site/booking-fab";

const TODAY = new Date(2026, 5, 10, 12, 0, 0);

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true, toFake: ["Date"] });
  vi.setSystemTime(TODAY);
});

afterEach(() => {
  vi.useRealTimers();
});

function trigger() {
  return screen.getByRole("button", { name: "Book a stay" });
}

async function openPanel(user: ReturnType<typeof userEvent.setup>) {
  await user.click(trigger());
  return screen.findByRole("dialog", { name: "Plan your stay" });
}

describe("BookingFab", () => {
  it("renders a button with accessible name 'Book a stay' and no open dialog", () => {
    render(<BookingFab />);
    expect(trigger()).toBeInTheDocument();
    expect(trigger()).toHaveAttribute("type", "button");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("clicking it opens a dialog titled 'Plan your stay'", async () => {
    const user = userEvent.setup();
    render(<BookingFab />);
    const dialog = await openPanel(user);
    expect(
      within(dialog).getByRole("heading", { name: "Plan your stay" }),
    ).toBeInTheDocument();
  });

  it("the dialog shows the check-in and check-out timings", async () => {
    const user = userEvent.setup();
    render(<BookingFab />);
    const dialog = await openPanel(user);
    expect(
      within(dialog).getByText(/Check-in from 2:00 PM · Check-out by 11:00 AM/),
    ).toBeInTheDocument();
  });

  it("the dialog lists the 3 'How booking works' steps in order", async () => {
    const user = userEvent.setup();
    render(<BookingFab />);
    const dialog = await openPanel(user);
    const heading = within(dialog).getByText("How booking works");
    const list = heading.parentElement!.querySelector("ol")!;
    expect(list).not.toBeNull();
    const items = within(list).getAllByRole("listitem");
    expect(items).toHaveLength(3);
    expect(items[0]).toHaveTextContent("1Pick dates & guests");
    expect(items[1]).toHaveTextContent("2Send on WhatsApp");
    expect(items[2]).toHaveTextContent("3We confirm availability & rates");
  });

  it("the dialog contains a working BookingForm (guests stepper + WhatsApp link)", async () => {
    const user = userEvent.setup();
    render(<BookingFab />);
    const dialog = await openPanel(user);
    const inc = within(dialog).getByRole("button", { name: "Increase guests" });
    expect(
      within(dialog).getByRole("button", { name: "Decrease guests" }),
    ).toBeInTheDocument();
    const wa = within(dialog).getByRole("link", { name: /request on whatsapp/i });
    expect(wa.getAttribute("href")).toMatch(
      /^https:\/\/wa\.me\/919742722000\?text=/,
    );
    expect(wa).toHaveAttribute("target", "_blank");
    const text = () =>
      decodeURIComponent(wa.getAttribute("href")!.split("?text=")[1]);
    expect(text().split("\n")).toContain("Guests: 2");
    await user.click(inc);
    expect(text().split("\n")).toContain("Guests: 3");
    expect(
      within(dialog).getByRole("link", { name: /request by email/i }),
    ).toBeInTheDocument();
  });

  it("closes on Escape", async () => {
    const user = userEvent.setup();
    render(<BookingFab />);
    await openPanel(user);
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(trigger()).toBeInTheDocument();
  });
});
