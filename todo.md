# todo: Nakshatra website (Next.js + TS + Tailwind + shadcn)

App dir: `D:\nakshathra-website\web`. Spec: `design-spec.md`. Gate: `npm run lint && npx tsc --noEmit && npm test && npm run build` (in web/).

## Phase 0: scaffold
- T0 · web · scaffold Next.js app, shadcn, brand tokens, fonts, assets, shared primitives (D1) (green: lint/tsc/43 tests/build) [x]
  - T0.1 create-next-app (TS, Tailwind, App Router, src/, eslint, npm) in web/; vitest + RTL + jsdom; `npm test` script [x]
  - T0.2 shadcn init; add button, card, input, textarea, label, calendar, popover, sheet [x]
  - T0.3 globals.css brand tokens (Tailwind theme colours + shadcn vars mapped to the palette); next/font for 3 fonts in layout.tsx; metadata [x]
  - T0.4 copy assets into public/images and public/brand with the spec names [x]
  - T0.5 shared: `Logo`, `Reveal` (framer-motion `motion` fade-up, reduced-motion safe), `SectionHeader` (eyebrow/title/kicker), `lib/site.ts` (nav links, contact info) [x]

## Phase 1: home sections (parallel, separate files)
- T1 · D1 · Nav (green: gate-1 + 236/236 ×2) [x]
- T2 · D2 · About, Experiences, Essence, Location (green: gate-1 + 236/236 ×2) [x]
- T3 · D3 · Kitchen, Testimonials, FinalCta, Footer (green: gate-1 + 236/236 ×2) [x]

## Phase 2: interactive + assembly
- T4 · D2 · Booking section (green: gate-1 + 236/236 ×2) [x]
- T5 · D3 · /contact page (green: gate-1 + 236/236 ×2) [x]
- T6 · D1 · assemble home page.tsx in spec order + anchors; run full gate (green: gate-1 + 236/236 ×2) [x]

## Phase 3: deploy + verify
- T8 · D1 · GitHub Pages: static export config, basePath for images, Actions deploy workflow; orchestrator creates repo + pushes (deployed: Actions run success, live 200) [x]
- T7 · visual check in a browser (desktop + mobile widths), fix pass (desktop/mobile/contact screenshots checked) [x]

## Phase 4: polish
- T9 · D4 · remove AI sparkle watermarks from hero-villa.jpg (2) and space-atrium.jpg (1–2) via alpha-inversion + edge inpaint (verified 1×/3×) [x]
