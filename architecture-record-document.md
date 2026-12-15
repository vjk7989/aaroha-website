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

## ADR-8: Booked dates in a static file  (2026-12-15, status: accepted)
Context: The user chose "simple list in a file" for availability. The site is a static export with no backend.
Decision: `src/lib/availability.ts` exports `bookedRanges` (ISO date strings, inclusive). The calendar disables those dates and past dates; a range cannot span booked days. Guests may request any future date (user decision). To update availability, edit the file and push, which redeploys.
Consequences: Availability is only as fresh as the last push. Final confirmation happens on WhatsApp or email.

## ADR-9: WhatsApp is the primary booking and enquiry channel  (2026-12-15, status: accepted, amends ADR-3)
Decision: Booking requests open `https://wa.me/919742722000?text=<encoded details>` as the primary action, with mailto as the secondary. A floating WhatsApp button and a floating Book button (opening a panel with calendar, timings and booking window) appear on every page. Check-in 2:00 PM, check-out 11:00 AM (user decision).

## ADR-10: SEO / AEO / GEO approach  (2026-12-15, status: accepted)
Decision: Next Metadata API (metadataBase = the Pages URL, OG/Twitter image = hero, canonical URLs, title template). Static `robots.ts` and `sitemap.ts`. JSON-LD: Resort (LodgingBusiness) with address, contact, check-in/out times, rooms and amenities; FAQPage built from the same `lib/faq.ts` data as a visible FAQ section (answer-first copy for answer engines); WebSite. `public/llms.txt` gives generative engines a factual summary. Only facts from the brand files or the user go in; no invented geo coordinates, postcode, prices or ratings.

## ADR-11: No fabricated social proof  (2026-12-15, status: accepted)
Context: The user asked for testimonial cards (text, Instagram reels, Google reviews) and a guest-photo gallery. No real reviews or guest photos exist yet; the brand copy has 3 quotes with "[Guest name]" placeholders.
Decision: Testimonials and gallery are driven by data files (`lib/testimonials.ts`, `lib/gallery.ts`) whose typed entries support text, google (rating + link) and instagram (reel URL) kinds. They ship with only the existing placeholder quotes and property photos. No invented names, star ratings or "Google review" labels, and no Review/AggregateRating JSON-LD until real reviews exist (Google treats fake review markup as spam).
Consequences: The owner adds real entries to the files, then pushes to redeploy.

## ADR-12: Journal articles as typed TS data, not MDX  (2026-12-15, status: accepted)
Decision: `lib/blog.ts` holds posts as typed objects (slug, title, description, keywords, date, sections with h2/h3/paragraphs/lists). Pages are statically generated via generateStaticParams. No markdown or MDX dependency (YAGNI). The keyword map in `seo-keyword-map.md` assigns one primary intent per URL to prevent cannibalization.

