# Aaroha website: design spec (supersedes the Nakshatra spec; see ADR-13)

Source: the "Copy of aaroha.pdf" Storytelling Concept & Brand Guide (24 slides). Text is extracted to
`C:\Users\vijay\AppData\Local\Temp\claude\s\922327799033\scratchpad\aaroha\text.txt`, and slide previews are `...\aaroha\sheet1.png` and `sheet2.png`.
Copy the PDF's wording. Fix only obvious typos: "Aaronha"/"Aaron" → Aaroha, "Fire-alt" → Fire altar, "Fala" → Jala, "halidi" → haldi, "patelside" → poolside, "detocifying" → detoxifying, "Facilitiated" → Facilitated.
The layout language stays Struxora (eyebrow + display heading, numbered cards, pill CTAs, fade-up reveals, sticky blurred nav). The look is Aaroha's.

## Brand tokens
| token | hex | use |
|---|---|---|
| kaala (black) | #0A0A0A (pure #000 for logos) | hero/cover, celebrations accents, footer |
| swarna (gold) | #D8A170 | primary accent: CTAs, eyebrows, numbers, rules, monogram |
| olive (Aaroha Olive) | #1E272D | primary dark surface (slate-olive); text on light |
| forest | #1B2920 | corporate / deep sections |
| terracotta | #D69E7B | warm section backgrounds (the brand-guide slides) |
| cream | #F8F3EC | light page background |
| shubra (white) | #FFFFFF | cards on cream, text on dark |
| line | #E6DCCD on light / white/12 on dark | hairlines |

Fonts (next/font/google): **Cinzel** 400 for every title and headline, in UPPERCASE with wide letter-spacing (0.04–0.08em; eyebrows 0.3em). **Playfair Display** 400 (never bold, italic allowed) for narrative lines, kickers and quotes. **Inter** 300–500 for body, labels, nav, buttons, menus and schedules.
Section rhythm alternates cream (light), terracotta (warm) and olive/forest/black (dark), as the slides do. Gold reads on all three.
Photography: golden-hour estate photos, with the dark leaf texture (`forest-leaves-dark.jpg`) as the hero/cover background. Watermark motif: `monogram-gold.png` or `monogram-olive.png` at ~6–10% opacity, bleeding off a section corner (as in the slides).
Radius: images rounded-[18px] with a thin gold 1px frame inset (the slides frame photos in a gold/terracotta border). Pills are rounded-full; cards are rounded-[18px].
Buttons: primary = gold bg, olive/black text; secondary = 1px gold border, gold text (on dark) or olive text (on light). Uppercase Inter 12px, tracking 0.2em, with an arrow.

## Logos (web/public/brand)
`logo-light.png` (white wordmark + gold monogram) on dark/photo; `logo-dark.png` (olive wordmark + gold monogram) on light; `monogram-gold.png`, `monogram-olive.png`. Minimum width 120px (brand rule). Never recolour, stretch or shadow.

## Site facts (lib/site.ts)
name "Aaroha"; tagline "An ascent into togetherness"; location "Anekal, Bengaluru"; WhatsApp/phone +91 97427 22000 (`919742722000`); no email. Formats: "8-hour social" (day & evening) and "24-hour stay" (private estate). Capacity: 50 guests seated in the hall. 3 en-suite bedrooms. 22,000 sq ft built & open, 0.5 acre, 180° forest & sunset facing.

