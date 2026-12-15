# SEO keyword map (one primary intent per URL, no cannibalization)

Rule: each URL owns exactly one **primary keyword or intent**. No other page uses that primary phrase in its `<title>`, H1 or meta description. Articles link to the owning page with the owner's primary phrase as anchor text (for example, "wellness retreat in Nandi Hills" → `/`). Every page has a unique title, H1, meta description and self-canonical. The blog never competes with the home page for the commercial head term.

| URL | Primary keyword / intent | Secondary (supporting only) | Search intent | Title (≤60 chars) |
|---|---|---|---|---|
| `/` | wellness retreat in Nandi Hills | wellness retreat near Bengaluru, Muddenahalli retreat, boutique retreat Chikkaballapur | commercial | Nakshatra · Wellness Retreat in Nandi Hills, near Bengaluru |
| `/contact/` | contact / book Nakshatra (branded) | Nakshatra WhatsApp, reservations | navigational | Contact · Nakshatra Wellness Retreat |
| `/gallery/` | Nakshatra retreat photos (branded) | villa photos, guest moments | navigational | Gallery: Photos of the Retreat · Nakshatra Wellness Retreat |
| `/blog/` | Nakshatra journal (branded hub) | slow travel notes, Nandi Hills guides | navigational | Journal · Nakshatra Wellness Retreat |
| `/blog/weekend-itinerary-from-bengaluru/` | slow weekend itinerary from Bengaluru | 2-day trip from Bangalore, weekend plan | informational | A Slow 48-Hour Weekend Itinerary from Bengaluru |
| `/blog/stargazing-near-bangalore/` | stargazing near Bangalore | night sky, telescope, dark skies Nandi Hills | informational | Stargazing near Bangalore: A Beginner's Guide |
| `/blog/skandagiri-sunrise-trek/` | Skandagiri sunrise trek | Kalavara Durga, sunrise above clouds | informational | Skandagiri Sunrise Trek: What to Know Before You Go |
| `/blog/ayurvedic-food-at-a-retreat/` | Ayurvedic food at a retreat | sattvic meals, detox bowls, healing kitchen | informational | Ayurvedic Food at a Retreat: A Day of Meals Explained |
| `/blog/digital-detox-near-bangalore/` | digital detox near Bangalore | unplug, screen-free weekend, mindful break | informational | Digital Detox near Bangalore: How to Truly Unplug |

Guardrails:
- Articles state only general, widely known facts about places (no exact trek distances, prices, timings or permits stated as fact; tell readers to check current local rules). Retreat facts come only from the brand copy or `site.ts`.
- No health or medical claims (say "many guests find…", never "cures" or "treats").
- Each article: `type: article` OG with publishedTime, a `keywords` array (primary + 3–5 secondary), BlogPosting + BreadcrumbList JSON-LD, 900–1400 words, H2/H3 structure, one "Key takeaways" list near the top (answer-first, for AEO), and 2–3 internal links (home booking, a related article, FAQ).
