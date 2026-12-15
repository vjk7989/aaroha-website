import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Booking } from "@/components/site/booking";

// Fixed "today": Wed 10 Jun 2026, midday. Only Date is faked so user-event and
// Radix timers keep running normally.
const TODAY = new Date(2026, 5, 10, 12, 0, 0);

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true, toFake: ["Date"] });
  vi.setSystemTime(TODAY);
});

afterEach(() => {
  vi.useRealTimers();
});

function checkInButton() {
  return screen.getByRole("button", { name: /check-in/i });
}
function checkOutButton() {
  return screen.getByRole("button", { name: /check-out/i });
}
/** Secondary action: the mailto link. */
function emailLink() {
  return screen.getByRole("link", { name: /request by email/i });
}
/** Primary action: the wa.me link. */
function waLink() {
  return screen.getByRole("link", { name: /request on whatsapp/i });
}
function bodyOf(href: string) {
  const m = href.match(/[?&]body=([^&]*)/);
  return m ? decodeURIComponent(m[1]) : "";
}
function waTextOf(href: string) {
  const m = href.match(/^https:\/\/wa\.me\/919742722000\?text=([^&]*)$/);
  return m ? decodeURIComponent(m[1]) : "";
}
function emailBody() {
  return bodyOf(emailLink().getAttribute("href")!);
}
function waText() {
  return waTextOf(waLink().getAttribute("href")!);
}
/** Day button in the open calendar grid with the given day-of-month text. */
function dayButton(grid: HTMLElement, day: number) {
  const matches = within(grid)
    .getAllByRole("button")
    .filter((b) => b.textContent?.trim() === String(day));
  expect(matches).toHaveLength(1);
  return matches[0];
}

async function openCalendar(user: ReturnType<typeof userEvent.setup>) {
  await user.click(checkInButton());
  return screen.findByRole("grid");
}

