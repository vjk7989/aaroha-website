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

## Phase 5: SEO/AEO/GEO, WhatsApp, booking panel (user request 2026-12-15)
- T10 · D1 · site facts (phone +91 97427 22000, whatsapp 919742722000, checkIn 2:00 PM / checkOut 11:00 AM), lib/whatsapp.ts link builder, floating WhatsApp button + floating-actions container (tests 111/111 green; awaiting Haiku gate) [.]
- T11 · D2 · availability file (booked ranges), BookingForm extracted + reused, booked dates disabled, WhatsApp-first booking request, booking-fab (floating Book button → panel with calendar, timings, booking window, legend) (tests 165 green; T11-f1 queued: ranges param seam for 2 todo cases) [.]
- T12 · D3 · SEO/AEO/GEO: metadata (metadataBase, OG/Twitter, canonical, title template), brand icon, robots.ts + sitemap.ts (static), JSON-LD (Resort/LodgingBusiness + FAQPage + WebSite), visible FAQ section (lib/faq.ts single source), public/llms.txt, html lang en-IN, mount FloatingActions in layout (58 tests green; awaiting Haiku gate) [.]
- T13 · D1 · add BookingFab to floating-actions; home page gets FAQ before Booking (deps T11, T12) [.]
- T14 · gate + deploy + screenshots [ ]

## Phase 6: testimonials carousel, gallery, journal (user request 2026-12-15)
- T15 · D1 · testimonials marquee: data file (types text | google | instagram), auto-scrolling cards, pause on hover, reduced-motion fallback; only real or placeholder content, no invented reviews or ratings (testing: test-writer on it) [.]
- T16 · D1 · gallery: lib/gallery.ts, bento grid + lightbox, /gallery page (metadata per keyword map), home GalleryTeaser (6 tiles + link) (testing: test-writer on it) [.]
- T13 · D1 · page.tsx: FAQ + GalleryTeaser placement; BookingFab in floating-actions; navLinks + Gallery + Journal (deps T11, T12, T16) [.]
- T17 · D2 · journal: lib/blog.ts (5 articles per seo-keyword-map.md), /blog index, /blog/[slug] static pages, per-post metadata + BlogPosting/Breadcrumb JSON-LD (deps T11 done) [.]
- T18 · D3 · sitemap + llms.txt for gallery/blog/posts; SEO uniqueness test (titles/H1/descriptions/canonicals unique) (deps T12, T16, T17) [ ]
- T19 · gate + deploy + screenshots [ ]

## Phase 7: Aaroha rebuild (user request 2026-12-15; ADR-13)
- A0 · orchestrator · extract PDF text/images; install 23 photos + 4 logo files; design-spec + keyword map rewritten [x]
- A1 · D1 · foundation: tokens + fonts (Cinzel/Playfair/Inter), site.ts Aaroha facts (no email), Logo (image wordmark), SectionHeader + button restyle, icon (non-test tsc clean; old tests to be rewritten) [x]
- A2 · D1 · home sections: nav, hero, the-name, setting stats, invitation, estate amenities, final CTA, footer; delete Nakshatra-only sections (035311c) [x]
- A3 · D2 · experiences: lib/experiences.ts, home experiences cards, /experiences/[slug] pages, wellness elements, services directory, culinary (035311c) [x]
- A4 · D3 · booking (format/date/occasion/guests/time → WhatsApp), booking panel copy, contact page (WhatsApp, no email), SEO: metadata, JSON-LD, FAQ, llms.txt, sitemap/robots, icon (035311c) [x]
- A5 · D2 · journal: 5 Aaroha posts per keyword map + /blog pages (deps A3) (035311c) [x]
- A6 · D1 · gallery data (23 photos), testimonials placeholders, page.tsx assembly, nav links (deps A2, A3, A4) (035311c) [x]
- A7 · tests (Opus writers per task) → Haiku gate → deploy → screenshots (gate green 622/622 x2, build OK; deployed 035311c; live verified) [x]

## Phase 8: repo rename (user request 2026-12-15; ADR-14)
- R1 · orchestrator · basePath/siteUrl/llms/tests → aaroha-website; gate; gh repo rename; remote; push; verify live (c9f38e7; live at /aaroha-website/, old URL 404) [x]

## Phase 9: Struxora layout v2 (user request 2026-12-15; ADR-15)
- L1 · D1 · globals (white page), SectionHeader (dot eyebrow, natural-case Cinzel), Button primary=olive + pill/glass, PageHero; nav, hero (inset card + glass cards), numbers, about split (the-name), final CTA, footer (giant wordmark); delete setting/invitation/estate-amenities; page.tsx order (done) [x]
- L2 · D2 · experiences list (sticky header + numbered cards), spaces grid (new), wellness centered cards, culinary image band; experience detail pages restyle (done) [x]
- L3 · D3 · gallery teaser/grid header, testimonials, journal teaser (new), FAQ 2-col, booking 2-col, FABs restyle; contact/gallery/blog pages → PageHero + Struxora cards (done) [x]
- L4 · tests (Opus) → Haiku gate → deploy → screenshots (deployed c905846 + mobile h1 fix; live verified) [x]
- L5 · D1 · footer column order Explore·Bookings·Follow·Visit + wellness H2 full stop (user request) (95f532d; CI green; live verified) [x]

## Phase 10: Hallmark polish (user request 2026-12-15; ADR-16)
- H1 · D1 · fix all Hallmark Floor findings + cheap Reflex items (list in brief) (done) [x]
- H2 · tests (Opus) → sloplint re-run → Haiku gate (maxWorkers=2) → deploy → screenshots (f11b71a + excerpt fix 3227300; CI green; live verified) [x]

## Phase 11: AEO fixes (user request 2026-12-16; ADR-17)
- E1 · D1 · brand-first opening lines, JSON-LD/llms disambiguation, pricing + 3 buyer-words FAQs (done incl. E1-f1/f2) [x]
- E2 · tests (Opus) → Haiku gate (maxWorkers=2) → push → live check (cc545b5; CI green; live verified) [x]

## Phase 12: responsive + mobile bottom nav (user request 2026-12-16; ADR-18)
- R1 · D1 · bottom tab bar (replaces the side Sheet), FABs above it, safe-area padding, fluid hero H1, booking stat cards, 44px tap targets [x]
- R2 · tests (Opus) → Haiku gate (maxWorkers=2) → visual sweep 320–1920 → push → live check (836 tests, gate green, visual sweep ok; pushing) [.]
