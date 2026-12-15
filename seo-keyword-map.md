# SEO keyword map: Aaroha (one primary intent per URL, no cannibalization)

Rule: each URL owns one **primary keyword or intent**. No other URL uses that phrase in its `<title>`, H1 or meta description. Supporting pages link to the owner with its primary phrase as anchor text. Every page has a unique title, H1 and description, and a self-canonical. Informational posts never compete with commercial venue pages.

| URL | Primary keyword / intent | Secondary (supporting only) | Intent | Title (template adds " · Aaroha") |
|---|---|---|---|---|
| `/` | private event estate in Bengaluru | Anekal venue, party venue with stay, estate for gatherings | commercial | Aaroha: Private Event Estate in Anekal, Bengaluru *(absolute)* |
| `/experiences/celebrations/` | birthday & baby shower venue in Bengaluru | anniversary venue, milestone party venue | commercial | Celebrations: Birthday & Baby Shower Venue |
| `/experiences/weddings/` | intimate wedding venue in Bengaluru | haldi mehendi venue, engagement venue, small wedding | commercial | Weddings & Engagements: Intimate Wedding Venue |
| `/experiences/corporate/` | corporate offsite venue near Bengaluru | team outing venue, team building venue | commercial | Corporate Offsites & Team Building |
| `/experiences/wellness/` | sound healing & wellness retreat near Bengaluru | mud bath, guided meditation, five elements | commercial | Wellness: Sound Healing & Five-Element Retreat |
| `/gallery/` | Aaroha estate photos (branded) | venue photos | navigational | Gallery: Photos of the Estate |
| `/contact/` | contact / book Aaroha (branded) | WhatsApp booking | navigational | Contact & Bookings |
| `/blog/` | Aaroha journal (branded hub) | event planning guides | navigational | Journal |
| `/blog/baby-shower-ideas-bengaluru/` | baby shower ideas | themes, planning checklist | informational | Baby Shower Ideas: A Calm, Family-First Plan |
| `/blog/haldi-mehendi-planning-guide/` | haldi and mehendi planning | timeline, décor, morning schedule | informational | Haldi & Mehendi Planning: A Simple Morning Guide |
| `/blog/one-day-team-offsite-agenda/` | one-day team offsite agenda | offsite schedule template, team activities | informational | A One-Day Team Offsite Agenda That Actually Works |
| `/blog/what-is-a-sound-bath/` | what is a sound bath | singing bowls, gong bath, what to expect | informational | What Is a Sound Bath? What to Expect at Your First |
| `/blog/24-hour-family-staycation/` | 24-hour family staycation | multi-generational getaway, family gathering ideas | informational | The 24-Hour Family Staycation: How to Plan One |

Guardrails: use only PDF facts or user facts for Aaroha (no prices, ratings, invented distances or times). No medical claims for wellness ("many guests find…"). Each post has 900–1400 words, a Key takeaways box (answer-first), H2/H3, 2–3 internal links (the matching experience page with its primary phrase as anchor, `/#book`, `/#faq` or a related post), BlogPosting + BreadcrumbList JSON-LD, OG type article and `keywords` (primary + 3–5 secondary). Venue pages get EventVenue JSON-LD context through the site-wide graph. No Review/AggregateRating markup until real reviews exist (ADR-11).
