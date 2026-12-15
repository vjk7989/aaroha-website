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

  it("renders no links other than the 4 cards", () => {
    render(<Experiences />);
    expect(screen.getAllByRole("link")).toHaveLength(4);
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

  it("gives every card image a non-empty alt and an /images/ src", () => {
    render(<Experiences />);
    const imgs = screen.getAllByRole("img");
    expect(imgs).toHaveLength(4);
    imgs.forEach((img, i) => {
      expect(img.getAttribute("alt")).toContain(experiences[i].title);
      expect(img.getAttribute("src")).toMatch(/\/images\/.+\.(jpg|jpeg|png|webp)$/);
    });
  });

  it("no longer renders the old Nakshatra cards", () => {
    render(<Experiences />);
    for (const old of ["Hill & trail", "Mini spa", "Clubhouse", "Healing kitchen"]) {
      expect(screen.queryByText(old)).toBeNull();
    }
  });
});
