import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Booking } from "@/components/site/booking";
import { bookedRanges } from "@/lib/availability";

// Fixed "today": Wed 10 Jun 2026, midday. Only Date is faked so user-event and
// Radix timers keep running normally.
const TODAY = new Date(2026, 5, 10, 12, 0, 0);

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true, toFake: ["Date"] });
  vi.setSystemTime(TODAY);
});

afterEach(() => {
  vi.useRealTimers();
  // Restore the shared (empty by default) booked list after injected cases.
  bookedRanges.splice(0, bookedRanges.length);
});

/** Inject booked ranges: BookingForm reads the exported list via the default param. */
function withBooked(ranges: { from: string; to: string }[]) {
  bookedRanges.splice(0, bookedRanges.length, ...ranges);
}

function waLink() {
  return screen.getByRole("link", { name: /request on whatsapp/i });
}
function waText() {
  const href = waLink().getAttribute("href")!;
  const m = href.match(/^https:\/\/wa\.me\/919742722000\?text=([^&]*)$/);
  expect(m).not.toBeNull();
  return decodeURIComponent(m![1]);
}
function formatButton(name: RegExp) {
  const group = screen.getByRole("group", { name: "Format" });
  return within(group).getByRole("button", { name });
}
function dateTrigger() {
  return screen.getByRole("button", { name: /select a date|\d{4}|→/i });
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
  await user.click(dateTrigger());
  return screen.findByRole("grid");
}

describe("Booking section", () => {
  it("renders a section with id='book' and an h2", () => {
    const { container } = render(<Booking />);
    expect(container.querySelector("section#book")).not.toBeNull();
    expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
  });

  it("has no mailto link anywhere", () => {
    const { container } = render(<Booking />);
    expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
    expect(container.innerHTML).not.toContain("mailto:");
  });
});

describe("BookingForm: format toggle", () => {
  it("offers both formats, 8-hour social pressed by default", () => {
    render(<Booking />);
    const social = formatButton(/8-hour social/i);
    const stay = formatButton(/24-hour stay/i);
    expect(social).toHaveAttribute("aria-pressed", "true");
    expect(stay).toHaveAttribute("aria-pressed", "false");
    expect(waText()).toContain("Format: 8-hour social");
  });

  it("switching to 24-hour stay updates pressed state and the WhatsApp text", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    await user.click(formatButton(/24-hour stay/i));
    expect(formatButton(/24-hour stay/i)).toHaveAttribute("aria-pressed", "true");
    expect(formatButton(/8-hour social/i)).toHaveAttribute("aria-pressed", "false");
    expect(waText()).toContain("Format: 24-hour stay");
    await user.click(formatButton(/8-hour social/i));
    expect(waText()).toContain("Format: 8-hour social");
  });
});

describe("BookingForm: calendar", () => {
  it("with no date the WhatsApp text says 'Date: flexible'", () => {
    render(<Booking />);
    expect(waText().split("\n")).toContain("Date: flexible");
  });

  it("opens a single-date calendar grid", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    const grid = await openCalendar(user);
    expect(grid).toBeInTheDocument();
  });

  it("disables past days and keeps today enabled", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    const grid = await openCalendar(user);
    expect(dayButton(grid, 9)).toBeDisabled();
    expect(dayButton(grid, 8)).toBeDisabled();
    expect(dayButton(grid, 10)).toBeEnabled();
    expect(dayButton(grid, 11)).toBeEnabled();
  });

  it("8h: selecting a day closes the popover and puts a single date in the text", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    const grid = await openCalendar(user);
    await user.click(dayButton(grid, 12));
    await waitFor(() => expect(screen.queryByRole("grid")).toBeNull());
    const lines = waText().split("\n");
    expect(lines).toContain("Date: Fri, 12 Jun 2026");
    expect(waText()).not.toContain("→");
  });

  it("24h: selecting a day puts 'date → next day' in the text", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    await user.click(formatButton(/24-hour stay/i));
    const grid = await openCalendar(user);
    await user.click(dayButton(grid, 12));
    await waitFor(() => expect(screen.queryByRole("grid")).toBeNull());
    expect(waText().split("\n")).toContain(
      "Date: Fri, 12 Jun 2026 → Sat, 13 Jun 2026",
    );
  });

  it("8h: injected booked days are disabled, inclusive at both ends", async () => {
    withBooked([{ from: "2026-06-20", to: "2026-06-22" }]);
    const user = userEvent.setup();
    render(<Booking />);
    const grid = await openCalendar(user);
    expect(dayButton(grid, 19)).toBeEnabled();
    expect(dayButton(grid, 20)).toBeDisabled();
    expect(dayButton(grid, 21)).toBeDisabled();
    expect(dayButton(grid, 22)).toBeDisabled();
    expect(dayButton(grid, 23)).toBeEnabled();
  });

  it("24h: a day whose NEXT day is booked is disabled too", async () => {
    withBooked([{ from: "2026-06-20", to: "2026-06-22" }]);
    const user = userEvent.setup();
    render(<Booking />);
    await user.click(formatButton(/24-hour stay/i));
    const grid = await openCalendar(user);
    expect(dayButton(grid, 18)).toBeEnabled();
    expect(dayButton(grid, 19)).toBeDisabled();
    expect(dayButton(grid, 20)).toBeDisabled();
    expect(dayButton(grid, 22)).toBeDisabled();
    expect(dayButton(grid, 23)).toBeEnabled();
  });

  it("switching to 24h clears a date whose next day is booked", async () => {
    withBooked([{ from: "2026-06-20", to: "2026-06-22" }]);
    const user = userEvent.setup();
    render(<Booking />);
    const grid = await openCalendar(user);
    await user.click(dayButton(grid, 19));
    await waitFor(() => expect(screen.queryByRole("grid")).toBeNull());
    expect(waText()).toContain("Date: Fri, 19 Jun 2026");
    await user.click(formatButton(/24-hour stay/i));
    expect(waText().split("\n")).toContain("Date: flexible");
  });

  it("switching to 24h keeps a date whose next day is free", async () => {
    withBooked([{ from: "2026-06-20", to: "2026-06-22" }]);
    const user = userEvent.setup();
    render(<Booking />);
    const grid = await openCalendar(user);
    await user.click(dayButton(grid, 18));
    await waitFor(() => expect(screen.queryByRole("grid")).toBeNull());
    await user.click(formatButton(/24-hour stay/i));
    expect(waText()).toContain("Date: Thu, 18 Jun 2026 → Fri, 19 Jun 2026");
  });
});

