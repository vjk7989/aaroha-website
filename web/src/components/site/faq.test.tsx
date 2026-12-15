import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Faq } from "@/components/site/faq";
import { faqs } from "@/lib/faq";

describe("Faq", () => {
  it('renders section#faq with h2 "Questions, answered"', () => {
    const { container } = render(<Faq />);
    expect(container.querySelector("section#faq")).not.toBeNull();
    expect(
      screen.getByRole("heading", { level: 2, name: "Questions, answered" }),
    ).toBeInTheDocument();
  });

  it("renders one trigger per faq, in order", () => {
    render(<Faq />);
    const triggers = faqs.map((f) => screen.getByRole("button", { name: f.q }));
    expect(triggers).toHaveLength(faqs.length);
    const all = screen.getAllByRole("button").map((b) => b.textContent);
    expect(all.filter((t) => faqs.some((f) => f.q === t))).toEqual(faqs.map((f) => f.q));
  });

  it('renders no "Nakshatra" text', () => {
    const { container } = render(<Faq />);
    expect(container.textContent ?? "").not.toMatch(/nakshatra/i);
  });

  it("answers start hidden", () => {
    render(<Faq />);
    for (const f of faqs) expect(screen.queryByText(f.a)).not.toBeInTheDocument();
  });

  it("clicking a question reveals its answer", async () => {
    const user = userEvent.setup();
    render(<Faq />);
    const first = faqs[0];
    const trigger = screen.getByRole("button", { name: first.q });
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(first.a)).toBeVisible();
  });

  it("opening a second question closes the first (single, collapsible)", async () => {
    const user = userEvent.setup();
    render(<Faq />);
    const [a, b] = faqs;
    await user.click(screen.getByRole("button", { name: a.q }));
    await user.click(screen.getByRole("button", { name: b.q }));
    expect(screen.getByText(b.a)).toBeVisible();
    expect(screen.queryByText(a.a)).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: b.q }));
    expect(screen.getByRole("button", { name: b.q })).toHaveAttribute("aria-expanded", "false");
  });
});
