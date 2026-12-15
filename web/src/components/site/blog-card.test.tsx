import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { BlogCard } from "@/components/site/blog-card";
import { posts } from "@/lib/blog";

// next/link strips a non-root trailing slash when __NEXT_TRAILING_SLASH is unset (vitest);
// the build keeps it via next.config trailingSlash. Same normalisation as nav.test.tsx.
const renderedHref = (href: string) => href.replace(/(.)\/(?=[?#]|$)/, "$1");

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

describe("BlogCard", () => {
  it.each(posts.map((p) => [p.slug, p] as const))("%s: links to /blog/<slug>/", (slug, post) => {
    render(<BlogCard post={post} />);
    expect(screen.getByRole("link")).toHaveAttribute("href", renderedHref(`/blog/${slug}/`));
  });

  it("shows the title and description", () => {
    const post = posts[0];
    render(<BlogCard post={post} />);
    expect(screen.getByText(post.title)).toBeInTheDocument();
    expect(screen.getByText(post.description)).toBeInTheDocument();
  });

  it("renders the hero image with its alt text", () => {
    const post = posts[1];
    render(<BlogCard post={post} />);
    const img = screen.getByRole("img", { name: post.imageAlt });
    expect(img.getAttribute("src")).toContain(post.image);
  });

  it("shows a formatted date in a <time dateTime>", () => {
    const post = posts[0];
    const { container } = render(<BlogCard post={post} />);
    const time = container.querySelector("time");
    expect(time).not.toBeNull();
    expect(time).toHaveAttribute("dateTime", post.date);
    const year = post.date.slice(0, 4);
    expect(time!.textContent).toContain(year);
    // formatted, not the raw ISO string
    expect(time!.textContent).not.toBe(post.date);
  });
});
