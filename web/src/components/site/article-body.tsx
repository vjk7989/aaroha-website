import Link from "next/link";
import type { Block } from "@/lib/blog";

function Inline({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return <span key={i}>{part}</span>;
        return (
          <Link
            key={i}
            href={m[2]}
            className="text-olive underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-ink"
          >
            {m[1]}
          </Link>
        );
      })}
    </>
  );
}

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5 font-sans text-base leading-[1.8] text-olive/85">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return (
              <h2 key={i} className="!mt-12 font-display text-2xl text-olive">
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="!mt-8 font-display text-lg text-olive">
                {b.text}
              </h3>
            );
          case "ul":
            return (
              <ul key={i} className="space-y-2">
                {b.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <span className="mt-3 size-1.5 shrink-0 rounded-full bg-gold" />
                    <span><Inline text={it} /></span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="list-decimal space-y-2 pl-6 marker:text-gold-ink">
                {b.items.map((it) => (
                  <li key={it}><Inline text={it} /></li>
                ))}
              </ol>
            );
          case "quote":
            return (
              <blockquote key={i} className="border-l-2 border-gold pl-6 font-serif text-xl italic text-olive">
                {b.text}
              </blockquote>
            );
          default:
            return (
              <p key={i}>
                <Inline text={b.text} />
              </p>
            );
        }
      })}
    </div>
  );
}
