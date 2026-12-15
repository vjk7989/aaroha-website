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
    const pairs = articles.map((a) => [
      within(a).getByRole("heading", { level: 3 }).textContent,
      a.querySelector("span")?.textContent,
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
