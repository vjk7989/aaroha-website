# Hand-off 2026-12-16 (Phase 12 done: mobile bottom tab bar + responsive LIVE)
State: https://vjk7989.github.io/aaroha-website/ = Struxora layout + Aaroha skin + Hallmark polish (ADR-16) + AEO fixes (ADR-17) + mobile bottom tab bar/responsive pass (ADR-18, 8ca535b). Gate: lint 0 errors, tsc clean, 836/836 tests, build OK; sweep 320 to 1920 px: no overflow, all tap targets >=44px.
In flight: none.
Gotchas: low memory → vitest --maxWorkers=2 --testTimeout=20000, one agent at a time; npm --cache D:\Caches\npm; C: freed to ~15 GB (was 0); openaeo clone at D:\tools\openaeo (run with MSYS_NO_PATHCONV=1 and Windows paths); the `cn` npm package in components/ui is shadcn's official one (checked).
User inputs pending: real reviews/photos, Instagram URL, booked dates, Search Console/Bing sitemap submission (or a custom domain).

## Previous
# Hand-off 2026-12-16 (Phase 10 done: Hallmark polish LIVE)
State: https://vjk7989.github.io/aaroha-website/ = Struxora layout + Aaroha skin + Hallmark polish (ADR-16). Local gate: 712 tests (+19 excerpt cases); sloplint 0 FAIL/0 REFLEX (3 WARN: nav/dialog/sheet blur, 1 NOTE: hero 21 words). Deploys run tests+build in CI.
In flight: none.
Gotchas: the PC is low on memory → vitest with --maxWorkers=2 --testTimeout=20000; one agent at a time. C: was at 0 MB free (causes the git.exe 0xc000012d popups). Hallmark clone at D:\tools\hallmark (read-only; sloplint runs from D:\tools\hl-run). hallmark-polish.test.ts enforces the rules.
User inputs pending: real reviews/photos, Instagram URL, booked dates.

## Previous
# Hand-off 2026-12-15 (Phase 9 done: Struxora layout v2 LIVE)
State: https://vjk7989.github.io/aaroha-website/ shows the Struxora layout with the Aaroha skin (ADR-15). Gate: 677/677 x2, lint 0 errors, build OK. The old /nakshathra-website/ URL returns 404 (repo renamed, ADR-14).
In flight: none.
Open/minor: footer column order differs from the spec (Visit·Bookings·Follow·Explore); the wellness H2 has no full stop vs the spec. User inputs pending: real reviews/photos, Instagram URL, booked dates.
Gotchas: npm --cache D:\Caches\npm; D: ~1.8 GB free; the dev server was killed for low memory: preview via a static copy of out/ + python http.server; playwright-core scripts must live in scratchpad/shots to resolve.

## Previous
# Hand-off 2026-12-15 (Phase 9: Struxora layout v2 in progress)
State: Repo renamed → vjk7989/aaroha-website; live https://vjk7989.github.io/aaroha-website/ (c9f38e7, PDF-slide look). The user asked for the Struxora structure with the Aaroha skin (ADR-15, design-spec "Layout v2").
In flight: L1 (D1 core sections + page.tsx), L2 (D2 experiences/spaces/wellness/culinary/experience pages), L3 (D3 gallery/testimonials/journal teaser/faq/booking/FABs/inner pages).
Next: test writers update the tests for the layout changes → Haiku gate → push → screenshots to the user.
Reference shots: scratchpad/shots/strux-overview.png, strux-desktop-full.png.

## Previous
# Hand-off 2026-12-15 (Aaroha LIVE)
State: Aaroha site deployed at https://vjk7989.github.io/nakshathra-website/ (commit 035311c, Actions green). Gate: lint 0 errors, tsc clean, vitest 622/622 twice, build 18 pages. Nakshatra work archived on branch nakshatra-archive.
In flight: none.
Next (user input needed): real guest reviews/photos (testimonials.ts is empty by design, ADR-11), Instagram URL (site.ts socials "#"), optional repo rename (changes basePath + siteUrl), real booked dates in lib/availability.ts.
Gotchas: npm needs --cache D:\Caches\npm; D: ~1.8 GB free; next build type-checks tests; under vitest next/link drops trailing slashes.

## Previous
# Hand-off 2026-12-15 (Aaroha rebuild in progress)
State: The user switched the site to AAROHA (PDF brand guide) and chose to replace Nakshatra in the same repo/URL (ADR-13). Nakshatra WIP is archived on branch nakshatra-archive (c54ae93, pushed). Local main = c54ae93 + Aaroha assets (not pushed). Live site still shows Nakshatra (973ecd3).
In flight: A1 foundation → new lean-developer.
Next: A2 (D1) / A3 (D2) / A4 (D3) in parallel after A1, then A5, A6, tests, gate, deploy.
Assets: PDF extraction in scratchpad/aaroha (text.txt, sheet1/2.png, img/, logo/). Photos in web/public/images (23), logos in web/public/brand.
Gotchas: npm needs --cache D:\Caches\npm; D: ~1.8 GB free. There is no Aaroha email; WhatsApp only.

## Previous
# Hand-off 2026-12-15 (STOPPED by user mid-Phase 5/6)
State: Live site = commit 973ecd3 (Phases 0-4). Phase 5/6 work is UNCOMMITTED in web/ and not deployed.
Stopped mid-task: T17 journal (D2, partial files possible in src/lib/blog.ts, src/app/blog/), T13 page/nav assembly (D1, state unknown), T15/T16 tests (partial).
Done, tests green, uncommitted: T10 WhatsApp FAB + phone; T11 booking panel + availability; T12 SEO/AEO/GEO (+f1); T15 testimonials marquee; T16 gallery.
Pending: T11-f1 (ranges param seam), T13, T17, T18, T19 gate + deploy.
Next step on resume: run `npx tsc --noEmit && npx vitest run` in web/ to see what the stop left behind, then finish T13, T17 and T18 and run the gate.

## Previous hand-off
# Hand-off 2026-12-15 (session 1 end)
State: All tasks T0–T8 done. Live at https://vjk7989.github.io/nakshathra-website/ (repo vjk7989/nakshathra-website, public). First commit 1e9a5b4. Gate: lint 0 errors (14 unused-var warnings in tests), tsc clean, 236/236 vitest (×2), static export build OK.
In flight: none
Blocked: none
Next step: content polish when the user wants it (real phone, Instagram/WhatsApp links, prices, guest names, clean images without the AI sparkle watermark).
Resources: cpu 16, ram 15 GB. D: had ~2 GB free after clearing the npm/pnpm caches; G: (npm cache drive) is nearly full.
Tools: no code graph (greenfield). Screenshots: scratchpad/shots/shot.mjs (playwright-core + Edge channel, temp profile).
Gotchas:
- npm commands must use `--cache D:\Caches\npm` (the configured cache drive G: is full). create-next-app's install fails with EALLOWSCRIPTS; plain `npm install` works.
- basePath "/nakshathra-website" is production-only. next/image src must go through `asset()` (src/lib/asset.ts). Use next/link for internal links.
- shadcn calendar.tsx was hand-patched (ADR-7); re-running `shadcn add calendar` overwrites the fix.
- `next dev` writes web/AGENTS.md (left untracked).
- The local dev server may still be running on port 3000 (background task).
- Forms are mailto only (ADR-3).
Commands: `cd web && npm run dev` · gate: `npm run lint && npx tsc --noEmit && npm test && npm run build` · deploy = push to main.
