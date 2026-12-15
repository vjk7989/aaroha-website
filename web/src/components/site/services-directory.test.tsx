import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ServicesDirectory } from "@/components/site/services-directory";

function column(title: string) {
  const h3 = screen.getByRole("heading", { level: 3, name: title });
  const box = h3.parentElement as HTMLElement;
  return Array.from(box.querySelectorAll("li")).map((li) => li.textContent ?? "");
}

describe("ServicesDirectory", () => {
  it("renders one h2", () => {
    render(<ServicesDirectory />);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1);
  });

  it("renders exactly the 3 columns Decor, Sound & lighting, Musicians & DJ in order", () => {
    render(<ServicesDirectory />);
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "Decor",
      "Sound & lighting",
      "Musicians & DJ",
    ]);
  });

  it("puts the floral canopies under Decor", () => {
    render(<ServicesDirectory />);
    const items = column("Decor");
    expect(items.length).toBeGreaterThan(0);
    expect(items.some((t) => t.includes("Floral canopies & mandaps"))).toBe(true);
  });

  it("puts the PA system under Sound & lighting", () => {
    render(<ServicesDirectory />);
    const items = column("Sound & lighting");
    expect(items.length).toBeGreaterThan(0);
    expect(items.some((t) => t.includes("Full PA system"))).toBe(true);
  });

  it("puts the resident DJ under Musicians & DJ", () => {
    render(<ServicesDirectory />);
    const items = column("Musicians & DJ");
    expect(items.length).toBeGreaterThan(0);
    expect(items.some((t) => t.includes("Resident DJ"))).toBe(true);
  });

  it("has no empty list items", () => {
    const { container } = render(<ServicesDirectory />);
    container.querySelectorAll("li").forEach((li) => {
      expect((li.textContent ?? "").trim()).not.toBe("");
    });
  });
});
