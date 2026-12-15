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
  return screen.findByRole("dialog", { name: "Plan your occasion" });
}

describe("BookingFab", () => {
  it("renders a button labelled 'Book a stay' and no open dialog", () => {
    render(<BookingFab />);
    expect(trigger()).toHaveAttribute("type", "button");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("clicking it opens a dialog titled 'Plan your occasion'", async () => {
    const user = userEvent.setup();
    render(<BookingFab />);
    const dialog = await openPanel(user);
    expect(
      within(dialog).getByRole("heading", { name: "Plan your occasion" }),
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
    expect(items[0]).toHaveTextContent("1Choose a format & date");
    expect(items[1]).toHaveTextContent("2Send on WhatsApp");
    expect(items[2]).toHaveTextContent("3We confirm & plan the details");
  });

  it("the dialog contains the BookingForm (format toggle, guests, WhatsApp link)", async () => {
    const user = userEvent.setup();
    render(<BookingFab />);
    const dialog = await openPanel(user);
    expect(within(dialog).getByRole("group", { name: "Format" })).toBeInTheDocument();
    expect(
      within(dialog).getByRole("button", { name: "Increase guests" }),
    ).toBeInTheDocument();
    const wa = within(dialog).getByRole("link", { name: /request on whatsapp/i });
    expect(wa.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/919742722000\?text=/);
    expect(wa).toHaveAttribute("target", "_blank");
    expect(dialog.innerHTML).not.toContain("mailto:");
  });

  it("Escape closes the dialog", async () => {
    const user = userEvent.setup();
    render(<BookingFab />);
    await openPanel(user);
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("can be reopened after closing", async () => {
    const user = userEvent.setup();
    render(<BookingFab />);
    await openPanel(user);
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(await openPanel(user)).toBeInTheDocument();
  });

  // ADR-18: 48px tall on mobile, 56px from md.
  it("the trigger is h-12 on mobile and md:h-14 from md (not a fixed h-14)", () => {
    render(<BookingFab />);
    expect(trigger()).toHaveClass("h-12", "md:h-14");
    expect(trigger()).not.toHaveClass("h-14");
  });

  it("the trigger keeps a visible 'Book' label and an aria-hidden icon", () => {
    render(<BookingFab />);
    expect(within(trigger()).getByText("Book")).toBeVisible();
    expect(trigger().querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });
});
