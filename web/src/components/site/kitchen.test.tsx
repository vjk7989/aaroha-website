import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { Kitchen } from "@/components/site/kitchen";

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    fill: _fill,
    priority: _priority,
    ...rest
  }: Record<string, unknown>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src as string} alt={alt as string} {...rest} />
  ),
}));

describe("Kitchen", () => {
  it('renders a section with id="kitchen"', () => {
    const { container } = render(<Kitchen />);
    const section = container.querySelector("section");
    expect(section).not.toBeNull();
    expect(section).toHaveAttribute("id", "kitchen");
    expect(container.querySelectorAll("#kitchen")).toHaveLength(1);
  });

  it("renders the h2, eyebrow and kicker", () => {
    render(<Kitchen />);
    const h2s = screen.getAllByRole("heading", { level: 2 });
    expect(h2s).toHaveLength(1);
    expect(h2s[0]).toHaveTextContent("Nourishing body & soul");
    expect(screen.getByText("Wellness kitchen")).toBeInTheDocument();
    expect(screen.getByText("Wholesome, healing cuisine")).toBeInTheDocument();
  });

  it("renders no h1", () => {
    render(<Kitchen />);
    expect(screen.queryAllByRole("heading", { level: 1 })).toHaveLength(0);
  });

  it("renders 4 menu cards with labels and h3 titles in order", () => {
    render(<Kitchen />);
    const h3s = screen.getAllByRole("heading", { level: 3 });
    expect(h3s.map((h) => h.textContent)).toEqual([
      "Detox smoothie bowls",
      "Ayurvedic meals",
      "Farm-to-table salads",
      "Herbal teas & elixirs",
    ]);
    for (const label of ["Morning fuel", "The thali", "Garden plate", "Sip & restore"]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  });

  it("pairs each menu label with its own h3 in the same card", () => {
    render(<Kitchen />);
    const pairs: [string, string][] = [
      ["Morning fuel", "Detox smoothie bowls"],
      ["The thali", "Ayurvedic meals"],
      ["Garden plate", "Farm-to-table salads"],
      ["Sip & restore", "Herbal teas & elixirs"],
    ];
    for (const [label, title] of pairs) {
      const card = screen.getByText(label).parentElement as HTMLElement;
      expect(within(card).getByRole("heading", { level: 3 })).toHaveTextContent(title);
    }
  });

  it("renders Daily nourishment with the 5 times in order and their labels", () => {
    render(<Kitchen />);
    const block = screen.getByText("Daily nourishment").parentElement as HTMLElement;
    const items = within(block).getAllByRole("listitem");
    expect(items).toHaveLength(5);
    const expected: [string, string][] = [
      ["6:30", "Morning elixir"],
      ["8:00", "Breakfast bowl"],
      ["12:30", "Ayurvedic lunch"],
      ["4:00", "Herbal tea"],
      ["7:00", "Light healing dinner"],
    ];
    items.forEach((li, i) => {
      const spans = li.querySelectorAll("span");
      expect(spans[0]).toHaveTextContent(expected[i][0]);
      expect(spans[1]).toHaveTextContent(expected[i][1]);
    });
  });

  it("renders the 4 South Indian classics captions", () => {
    render(<Kitchen />);
    for (const caption of [
      "Dosa & chutney",
      "Idli & sambar",
      "Rice bowls",
      "Filter coffee & vada",
    ]) {
      expect(screen.getByText(caption)).toBeInTheDocument();
    }
  });

  it("gives every image a non-empty alt (8 images: 4 menu + 4 classics)", () => {
    const { container } = render(<Kitchen />);
    const imgs = container.querySelectorAll("img");
    expect(imgs).toHaveLength(8);
    imgs.forEach((img) => {
      expect(img.getAttribute("alt")?.trim()).toBeTruthy();
    });
    // all images are exposed as accessible img roles (none decorative)
    expect(screen.getAllByRole("img")).toHaveLength(8);
  });
});
