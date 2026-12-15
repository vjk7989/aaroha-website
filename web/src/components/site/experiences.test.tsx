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

// ---- H1-f2: card description = first sentence of story, clamped to 140 chars ----

const MAX = 140;

/** Spec-derived first sentence (independent of the component's helper). */
function firstSentence(story: string): string {
  const m = /[.!?](?=\s)/.exec(story);
  return m ? story.slice(0, m.index + 1) : story;
}

function cardDescription(a: HTMLElement): string {
  const p = a.querySelector("p");
  return (p?.textContent ?? "").trim();
}

/** Asserts `desc` is the AC excerpt of `story`. */
function expectExcerpt(desc: string, story: string) {
  const sentence = firstSentence(story);
  if (sentence.length <= MAX) {
    expect(desc).toBe(sentence);
  } else {
    expect(desc.length).toBeLessThanOrEqual(MAX);
    expect(desc.endsWith("…")).toBe(true);
    const body = desc.slice(0, -1);
    expect(body.length).toBeGreaterThan(0);
    expect(sentence.startsWith(body)).toBe(true);
  }
}

async function renderWithStories(stories: string[]) {
  vi.resetModules();
  vi.doMock("@/lib/experiences", async () => {
    const actual = await vi.importActual<typeof import("@/lib/experiences")>("@/lib/experiences");
    return {
      ...actual,
      experiences: actual.experiences.map((e, i) => ({ ...e, story: stories[i] ?? e.story })),
    };
  });
  const mod = await import("@/components/site/experiences");
  render(<mod.Experiences />);
  vi.doUnmock("@/lib/experiences");
  return cardLinks();
}

describe("Experiences card description (first sentence excerpt)", () => {
  experiences.forEach((e, i) => {
    it(`card ${i + 1} (${e.slug}) shows the first sentence of its story`, () => {
      render(<Experiences />);
      const desc = cardDescription(cardLinks()[i]);
      expectExcerpt(desc, e.story);
    });

    it(`card ${i + 1} (${e.slug}) description has more than 3 words`, () => {
      render(<Experiences />);
      const desc = cardDescription(cardLinks()[i]);
      expect(desc.split(/\s+/).filter(Boolean).length).toBeGreaterThan(3);
    });

    it(`card ${i + 1} (${e.slug}) description ends with . ! ? or …`, () => {
      render(<Experiences />);
      const desc = cardDescription(cardLinks()[i]);
      expect(desc).toMatch(/[.!?…]$/);
    });
  });

  it("uses the whole story when it has no sentence end (short)", async () => {
    const story = "A quiet afternoon under the old banyan with tea and conversation";
    const links = await renderWithStories([story]);
    expect(cardDescription(links[0])).toBe(story);
  });

  it("clamps a story with no sentence end longer than 140 chars", async () => {
    const story = "word ".repeat(60).trim(); // 299 chars, no terminator
    const links = await renderWithStories([story]);
    const desc = cardDescription(links[0]);
    expect(desc.length).toBeLessThanOrEqual(MAX);
    expect(desc.endsWith("…")).toBe(true);
    expectExcerpt(desc, story);
  });

  it("clamps a first sentence longer than 140 chars and drops the rest", async () => {
    const sentence = `${"long ".repeat(40).trim()}.`; // 200 chars
    const story = `${sentence} Second sentence here.`;
    const links = await renderWithStories([story]);
    const desc = cardDescription(links[0]);
    expect(desc.length).toBeLessThanOrEqual(MAX);
    expect(desc.endsWith("…")).toBe(true);
    expect(desc).not.toContain("Second");
    expectExcerpt(desc, story);
  });

  it("does not clamp a sentence of exactly 140 chars", async () => {
    const sentence = `${"a".repeat(MAX - 1)}.`;
    expect(sentence).toHaveLength(MAX);
    const links = await renderWithStories([`${sentence} Next one.`]);
    expect(cardDescription(links[0])).toBe(sentence);
  });

  it("clamps a sentence of 141 chars", async () => {
    const sentence = `${"a".repeat(MAX)}.`; // 141 chars
    expect(sentence).toHaveLength(MAX + 1);
    const links = await renderWithStories([`${sentence} Next one.`]);
    const desc = cardDescription(links[0]);
    expect(desc.length).toBeLessThanOrEqual(MAX);
    expect(desc.endsWith("…")).toBe(true);
  });

  it("splits on ! and ? as well as .", async () => {
    const links = await renderWithStories([
      "What a day this will be! Then more follows.",
      "Ready for the big day ahead? Then more follows.",
    ]);
    expect(cardDescription(links[0])).toBe("What a day this will be!");
    expect(cardDescription(links[1])).toBe("Ready for the big day ahead?");
  });

  it("ignores punctuation not followed by whitespace", async () => {
    const links = await renderWithStories(["Version 2.0 of the estate tour, now longer. Then more."]);
    expect(cardDescription(links[0])).toBe("Version 2.0 of the estate tour, now longer.");
  });
});