## ADR-13: Rebuild as the Aaroha site in the same repo  (2026-12-15, status: accepted; supersedes ADR-2 content choices)
Context: The user changed plans. The site is now for Aaroha (event and wellness estate, Anekal, Bengaluru), from the "Copy of aaroha.pdf" brand guide. The user chose to replace Nakshatra in the same repo and URL, keep every feature (WhatsApp/Book floating buttons, SEO/AEO/GEO, gallery + testimonials, journal), and use WhatsApp +91 97427 22000.
Decision: Reuse the stack and components. Restyle to Aaroha tokens (gold #D8A170, olive #1E272D, terracotta #D69E7B, cream #F8F3EC, black) and fonts (Cinzel, Playfair Display, Inter). Content comes from the PDF. Experiences get their own static pages (/experiences/[slug]) so each commercial intent owns one URL (keyword map). The Nakshatra phase 5/6 work is archived on branch `nakshatra-archive` (c54ae93). No email channel (none given); WhatsApp and phone only. The repo/URL name stays `nakshathra-website` until the user renames it (that rename also changes basePath and siteUrl).

## ADR-14: Repo renamed to aaroha-website  (2026-12-15, status: accepted; amends ADR-6/ADR-13)
Context: The user asked to rename the repo. On project Pages, the repo name is the URL path.
Decision: Rename vjk7989/nakshathra-website → vjk7989/aaroha-website. basePath, NEXT_PUBLIC_BASE_PATH and siteUrl become /aaroha-website and https://vjk7989.github.io/aaroha-website, and the tests and llms.txt follow. GitHub redirects the old repo URL, but NOT the old Pages URL: https://vjk7989.github.io/nakshathra-website/ stops serving.

## ADR-15: Struxora layout with the Aaroha skin  (2026-12-15, status: accepted; supersedes the layout/rhythm part of ADR-13)
Context: The user said the site should not look like the PDF slides. Use the struxora.framer.website structure, with only the PDF's assets, palette, fonts and copy, and keep the gallery, testimonials, WhatsApp FAB and Book FAB.
Decision: A white page with cream bands; dark tones only inside rounded image cards; an inset rounded hero with glass cards; numbers cards; an about split; a numbered experiences list; a spaces grid; centered wellness cards; a culinary image band; a journal teaser; a footer with a giant wordmark. Olive pills are the primary buttons and gold is the accent. Cinzel headings in natural case. Content, data, routes, SEO and booking logic stay; only presentation and section composition change. Spec: design-spec.md "Layout v2".

## ADR-16: Hallmark polish pass  (2026-12-15, status: accepted)
Context: The user asked to "use https://github.com/nutlope/hallmark and improve the site". Hallmark is an anti-slop design skill with a Floor (never ship), Reflex defaults and a linter. The user earlier fixed the layout to Struxora with the PDF palette and fonts (ADR-15).
Decision: Use Hallmark's official **polish** depth (keeps the system and the layout; fixes only what gates name), run from a read-only clone at D:\tools\hallmark, without installing the plugin. Fix every Floor finding: 10a transition-all; 19 dashes in copy; 20 the check stamp; 34 overflow-x clip; 48 colour literals; 54 eyebrows; 63 middle-dot meta; 67 tracked small caps; plus contrast (gold text on light fails AA → a darker gold-ink token for text), focus-visible and reduced motion. Fix the cheap Reflex items: 7b pure white → warm white; 11 image scale on hover → container feedback; 29 backdrop-blur glass → solid translucent; F16 ::selection/scrollbar. Gate 58 (hero word count) is a note at polish (the words are the owner's). The --render pass needs puppeteer (not installed; disk and memory are tight), so contrast, focus and motion are checked by hand and with tests instead.

## ADR-17: AEO fixes from the openaeo site check  (2026-12-16, status: accepted)
Context: The user asked to use https://github.com/wespreadjam/openaeo for AEO, then approved its fixes. Its site check (run from the read-only clone at D:\tools\openaeo) passed crawler access, raw-HTML text, schema, canonicals, llms.txt and the sitemap. It flagged findings 7 (pages that don't name the brand early), 5 (name collision: "Aaroha" is common), 9 (no price text) and 1/4 (no buyer-words answers).
Decision: Name "Aaroha" with "event estate in Anekal, Bengaluru" in the first sentence of every page's body (not in titles or metas, which the keyword map owns, so there is no cannibalization). Disambiguate in the JSON-LD (alternateName, disambiguatingDescription, a description that starts with the full identity) and in the first lines of llms.txt. Add an honest pricing FAQ (no invented numbers: the quote depends on format, date and guests, via WhatsApp) and 3 buyer-words FAQs built from PDF facts only. Not done (needs the user): Search Console/Bing Webmaster sitemap submission or a custom domain (project-page robots.txt isn't read at the host root), and the answer audit across engines (better after launch).

## ADR-18: Mobile bottom tab bar + responsive pass  (2026-12-16, status: accepted; amends ADR-15 nav)
Context: The user asked for the site to work well at every screen size, with the mobile menu at the bottom instead of a side sheet. A Playwright sweep of the live site (320/360/375/414/768/1024/1280/1920 px; home, a wedding page, gallery, a post, contact) found no horizontal overflow, but: the hero H1 breaks "TOGETHERNESS" mid-word at 320 px (fixed 38px), the booking stat cards cramp at 320 px, and tap targets under 44 px (guest stepper 32 px, form inputs 32 px, footer phone/WhatsApp links 20 px, the tablet top-nav links 21 px, the logo link 32 px).
Decision: Below md (768 px) the side Sheet menu is removed and a fixed bottom tab bar (Home, Experiences, Gallery, Journal, Contact; icon + label, aria-current on the active tab) is the mobile nav; the top header keeps only the logo there. Estate stays in the desktop nav and footer (it's a home anchor; 5 tabs is the usual maximum). The floating Book and WhatsApp buttons stay (the user asked for them) and sit above the bar on mobile; the body gets bottom padding equal to the bar plus the iOS safe area (viewport-fit=cover). The hero H1 uses a fluid size clamp so no word breaks at 320 px. Every tap target is at least 44 px.
