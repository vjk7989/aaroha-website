# Nakshatra website: design spec

The site uses the **layout and interaction language of struxora.framer.website**, with **Nakshatra branding and copy** taken from the two source HTML files in this folder. Do not copy Struxora's text or images.

## Brand tokens (from Nakshatra_Brand_Guidelines)
| token | hex | use |
|---|---|---|
| clay | #A4502E | primary brand, primary buttons, accents, eyebrow labels |
| clay-deep | #7E3A22 | button hover |
| ink | #231E19 | body text, dark sections (footer, final CTA, stats band) |
| ink-soft | #5C544A | secondary text |
| gold (brass) | #C2974A | fine rules, the logo mark on dark, ✦ glyphs, numbers on dark |
| sage | #6E7553 | tags/chips (wellness cues) |
| paper | #EDE6D8 | page background |
| cream | #F1E7D4 | cards, alternating section background |
| line | #D8CEBB | 1px borders and dividers |

Fonts (next/font/google): **Playfair Display** 400/500/600 for the wordmark and display headings (the wordmark is set in caps with letter-spacing .25em). **Cormorant Garamond** 400/500 with italic for kickers, quotes and taglines (italic). **Hanken Grotesk** 300–600 for body, labels, nav and buttons.

## Struxora layout language (apply everywhere)
- Container max-w 1280px, px 24 (mobile) / 40 (desktop). Section padding py-24 md:py-32.
- **Section header pattern:** a small uppercase eyebrow (Hanken, 12px, tracking .2em, clay), with a short 24px gold rule before it. Then a large display H2 (Playfair, text-4xl md:text-6xl, leading-tight, ink, max-w ~16ch). Then an optional italic kicker (Cormorant, text-xl, ink-soft). Header and CTA are often split: header on the left, a pill CTA right-aligned on desktop.
- **Numbered labels** "01", "02", ... in Hanken 13px tabular-nums, clay, above card titles.
- **Radius:** cards and images rounded-[20px]; the large hero/feature media rounded-[28px]. Buttons are full pills (rounded-full).
- **Buttons:** primary = clay bg, cream text, pill, px-6 py-3, with a small arrow icon (lucide ArrowUpRight) that nudges on hover. Secondary = transparent, 1px ink/20 border (cream/40 on dark), same pill. Use the shadcn `Button` with variants. Do not hand-roll buttons.
- **Cards:** cream bg, 1px line border, rounded-[20px], p-6 to p-8. On hover the image scales 1.04 over 700ms inside an overflow-hidden wrapper.
- **Motion:** every section's header and cards fade up as they enter the viewport (opacity 0→1, y 24→0, 0.7s ease-out, children staggered 0.08s). Use the shared `<Reveal>` component. Respect prefers-reduced-motion (no transform). No parallax, no marquee.
- **Nav:** fixed top. Transparent over the hero with cream text. After 40px of scroll it gets a paper/85 background with backdrop-blur and ink text. Logo (mark + "NAKSHATRA" wordmark) on the left, links in the centre, a "Book a stay" pill on the right. On mobile a hamburger opens a shadcn `Sheet`.
- Dark bands (stats, final CTA, footer) use the ink bg with cream text and gold accents.