## Pages
- `/` home: Hero → The name (आरोह, "Aaroha, meaning ascent") → Setting stats → The invitation (occasions chips + 24 HRS / 8 HRS / 50) → Experiences (4 cards → detail pages) → Wellness five elements (teaser) → The estate ("Everything within the gate", amenity grid + photos) → Culinary (South & North) → Gallery teaser → Guest words (marquee) → FAQ → Booking (#book) → Final CTA → Footer.
- `/experiences/[slug]/`: celebrations, weddings, corporate, wellness. Each has a hero photo, format badge, story paragraph, chips, "The experience" and "Added value" lists, a day timeline (weddings: Morning Haldi & mehendi / Evening Phera at the altar / Night Machan after-party; corporate: Morning Strategy in the hall / Afternoon Team building / Evening Sunset debrief), a photo pair, the related services (decor, sound and music for celebrations/weddings; wellness programmes for wellness), a booking CTA, and links to the other 3 experiences.
- `/gallery/` bento gallery of all estate photos; `/blog/` + 5 posts; `/contact/` (WhatsApp/call, enquiry form → WhatsApp, how it works).
- Floating WhatsApp + Book buttons on every page. Book panel: format (8-hour social / 24-hour stay), date (past and booked dates disabled; 24-hour = start date + next day), occasion (Celebration / Wedding & engagement / Corporate / Wellness / Other), guests 1–50 ("More than 50? Message us."), preferred start time, → "Request on WhatsApp".

## Copy anchors (verbatim from the PDF)
- Hero: eyebrow "Anekal · Bengaluru"; H1 "An ascent into togetherness"; sub "A 22,000 sq. ft. sanctuary above a deep forest valley, where celebration, ceremony, and stillness share one address."
- Name: "Aaroha, meaning ascent." + the Sanskrit/raga paragraph + quote "An estate that rises with every occasion it holds."
- Invitation: "Whatever you're marking, ascend here." + its paragraph.
- Final CTA: "Come for the reason you're marking. Stay for what rises in you while you're here."
- Voice lines (usable as pull quotes): "An 8-hour social, or a 24-hour stay." · "The fire altar is lit at dusk." · "Bring your extended family — we've built for that."

---
# Layout v2: Struxora structure, Aaroha skin (user request 2026-12-15; ADR-15). SUPERSEDES the "Pages" and section-rhythm parts above.
The user wants the site to look like https://struxora.framer.website/ in structure, spacing and components, NOT like the PDF slides. Keep only the PDF's assets, palette, fonts and copy. Reference screenshot: C:\Users\vijay\AppData\Local\Temp\claude\s\922327799033\scratchpad\shots\strux-overview.png (desktop, 4 columns, top-to-bottom, left-to-right); strux-desktop-full.png / strux-mobile-full.png are the full pages.

## Global look (Struxora)
- Page background **white**; "band" sections use **cream #F8F3EC**. NO terracotta/olive/black full-bleed bands: dark appears only inside **rounded image cards** (hero, craft band, final CTA). Footer = cream.
- Container max-w-[1240px] px-5 md:px-8; section padding py-20 md:py-28.
- **Eyebrow:** a small gold dot (size-1.5 rounded-full bg-gold) + Inter 11px uppercase tracking-[0.2em] text-olive/70. (No gold rule line.)
- **Headings:** Cinzel, NOT forced uppercase (Cinzel's lowercase is small caps), font-normal, text-olive, text-4xl md:text-[56px], leading-[1.05], tracking-[-0.01em]; at most 2 lines. Body Inter 15–16px text-olive/70, leading-relaxed. Playfair italic only for small accents (quotes, kickers).
- **Buttons:** primary = olive #1E272D pill, white text, Inter 13px medium (normal case), with a small gold dot or ArrowUpRight; secondary = white pill with a 1px line border, olive text. On dark images: a white pill (olive text) + a glass pill (white/10 bg, white/30 border, backdrop-blur). Gold is an ACCENT (dots, numbers, small icons, hover), not the main button colour.
- **Cards:** white on cream bands / cream on white, rounded-[20px], 1px border-line, p-6–8. Image cards rounded-[20px], with overflow-hidden and the image scaling 1.04 on hover.
- **Motion:** keep Reveal fade-up.

## Home, in order (Struxora section → Aaroha)
1. **Nav**: white/90 with blur, always solid (Struxora). Logo dark left; links centre (Inter 14px olive/70; active olive); olive pill "Plan your occasion" right. Mobile: Sheet.
2. **Hero** (inset card): `mx-2 md:mx-3 mt-[72px]`, rounded-[24px], overflow-hidden, h-[calc(100svh-84px)] min-h-[620px]; estate-sunset.jpg + a gradient scrim (from kaala/60 at the bottom-left). Top-left: eyebrow (white) "Anekal · Bengaluru"; H1 white "An ascent into togetherness" (Cinzel, text-5xl md:text-[76px]). Bottom-left: the sub paragraph (white/85, max-w-md) + pills "Plan your occasion" (white) and "Explore the estate" (glass). Bottom-right: 3 glass mini cards (white/10, backdrop-blur, rounded-2xl, p-4, w-40): "01 Celebrations · 8 or 24 hours", "02 Weddings · Estate takeover", "03 Offsites & wellness · Up to 50 guests". Hidden below md.
3. **Numbers** (Struxora "Studio in numbers"): white. A 2-column intro: left eyebrow "The estate in numbers"; right paragraph "Half an acre at the southern edge of Bengaluru, above a deep forest valley. Built for the occasions families return to: celebrations, ceremonies, offsites and quiet weekends." Then 4 cream stat cards (rounded-[20px], p-6, a big number in Cinzel 56px, a hairline, a label): 22,000 sq ft built & open · 50 guests seated in the hall · 3 en-suite bedrooms · 180° forest & sunset facing.
4. **About split** (Struxora About): white. Left: courtyard-tree.jpg rounded image card (aspect-[4/5]) with an overlay white note card bottom-left: "आरोह" (Playfair, gold) + "Devanagari — the ascending scale of a raga". Right: eyebrow "The name", H2 "Aaroha, meaning ascent.", the 2 PDF paragraphs, then 3 hairline rows (label left, meta right, olive/60): "8-hour social — Day & evening" · "24-hour stay — Private estate" · "Every occasion — Birthdays to weddings"; olive pill "Plan your occasion" → /#book.
5. **Experiences** (Struxora Expertise): cream band. Left (sticky on md): eyebrow "Experiences", H2 "Four ways to hold time here", the paragraph, olive pill "Plan your occasion". Right: 4 white numbered cards (01–04; number in gold, small), each with the title (Cinzel 24px), a 1–2-line description, the format meta and an arrow; the whole card links to /experiences/<slug>/. id="experiences".
6. **Spaces** (Struxora Selected work): white. Header row: eyebrow "The estate", H2 "Everything within the gate.", a paragraph; right: secondary pill "View the gallery" → /gallery/. A 2-col grid of 6 image cards (aspect-[4/3]), each with a white tag pill on the image (e.g. "Hall for 50"), then a small uppercase meta line, a title (Cinzel 22px) and a one-line description: Hall (hall.jpg) · Lush lawn (lawn-gathering) · Swimming pool (pool) · Terrace machan (terrace-machan) · Bedrooms (bedroom-loft) · Courtyard (courtyard-tree or estate-garden-path). id="estate".
7. **Wellness** (Struxora Approach): cream band, a CENTERED header: eyebrow "Wellness", H2 "Five elements, held by a practitioner.", paragraph. A 3×2 grid of white cards: a small gold circle with the number, the Sanskrit name (Playfair italic, gold), the title and a line. Below, a centred row of 3 small pills (60-minute session · Half-day journey · Full 24-hour immersion). id="wellness".
8. **Culinary** (Struxora "Every detail matters" dark band): a rounded-[24px] full-width image card (hall-social.jpg or celebration-evening.jpg) min-h-[560px] with a dark scrim; bottom-left: eyebrow (white) "Culinary", H2 white "South & North, served live.", one line; bottom-right on md: 2 glass cards listing South / North items. id="culinary".
9. **Gallery teaser**: white, header row (eyebrow "Gallery", H2 "Moments at Aaroha", pill "View the full gallery"), a bento grid of 6.
10. **Guest words**: cream band; Struxora-style header; the empty-state card (centered white card) or the marquee of white cards.
11. **Journal** (Struxora Insights): white. Header row: eyebrow "Journal", H2 "Notes from the estate", secondary pill "Read the journal" → /blog/. 3 article cards (image aspect-[4/3] rounded, then "date • reading time", a title (Inter 17px medium or Cinzel 20px), the description, a gold "Read the article" link).
12. **FAQ**: cream band, 2-col: left header (eyebrow "Good to know", H2 "Questions, answered.", a WhatsApp line); right an accordion of white rounded rows. id="faq".
13. **Booking**: white. 2-col: left header (eyebrow "Plan your occasion", H2 "Hold the estate for your day.", paragraph, 3 small format facts); right the BookingForm inside a cream rounded-[24px] card. id="book".
14. **Final CTA** (Struxora closing card): a rounded-[24px] image card (estate-evening.jpg) with a scrim, centered: H2 white "Your occasion, held here.", a line, pills "Plan your occasion" (white) + "Message us on WhatsApp" (glass).
15. **Footer** (Struxora): cream. Top: Logo dark + "An ascent into togetherness" + a short line; columns Explore (navLinks) · Bookings (phone, WhatsApp) · Follow (Instagram, WhatsApp) · Visit (Anekal, Bengaluru). Then a GIANT "AAROHA" wordmark in Cinzel, text-[clamp(80px,18vw,280px)], color gold/25 (or #E7D9C6), leading-none, overflow-hidden. Bottom row: "© 2027 Aaroha" left, "Stories & Xodeep" right.
Floating Book + WhatsApp buttons stay on every page. Book pill: olive bg, white text, gold calendar icon.

## Inner pages
A shared **PageHero** (white, pt-32 pb-12): eyebrow, H1 (Cinzel 48–64px), optional paragraph; optional image → an inset rounded-[24px] image card below (aspect-[21/9]). Used by /contact, /gallery, /blog. Experience pages: an inset rounded hero card (like the home hero, but h-[70svh]) with the eyebrow "Experience 0N", H1 and the format pill, then white/cream sections in the same card language (no full-bleed coloured bands). Blog post: white, max-w-[720px] article, rounded hero image.
