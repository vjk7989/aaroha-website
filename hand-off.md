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
