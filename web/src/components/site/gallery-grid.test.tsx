import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { gallery, type GalleryItem } from "@/lib/gallery";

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

const three: GalleryItem[] = [
  { src: "/images/a.jpg", alt: "Alt A", caption: "Caption A" },
  { src: "/images/b.jpg", alt: "Alt B" },
  { src: "/images/c.jpg", alt: "Alt C", caption: "Caption C" },
];

const thumbs = () => screen.getAllByRole("button", { name: /^View photo:/ });

describe("GalleryGrid", () => {
  it("renders every gallery item as a button", () => {
    render(<GalleryGrid items={gallery} />);
    expect(thumbs()).toHaveLength(gallery.length);
    gallery.forEach((g) =>
      expect(screen.getByRole("button", { name: `View photo: ${g.alt}` })).toBeInTheDocument(),
    );
  });

  it("respects limit (and limit larger than the list)", () => {
    const { unmount } = render(<GalleryGrid items={gallery} limit={6} />);
    expect(thumbs()).toHaveLength(6);
    unmount();
    render(<GalleryGrid items={three} limit={10} />);
    expect(thumbs()).toHaveLength(3);
  });

  it("renders nothing clickable and no dialog for an empty list", () => {
    render(<GalleryGrid items={[]} />);
    expect(screen.queryAllByRole("button")).toHaveLength(0);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("opens a dialog with the large image and caption on click", async () => {
    render(<GalleryGrid items={three} />);
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(thumbs()[0]);
    const dialog = await screen.findByRole("dialog");
    const img = within(dialog).getByRole("img", { name: "Alt A" });
    expect(img).toHaveAttribute("src", "/images/a.jpg");
    expect(within(dialog).getAllByText("Caption A").length).toBeGreaterThan(0);
  });

  it("falls back to the alt text as caption when caption is missing", async () => {
    render(<GalleryGrid items={three} />);
    fireEvent.click(thumbs()[1]);
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getAllByText("Alt B").length).toBeGreaterThan(0);
  });

  it("closes on Escape", async () => {
    render(<GalleryGrid items={three} />);
    fireEvent.click(thumbs()[0]);
    const dialog = await screen.findByRole("dialog");
    fireEvent.keyDown(dialog, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  // AC: focus returns to the thumbnail. The Dialog is controlled without a DialogTrigger, and
  // Radix's onCloseAutoFocus calls preventDefault() then focuses the (null) triggerRef, so
  // focus falls to <body>. Expected to fail until gallery-grid.tsx restores focus itself.
  it("returns focus to the clicked thumbnail after Escape", async () => {
    render(<GalleryGrid items={three} />);
    const trigger = thumbs()[2];
    trigger.focus();
    fireEvent.click(trigger);
    const dialog = await screen.findByRole("dialog");
    fireEvent.keyDown(dialog, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("Next and Previous buttons step through items and wrap at both ends", async () => {
    render(<GalleryGrid items={three} />);
    fireEvent.click(thumbs()[2]);
    let dialog = await screen.findByRole("dialog");
    fireEvent.click(within(dialog).getByRole("button", { name: "Next photo" }));
    dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("img", { name: "Alt A" })).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "Previous photo" }));
    expect(within(screen.getByRole("dialog")).getByRole("img", { name: "Alt C" })).toBeInTheDocument();
  });

  it("ArrowRight / ArrowLeft keys step the dialog image", async () => {
    render(<GalleryGrid items={three} />);
    fireEvent.click(thumbs()[0]);
    const dialog = await screen.findByRole("dialog");
    fireEvent.keyDown(dialog, { key: "ArrowRight" });
    expect(within(screen.getByRole("dialog")).getByRole("img", { name: "Alt B" })).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowLeft" });
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowLeft" });
    expect(within(screen.getByRole("dialog")).getByRole("img", { name: "Alt C" })).toBeInTheDocument();
  });

  it("steps within the limited set only (wraps at limit, not the full list)", async () => {
    render(<GalleryGrid items={gallery} limit={2} />);
    fireEvent.click(thumbs()[1]);
    const dialog = await screen.findByRole("dialog");
    fireEvent.click(within(dialog).getByRole("button", { name: "Next photo" }));
    expect(
      within(screen.getByRole("dialog")).getByRole("img", { name: gallery[0].alt }),
    ).toBeInTheDocument();
  });

  it("thumbnail images are decorative (alt empty), the button carries the label", () => {
    const { container } = render(<GalleryGrid items={three} />);
    container.querySelectorAll("button img").forEach((img) => expect(img).toHaveAttribute("alt", ""));
  });
});
