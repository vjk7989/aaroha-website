import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { Experiences } from "@/components/site/experiences";
import { experiences } from "@/lib/experiences";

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

const slugs = ["celebrations", "weddings", "corporate", "wellness"];

function cardLinks() {
  return screen
    .getAllByRole("link")
    .filter((a) => /^\/experiences\/[^/]+\/?$/.test(a.getAttribute("href") ?? ""));
}

describe("Experiences", () => {
  it('renders a section with id="experiences"', () => {
    const { container } = render(<Experiences />);
    expect(container.querySelector("section")).toHaveAttribute("id", "experiences");
  });

  it("renders exactly one h2", () => {
    render(<Experiences />);
    const h2s = screen.getAllByRole("heading", { level: 2 });
    expect(h2s).toHaveLength(1);
    expect(h2s[0].textContent?.trim()).not.toBe("");
  });

  it("renders exactly 4 cards linking to /experiences/<slug>/ in order", () => {
    render(<Experiences />);
    const links = cardLinks();
    expect(links).toHaveLength(4);
    links.forEach((a, i) => {
      expect(a.getAttribute("href")).toMatch(new RegExp(`^/experiences/${slugs[i]}/?$`));
    });
  });

  it("renders only the 4 cards plus one /#book pill (v2)", () => {
    render(<Experiences />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(5);
    const others = links.filter((a) => !cardLinks().includes(a));
    expect(others).toHaveLength(1);
    expect(others[0]).toHaveAttribute("href", "/#book");
    expect(others[0]).toHaveTextContent(/plan your occasion/i);
  });

  it("gives each card an accessible name containing its title", () => {
    render(<Experiences />);
    cardLinks().forEach((a, i) => {
      expect(a).toHaveAccessibleName(expect.stringContaining(experiences[i].title));
    });
  });

  it("shows each card's format meta", () => {
    render(<Experiences />);
    cardLinks().forEach((a, i) => {
      expect(within(a).getByText(experiences[i].format)).toBeInTheDocument();
    });
  });

  it("shows each card's number and title as an h3", () => {
    render(<Experiences />);
    const links = cardLinks();
    links.forEach((a, i) => {
      const e = experiences[i];
      expect(within(a).getByText(e.number)).toBeInTheDocument();
      expect(within(a).getByRole("heading", { level: 3 })).toHaveTextContent(e.title);
    });
  });

  it("renders no images in the numbered cards (v2)", () => {
    const { container } = render(<Experiences />);
    expect(container.querySelectorAll("img")).toHaveLength(0);
  });

  it("no longer renders the old Nakshatra cards", () => {
    render(<Experiences />);
    for (const old of ["Hill & trail", "Mini spa", "Clubhouse", "Healing kitchen"]) {
      expect(screen.queryByText(old)).toBeNull();
    }
  });
});