## Page map (home `/`), in order. Struxora section → Nakshatra content
1. **Hero** (Struxora hero): a full-bleed `hero-villa.jpg` with ink gradient scrim, min-h-[100svh], content bottom-left. Eyebrow "Muddenahalli · Nandi Hills". H1 "A wellness retreat under a hill of stars" (Playfair, text-5xl md:text-8xl, cream). Kicker "Mind · Body · Soul". CTAs "Check availability" (#book, primary) and "Explore the retreat" (#retreat, secondary on dark).
2. **Pillars strip** (Struxora 01/02/03 service index): a 3-column row with top borders. 01 Mind, "Clarity"; 02 Body, "Vitality"; 03 Soul, "Spirit".
3. **Stats** (Studio in numbers): a lead line in Cormorant italic, "A boutique retreat, opening 2027 in the Nandi Hills." Then 4 stats: 6 "En-suite rooms"; G+1 "Roof deck & observatory"; 40 min "From BLR airport"; 6 "Ways to switch off". Big Playfair numbers.
4. **About** `#retreat`: eyebrow "The retreat", H2 "A home for slow living", kicker "Mind · Body · Soul". A split with the text on the left (the two "Brick, timber & open sky" paragraphs plus a feature list: Exposed brick & reclaimed timber; Jali-screened atrium; Six rooms with private terraces; Rooftop telescope deck) and `hero-villa.jpg` or `space-living.jpg` on the right.
5. **Spaces** (Selected Work, 4 project cards): eyebrow "The spaces", H2 "Brick, timber & open sky", CTA "Book a stay" (#book). A 2×2 grid of image cards: Open living & dining (Block A); Master suite (Block B); Glass conservatory (Rooftop); Central atrium (Jali & garden). Each card has an image, a sage tag, a title and a one-line blurb.
6. **Experiences** `#experiences` (Expertise, numbered cards): eyebrow "The experience", H2 "Your journey to inner peace", kicker "Six ways to switch off". Six cards, 01–06 (Nature/Hill & trail, Rejuvenation/Mini spa, Meditation/Stillness & sky, Revitals/Mind & body, Community/Clubhouse, Nourishment/Healing kitchen), with the copy from the landing HTML. Grid of 3 columns on desktop.
7. **Kitchen** `#kitchen`: eyebrow "Wellness kitchen", H2 "Nourishing body & soul", kicker "Wholesome, healing cuisine". 4 menu cards with images (smoothie-bowl, ayurvedic-thali, garden-salad, herbal-tea). A "Daily nourishment" rhythm row (6:30 Morning elixir · 8:00 Breakfast bowl · 12:30 Ayurvedic lunch · 4:00 Herbal tea · 7:00 Light healing dinner). A "South Indian classics" row of 4 round-cornered image tiles with captions (dosa, idli, rice-bowls, filter-coffee).
8. **Essence** (Our approach, 01–03): eyebrow "Brand essence", H2 "Stillness, under a hill of stars." 01 Grounded, 02 Tactile luxe, 03 Wholeness (copy from the brand guidelines).
9. **Location** `#location` (Craftsmanship band): eyebrow "Getting here", H2 "Muddenahalli, Nandi Hills", a paragraph, and 4 distance rows (~40 min BLR International Airport; ~30 min Nandi Hills viewpoint; ~35 min Skandagiri trek base; ~1.5 hr Central Bengaluru) as a bordered list.
10. **Testimonials** (Insights, 3 cards): eyebrow "Guest words", H2 "Rested, restored, returning". 3 quote cards with a gold ✦, a Cormorant italic quote and "[Guest name] · [City]".
11. **Booking** `#book`: eyebrow "Reserve your stay", H2 "Find your dates", a paragraph. A booking card with check-in/check-out (a shadcn Calendar in range mode inside a Popover), a guests stepper (1–12), a summary line ("3 nights · 2 guests" or "Select your dates to see your stay"), the note "From ₹[•••] per night · whole-villa & per-room rates", and a "Request to book" button. The button opens a `mailto:stay@nakshatra.retreat` link with the dates and guests in the subject and body. There is no backend.
12. **Final CTA** (closing CTA): a dark image band (`hero-villa.jpg` + scrim) with the full mark, H2 "Your stay is waiting", the line "A hill, a home, and a sky full of stars.", and buttons "Check availability" (#book) and "Contact us" (/contact).
13. **Footer** (ink): logo + "Wellness Retreat"; columns Visit (Muddenahalli, Chikkaballapur / Nandi Hills · Karnataka), Reservations (stay@nakshatra.retreat, +91 [••••• •••••]), Follow (Instagram, WhatsApp, both "#" placeholders), Explore (nav links). A bottom row "© 2027 Nakshatra Wellness Retreat" · "Powered by STORIES".

## `/contact` page (Struxora /contact)
A hero band (paper, not an image): eyebrow "Get in touch", H1 "Let's plan your stay." Then a 2-column layout. Left: H2 "We'd love to hear from you." and channels (Reservations: email; Phone; Address; WhatsApp), plus the note "Replies within one working day." Right: an enquiry form card (name, email, phone optional, dates text optional, message) built from shadcn Input/Textarea/Label/Button. Submit builds a mailto with the fields (validate the required name, email and message first, and show inline errors). Below that, the "How it works" 3 steps: 01 Send your enquiry; 02 We confirm availability & rates (within one working day); 03 Arrive and unwind. Then the Final CTA and the Footer.

## Assets (`web/public/images/`)
hero-villa.jpg, space-living.jpg, space-suite.jpg, space-conservatory.jpg, space-atrium.jpg, smoothie-bowl.jpg, ayurvedic-thali.jpg, garden-salad.jpg, herbal-tea.jpg, dosa.jpg, idli.jpg, rice-bowls.jpg, filter-coffee.jpg; `web/public/brand/mark-simple.svg`, `mark-full.svg` (stroke=currentColor). Use next/image with descriptive alt text.
