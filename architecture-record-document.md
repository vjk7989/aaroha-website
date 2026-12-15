# Architecture record (append-only)

## ADR-1: Next.js App Router + TypeScript + Tailwind + shadcn/ui, app in `web/`  (2026-12-15, status: accepted)
Context: The user asked for Next.js/TypeScript and shadcn. The workspace root holds the source brand HTML files, which create-next-app would treat as conflicts.
Decision: Scaffold into `web/`. Keep the docs and source HTML at the root. Static marketing site, no backend.
Consequences: Run all npm commands in `web/`.

## ADR-2: Struxora gives the layout, Nakshatra gives the brand and copy  (2026-12-15, status: accepted)
Context: The user asked to "replicate" struxora.framer.website, with branding from their own files.
Decision: Rebuild Struxora's section structure, patterns (eyebrow + display H2, 01/02 numbered cards, pill CTAs, 20/28px radii, fade-up reveals, sticky blurred nav) and page set (home + contact). Use only Nakshatra copy, palette, fonts and images. Copy none of Struxora's text or images. Skip the journal and projects pages, because Nakshatra has no content for them (YAGNI); their role is taken by the "Spaces" and "Guest words" sections.
Consequences: `design-spec.md` is the single visual brief for developers.

## ADR-3: Booking and contact use mailto, not a backend  (2026-12-15, status: accepted)
Context: The source landing page has a "Request to book" form with no backend. No booking provider exists yet.
Decision: The booking and enquiry forms build a `mailto:stay@nakshatra.retreat` URL with the fields encoded.
Consequences: No secrets and no server code. Replace later with a real booking or email integration.

## ADR-4: Added dependencies  (2026-12-15, status: accepted)
Decision: framer-motion (scroll reveals, as Struxora's Framer appear effects), lucide-react + shadcn deps (react-day-picker, date-fns, radix) for UI. Vitest + @testing-library/react + jsdom for component tests, written by the test writer.
Consequences: `npm test` runs vitest. The gate is lint, tsc, test, then build.

## ADR-5: Copy inline per section; shared facts in `src/lib/site.ts`  (2026-12-15, status: accepted)
Decision: Each section component holds its own copy. Only facts used in several places (nav links, email, phone, address, socials) live in `lib/site.ts`.

## ADR-6: Host on GitHub Pages via static export + Actions  (2026-12-15, status: accepted)
Context: The user asked for a GitHub repo hosted with GitHub Pages. The site is fully static (mailto forms, no server code).
Decision: Repo `vjk7989/nakshathra-website` (public, which Pages needs on a free plan). Next `output: "export"` with `basePath`/`assetPrefix` "/nakshathra-website" in production only, and `images.unoptimized`. next/image `src` strings get the base path via one helper, because Next does not prefix them. A GitHub Actions workflow builds web/ and deploys `web/out` with actions/deploy-pages. Brand source HTML and `_extract/` stay out of git (.gitignore).
Consequences: Site URL https://vjk7989.github.io/nakshathra-website/. If Pages export conflicts with `cacheComponents`, drop that flag (it is a scaffold default with no caller).

## ADR-7: Stable component overrides in shadcn Calendar  (2026-12-15, status: accepted)
Context: The generated shadcn calendar.tsx passed inline arrow components to react-day-picker `components`. The grid remounted on every render, which lost focus and detached day buttons mid-selection.
Decision: Hoist the overrides to module-level components (a local edit to a generated shadcn file).
Consequences: Re-running `shadcn add calendar` would overwrite this fix; re-apply it if that happens.
