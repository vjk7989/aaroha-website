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