describe("Booking", () => {
  it("renders a section with id=book and the h2", () => {
    const { container } = render(<Booking />);
    expect(container.querySelector("section#book")).not.toBeNull();
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Find your dates",
    );
  });

  it("shows 'Select date' on both triggers initially", () => {
    render(<Booking />);
    expect(checkInButton()).toHaveTextContent("Select date");
    expect(checkOutButton()).toHaveTextContent("Select date");
  });

  it("shows the empty summary initially", () => {
    render(<Booking />);
    expect(
      screen.getByText("Select your dates to see your stay"),
    ).toBeInTheDocument();
  });

  it("defaults guests to 2 and both steppers are enabled", () => {
    render(<Booking />);
    expect(emailBody()).toContain("Guests: 2");
    expect(waText().split("\n")).toContain("Guests: 2");
    expect(screen.getByRole("button", { name: "Increase guests" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Decrease guests" })).toBeEnabled();
  });

  it("increases guests up to 12 and then disables Increase", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    const inc = screen.getByRole("button", { name: "Increase guests" });
    for (let i = 0; i < 9; i++) await user.click(inc);
    expect(emailBody()).toContain("Guests: 11");
    expect(waText().split("\n")).toContain("Guests: 11");
    expect(inc).toBeEnabled();
    await user.click(inc);
    expect(emailBody()).toContain("Guests: 12");
    expect(waText().split("\n")).toContain("Guests: 12");
    expect(inc).toBeDisabled();
    await user.click(inc); // no-op when disabled
    expect(emailBody()).toContain("Guests: 12");
    expect(waText().split("\n")).toContain("Guests: 12");
    expect(waText()).not.toContain("Guests: 13");
  });

  it("decreases guests down to 1 and then disables Decrease", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    const dec = screen.getByRole("button", { name: "Decrease guests" });
    await user.click(dec);
    expect(emailBody()).toContain("Guests: 1");
    expect(waText().split("\n")).toContain("Guests: 1");
    expect(dec).toBeDisabled();
    await user.click(dec);
    expect(emailBody()).toContain("Guests: 1");
    expect(emailBody()).not.toContain("Guests: 0");
    expect(waText().split("\n")).toContain("Guests: 1");
    expect(waText()).not.toContain("Guests: 0");
  });

  it("the Request by email link is a mailto to the stay address", () => {
    render(<Booking />);
    expect(emailLink().getAttribute("href")).toMatch(
      /^mailto:stay@nakshatra\.retreat/,
    );
  });

  it("the Request on WhatsApp link is a wa.me link opening in a new tab", () => {
    render(<Booking />);
    const link = waLink();
    expect(link.getAttribute("href")).toMatch(
      /^https:\/\/wa\.me\/919742722000\?text=/,
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel") ?? "").toMatch(/\bnoopener\b/);
  });

  it("the WhatsApp link is the primary action, before the email link", () => {
    render(<Booking />);
    const wa = waLink();
    const mail = emailLink();
    expect(
      wa.compareDocumentPosition(mail) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    // Email link is not a new-tab link.
    expect(mail).not.toHaveAttribute("target");
  });

  it("shows the check-in and check-out timing chips", () => {
    render(<Booking />);
    expect(screen.getByText("Check-in from 2:00 PM")).toBeInTheDocument();
    expect(screen.getByText("Check-out by 11:00 AM")).toBeInTheDocument();
  });

  it("shows a calendar legend listing Available, Booked and Selected", () => {
    render(<Booking />);
    const legend = screen.getByText("Available").closest("ul")!;
    expect(legend).not.toBeNull();
    const items = within(legend)
      .getAllByRole("listitem")
      .map((li) => li.textContent?.trim());
    expect(items).toEqual(["Available", "Booked", "Selected"]);
  });

  it("with no dates the WhatsApp text uses flexible wording and the timings", () => {
    render(<Booking />);
    const lines = waText().split("\n");
    expect(lines).toContain("Check-in: flexible (from 2:00 PM)");
    expect(lines).toContain("Check-out: flexible (by 11:00 AM)");
    expect(waText()).not.toContain("Nights:");
  });

  it("the mailto Guests line updates when the count changes", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    await user.click(screen.getByRole("button", { name: "Increase guests" }));
    const body = emailBody();
    expect(body).toContain("Guests: 3");
    expect(body).not.toContain("Guests: 2");
    const text = waText();
    expect(text.split("\n")).toContain("Guests: 3");
    expect(text).not.toContain("Guests: 2");
  });

  it("with no dates the mailto subject says flexible dates", () => {
    render(<Booking />);
    const href = emailLink().getAttribute("href")!;
    const subject = decodeURIComponent(href.match(/subject=([^&]*)/)![1]);
    expect(subject).toContain("flexible dates");
  });

  it("clicking Check-in opens a calendar grid", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    expect(screen.queryByRole("grid")).toBeNull();
    const grid = await openCalendar(user);
    expect(grid).toBeInTheDocument();
  });

  it("clicking Check-out also opens the calendar", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    await user.click(checkOutButton());
    expect(await screen.findByRole("grid")).toBeInTheDocument();
  });

  it("disables past days and leaves today and future days enabled", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    const grid = await openCalendar(user);
    expect(dayButton(grid, 9)).toBeDisabled();
    expect(dayButton(grid, 8)).toBeDisabled();
    expect(dayButton(grid, 10)).toBeEnabled();
    expect(dayButton(grid, 11)).toBeEnabled();
  });

  it("clicking a past day does not select it", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    const grid = await openCalendar(user);
    await user.click(dayButton(grid, 5));
    expect(checkInButton()).toHaveTextContent("Select date");
  });

  it("picking two future days updates both triggers and the summary", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    const grid = await openCalendar(user);
    await user.click(dayButton(grid, 15));
    await user.click(dayButton(grid, 18));

    await waitFor(() =>
      expect(checkInButton()).toHaveTextContent("Mon, 15 Jun"),
    );
    expect(checkOutButton()).toHaveTextContent("Thu, 18 Jun");
    expect(screen.getByText("3 nights · 2 guests")).toBeInTheDocument();

    const body = emailBody();
    expect(body).toContain("Check-in: 15 Jun 2026");
    expect(body).toContain("Check-out: 18 Jun 2026");
    expect(body).toContain("Nights: 3");

    const lines = waText().split("\n");
    expect(lines).toContain("Check-in: 15 Jun 2026 (from 2:00 PM)");
    expect(lines).toContain("Check-out: 18 Jun 2026 (by 11:00 AM)");
    expect(lines).toContain("Nights: 3");
    expect(lines).toContain("Guests: 2");
    // Calendar closes once a full range is picked.
    await waitFor(() => expect(screen.queryByRole("grid")).toBeNull());
  });

  it("uses singular '1 night' and '1 guest'", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    await user.click(screen.getByRole("button", { name: "Decrease guests" }));
    const grid = await openCalendar(user);
    await user.click(dayButton(grid, 15));
    await user.click(dayButton(grid, 16));
    expect(await screen.findByText("1 night · 1 guest")).toBeInTheDocument();
  });

  it("summary guest count follows the stepper after dates are picked", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    const grid = await openCalendar(user);
    await user.click(dayButton(grid, 15));
    await user.click(dayButton(grid, 16));
    expect(await screen.findByText("1 night · 2 guests")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Increase guests" }));
    expect(screen.getByText("1 night · 3 guests")).toBeInTheDocument();
    const lines = waText().split("\n");
    expect(lines).toContain("Nights: 1");
    expect(lines).toContain("Guests: 3");
  });

  it("with only a check-in picked, the summary stays empty", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    const grid = await openCalendar(user);
    await user.click(dayButton(grid, 15));
    expect(
      screen.getByText("Select your dates to see your stay"),
    ).toBeInTheDocument();
    expect(emailBody()).not.toContain("Nights:");
    expect(waText()).not.toContain("Nights:");
    expect(waText().split("\n")).toContain("Check-in: 15 Jun 2026 (from 2:00 PM)");
    expect(waText().split("\n")).toContain("Check-out: flexible (by 11:00 AM)");
  });
});
