import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { WellnessElements } from "@/components/site/wellness-elements";

const titles = [
  "Sound healing",
  "Water spa",
  "Soil walk",
  "Mud bath",
  "Fire altars",
  "Guided meditation",
];

describe("WellnessElements", () => {
  it("renders one h2 section header", () => {
    render(<WellnessElements />);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1);
  });

  it('reads exactly "Five elements, held by a practitioner." as the h2 (Layout v2 item 15)', () => {
    render(<WellnessElements />);
    const h2s = screen.getAllByRole("heading", { level: 2 });
    expect(h2s).toHaveLength(1);
    expect(h2s[0].textContent?.trim()).toBe("Five elements, held by a practitioner.");
  });

  it("ends the h2 with a full stop and no other heading carries the stop-less old text", () => {
    render(<WellnessElements />);
    const h2 = screen.getByRole("heading", { level: 2 });
    expect(h2.textContent?.trim().endsWith(".")).toBe(true);
    const old = "Five elements, held by a practitioner";
    const offenders = screen
      .getAllByRole("heading")
      .map((h) => h.textContent?.trim() ?? "")
      .filter((t) => t === old);
    expect(offenders).toEqual([]);
    // the stop-less text must not appear as a heading at any level
    expect(screen.queryByRole("heading", { name: old })).toBeNull();
  });

  it("renders the 6 element titles as h3s in order", () => {
    render(<WellnessElements />);
    const h3s = screen.getAllByRole("heading", { level: 3 });
    expect(h3s.map((h) => h.textContent)).toEqual(titles);
  });

  it("renders the Sanskrit names, with Prithvi appearing twice", () => {
    render(<WellnessElements />);
    for (const s of ["Akasha", "Jala", "Agni", "Vayu"]) {
      expect(screen.getAllByText(s)).toHaveLength(1);
    }
    expect(screen.getAllByText("Prithvi")).toHaveLength(2);
  });

  it("pairs each Sanskrit name with its element card", () => {
    render(<WellnessElements />);
    const articles = screen.getAllByRole("article");
    expect(articles).toHaveLength(6);
    // v2: each card leads with a gold number circle; the Sanskrit name is the italic serif line.
    const pairs = articles.map((a) => [
      within(a).getByRole("heading", { level: 3 }).textContent,
      a.querySelector("p.font-serif")?.textContent,
    ]);
    expect(pairs).toEqual([
      ["Sound healing", "Akasha"],
      ["Water spa", "Jala"],
      ["Soil walk", "Prithvi"],
      ["Mud bath", "Prithvi"],
      ["Fire altars", "Agni"],
      ["Guided meditation", "Vayu"],
    ]);
  });

  it("numbers the cards 01..06 in a gold circle with gold-ink text (ADR-16 contrast)", () => {
    render(<WellnessElements />);
    const nums = screen.getAllByRole("article").map((a) => a.querySelector("span"));
    expect(nums.map((n) => n?.textContent)).toEqual(["01", "02", "03", "04", "05", "06"]);
    nums.forEach((n) => {
      expect(n).toHaveClass("rounded-full", "text-gold-ink");
      expect(n).not.toHaveClass("text-gold");
    });
  });

  it("centers the section header (v2)", () => {
    render(<WellnessElements />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveClass("mx-auto");
  });

  it("renders the 3 formats: 60-minute, half-day and 24-hour", () => {
    const { container } = render(<WellnessElements />);
    const lis = Array.from(container.querySelectorAll("ul > li")).map((li) =>
      (li.textContent ?? "").toLowerCase(),
    );
    expect(lis).toHaveLength(3);
    expect(lis[0]).toContain("60-minute");
    expect(lis[1]).toContain("half-day");
    expect(lis[2]).toContain("24-hour");
  });

  it("hides decorative icons from assistive tech", () => {
    const { container } = render(<WellnessElements />);
    const svgs = container.querySelectorAll("svg");
    expect(svgs.length).toBe(6);
    svgs.forEach((s) => expect(s).toHaveAttribute("aria-hidden"));
  });
});