describe("BookingForm: guests", () => {
  it("starts enabled in both directions and shows the 'More than 50' helper", () => {
    render(<Booking />);
    expect(screen.getByRole("button", { name: "Increase guests" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Decrease guests" })).toBeEnabled();
    expect(screen.getByText(/More than 50\?/)).toBeInTheDocument();
  });

  it("clamps at 50: increase disables at the top and extra clicks are no-ops", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    const inc = screen.getByRole("button", { name: "Increase guests" });
    for (let i = 0; i < 45; i++) {
      if ((inc as HTMLButtonElement).disabled) break;
      await user.click(inc);
    }
    expect(inc).toBeDisabled();
    await user.click(inc);
    expect(waText().split("\n")).toContain("Guests: 50");
    expect(waText()).not.toContain("Guests: 51");
    // One step back re-enables the bound.
    await user.click(screen.getByRole("button", { name: "Decrease guests" }));
    expect(inc).toBeEnabled();
    expect(waText().split("\n")).toContain("Guests: 49");
  });

  it("clamps at 1: decrease disables at the bottom and never reaches 0", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    const dec = screen.getByRole("button", { name: "Decrease guests" });
    for (let i = 0; i < 15; i++) {
      if ((dec as HTMLButtonElement).disabled) break;
      await user.click(dec);
    }
    expect(dec).toBeDisabled();
    await user.click(dec);
    expect(waText().split("\n")).toContain("Guests: 1");
    expect(waText()).not.toContain("Guests: 0");
    await user.click(screen.getByRole("button", { name: "Increase guests" }));
    expect(dec).toBeEnabled();
    expect(waText().split("\n")).toContain("Guests: 2");
  });
});

describe("BookingForm: selects and link", () => {
  it("occasion select changes the WhatsApp text", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    expect(waText()).not.toContain("Occasion:");
    await user.selectOptions(screen.getByLabelText("Occasion"), "Corporate offsite");
    expect(waText().split("\n")).toContain("Occasion: Corporate offsite");
    await user.selectOptions(screen.getByLabelText("Occasion"), "");
    expect(waText()).not.toContain("Occasion:");
  });

  it("start-time select changes the WhatsApp text", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    expect(waText()).not.toContain("Preferred start:");
    await user.selectOptions(screen.getByLabelText("Preferred start"), "Evening");
    expect(waText().split("\n")).toContain("Preferred start: Evening");
  });

  it("'Request on WhatsApp' is a wa.me link opening in a new tab with noopener", () => {
    render(<Booking />);
    const link = waLink();
    expect(link.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/919742722000\?text=/);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel") ?? "").toMatch(/\bnoopener\b/);
    expect(link.getAttribute("href")).not.toContain("+");
  });
});

// ADR-18: responsive pass (320px stat cards, 44px tap targets).
describe("Booking: responsive pass (ADR-18)", () => {
  it("keeps every stat card value on one line (whitespace-nowrap)", () => {
    const { container } = render(<Booking />);
    const values = Array.from(container.querySelectorAll("dl dt"));
    expect(values.map((v) => v.textContent?.trim())).toEqual(["8 HRS", "24 HRS", "50"]);
    for (const v of values) expect(v).toHaveClass("whitespace-nowrap");
  });

  it("makes both guest stepper buttons size-11 (44px), overriding the icon size-8", () => {
    render(<Booking />);
    for (const name of ["Increase guests", "Decrease guests"]) {
      const b = screen.getByRole("button", { name });
      expect(b).toHaveClass("size-11");
      expect(b).not.toHaveClass("size-8");
    }
  });

  it("keeps the stepper at size-11 once disabled at the lower bound (size is state-independent)", async () => {
    const user = userEvent.setup();
    render(<Booking />);
    const dec = screen.getByRole("button", { name: "Decrease guests" });
    for (let i = 0; i < 60 && !(dec as HTMLButtonElement).disabled; i++) await user.click(dec);
    expect(dec).toBeDisabled();
    expect(dec).toHaveClass("size-11");
  });
});

