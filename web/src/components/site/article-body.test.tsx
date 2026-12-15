import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ArticleBody } from "@/components/site/article-body";
import { posts, type Block } from "@/lib/blog";

// next/link strips a non-root trailing slash when __NEXT_TRAILING_SLASH is unset (vitest);
// the build keeps it via next.config trailingSlash. Same normalisation as nav.test.tsx.
const renderedHref = (href: string) => href.replace(/(.)\/(?=[?#]|$)/, "$1");

const blocks: Block[] = [
  { type: "h2", text: "Section heading" },
  { type: "h3", text: "Sub heading" },
  { type: "p", text: "Plain paragraph with a [book link](/#book) and a [venue](/experiences/weddings/) inside." },
  { type: "ul", items: ["Bullet one", "Bullet with [faq](/#faq)"] },
  { type: "ol", items: ["Step one", "Step two"] },
  { type: "quote", text: "A quiet quote." },
];

describe("ArticleBody", () => {
  it("renders h2 and h3 blocks as headings", () => {
    render(<ArticleBody blocks={blocks} />);
    expect(screen.getByRole("heading", { level: 2, name: "Section heading" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Sub heading" })).toBeInTheDocument();
  });

  it("renders ul and ol lists with their items", () => {
    const { container } = render(<ArticleBody blocks={blocks} />);
    expect(container.querySelectorAll("ul > li")).toHaveLength(2);
    expect(container.querySelectorAll("ol > li")).toHaveLength(2);
    expect(screen.getByText("Step two")).toBeInTheDocument();
  });

  it("renders a quote as a blockquote", () => {
    const { container } = render(<ArticleBody blocks={blocks} />);
    expect(container.querySelector("blockquote")).toHaveTextContent("A quiet quote.");
  });

  it("renders inline [text](href) as anchors with the right href", () => {
    render(<ArticleBody blocks={blocks} />);
    expect(screen.getByRole("link", { name: "book link" })).toHaveAttribute("href", "/#book");
    expect(screen.getByRole("link", { name: "venue" })).toHaveAttribute("href", renderedHref("/experiences/weddings/"));
    expect(screen.getByRole("link", { name: "faq" })).toHaveAttribute("href", "/#faq");
  });

  it("keeps surrounding paragraph text around a link, with no raw markdown left", () => {
    const { container } = render(<ArticleBody blocks={blocks} />);
    const p = container.querySelector("p")!;
    expect(p).toHaveTextContent("Plain paragraph with a book link and a venue inside.");
    expect(container.textContent).not.toMatch(/\]\(/);
  });

  it("renders an empty block list without crashing", () => {
    const { container } = render(<ArticleBody blocks={[]} />);
    expect(container.querySelectorAll("p, h2, h3, li").length).toBe(0);
  });

  it("escapes raw HTML in text instead of injecting it", () => {
    const evil: Block[] = [
      { type: "p", text: "<script>alert(1)</script><img src=x onerror=alert(1)>" },
      { type: "quote", text: "<script>bad()</script>" },
    ];
    const { container } = render(<ArticleBody blocks={evil} />);
    expect(container.querySelector("script")).toBeNull();
    expect(container.querySelector("img")).toBeNull();
    expect(container.innerHTML).not.toContain("<script");
    expect(container.textContent).toContain("<script>alert(1)</script>");
  });

  it.each(posts.map((p) => [p.slug, p] as const))(
    "%s: every inline link in the real post renders as an anchor",
    (_slug, post) => {
      const { container } = render(<ArticleBody blocks={post.body} />);
      const text = post.body
        .flatMap((b) => ("items" in b ? b.items : [b.text]))
        .join("\n");
      const expected = [...text.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map((m) => renderedHref(m[2]));
      const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
      expect(hrefs).toEqual(expected);
      expect(container.innerHTML).not.toContain("<script");
    },
  );
});
