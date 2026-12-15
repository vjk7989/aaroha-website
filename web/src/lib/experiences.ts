export type Experience = {
  slug: "celebrations" | "weddings" | "corporate" | "wellness";
  number: "01" | "02" | "03" | "04";
  eyebrow: string;
  title: string;
  seoTitle: string;
  description: string;
  keywords: string[];
  format: string;
  tone: "terracotta" | "olive" | "forest" | "cream";
  hero: string;
  photos: string[];
  chips: string[];
  story: string;
  experience: string[];
  addedValue: string[];
  timeline?: { time: string; title: string; note: string }[];
};

export const experiences: Experience[] = [
  {
    slug: "celebrations",
    number: "01",
    eyebrow: "Celebrations of sorts",
    title: "Celebrations",
    seoTitle: "Celebrations: Birthday & Baby Shower Venue",
    description:
      "A birthday and baby shower venue in Bengaluru: lawn, pool and hall for 10 to 50 guests, as an 8-hour social or a 24-hour stay at Aaroha, Anekal.",
    keywords: [
      "birthday & baby shower venue in Bengaluru",
      "anniversary venue",
      "milestone party venue",
    ],
    format: "8-hour social · 24-hour stay",
    tone: "terracotta",
    hero: "/images/celebration-hall.jpg",
    photos: ["/images/celebration-hall.jpg", "/images/celebration-evening.jpg"],
    chips: ["Birthdays & born-days", "Baby showers", "Anniversaries", "Achievements"],
    story:
      "For the birthday that deserves more than a hall booking. For the baby shower held between forest and family, the born-day marked with the people who were there for the actual day, the anniversary that's earned a proper pause. Aaroha scales to the size of your moment — from an intimate ten to a full fifty across the lawn.",
    experience: [
      "Use of the lawn, pool and hall / the full estate",
      "Milestone styling in your chosen palette",
      "Family-style dining, or a plated occasion",
      "Sunset hour reserved for photographs",
    ],
    addedValue: [
      "Personalised welcome signage at the gate",
      "Curated arrival playlist matched to the occasion",
      "Fire circle send-off as the evening closes",
      "Kitchenette access for a family member's own recipe",
    ],
  },
  {
    slug: "weddings",
    number: "02",
    eyebrow: "Weddings & engagements",
    title: "Weddings & Engagements",
    seoTitle: "Weddings & Engagements: Intimate Wedding Venue",
    description:
      "An intimate wedding venue in Bengaluru for haldi, mehendi, phera and engagement: a 24-hour estate takeover for up to 50 guests with family stay-over.",
    keywords: [
      "intimate wedding venue in Bengaluru",
      "haldi mehendi venue",
      "engagement venue",
      "small wedding",
    ],
    format: "24-hour estate takeover",
    tone: "olive",
    hero: "/images/wedding-entrance.jpg",
    photos: ["/images/wedding-entrance.jpg", "/images/wedding-reception.jpg"],
    chips: [
      "Fire altar ceremony",
      "Mehendi & haldi",
      "Family stay-over",
      "Engagement soiree at the poolside deck",
    ],
    story:
      "Two families, one canopy. Aaroha is built for the wedding that wants closeness over crowd-size — haldi on the lawn by morning, phera at the fire altar by evening, and an after-party on the machan that runs past midnight, with family sleeping over rather than driving home.",
    experience: [
      "Mehendi & haldi staged on the open lawn",
      "Fire altar ceremony space for the phera",
      "Engagement soiree at the poolside deck",
      "Reception for 50 seated in the hall, with kitchenette catering support",
    ],
    addedValue: [
      "3 en-suite bedrooms held for the immediate family",
      "Priest coordination for the fire altar ceremony",
      "Bridal & groom's suite styling",
      "Golden-hour photography slots reserved in the run of show",
    ],
    timeline: [
      { time: "Morning", title: "Haldi & mehendi", note: "On the open lawn" },
      { time: "Evening", title: "Phera at the altar", note: "Fire altar ceremony" },
      { time: "Night", title: "Machan after-party", note: "Family stays over" },
    ],
  },
  {
    slug: "corporate",
    number: "03",
    eyebrow: "The offsite",
    title: "Corporate Outings & Team Building",
    seoTitle: "Corporate Offsites & Team Building",
    description:
      "A corporate offsite venue near Bengaluru: AV-ready hall for 50, team building across the grounds and pool, and a sunset debrief on the machan.",
    keywords: [
      "corporate offsite venue near Bengaluru",
      "team outing venue",
      "team building venue",
    ],
    format: "8-hour offsite · 24-hour retreat",
    tone: "forest",
    hero: "/images/corporate-hall.jpg",
    photos: ["/images/corporate-hall.jpg", "/images/corporate-lawn.jpg"],
    chips: ["Strategy sessions", "Team building", "Sunset debrief", "Overnight retreat"],
    story:
      "An offsite that doesn't just relocate the conference room. Strategy sessions move from the hall to the lawn as the day opens up, team-building runs across the grounds, and the evening closes with a debrief on the machan instead of a slide deck.",
    experience: [
      "Facilitated team-building across the estate",
      "Sunset debrief on the terrace machan",
    ],
    addedValue: [
      "A guided meditation or sound-healing add-on to close the day",
      "Overnight retreat option across all three bedrooms",
      "High-speed connectivity through the hall",
      "Working lunch — South or North, or both",
      "AV-ready hall for 50, with breakout space on the lawn",
      "Poolside networking sessions",
    ],
    timeline: [
      { time: "Morning", title: "Strategy in the hall", note: "AV-ready, break on the lawn" },
      { time: "Afternoon", title: "Team building", note: "Across the grounds & pool" },
      { time: "Evening", title: "Sunset debrief", note: "On the terrace machan" },
    ],
  },
  {
    slug: "wellness",
    number: "04",
    eyebrow: "Wellness experience",
    title: "Wellness",
    seoTitle: "Wellness: Sound Healing & Five-Element Retreat",
    description:
      "A sound healing and wellness retreat near Bengaluru: mud bath, water spa and guided meditation across five elements, each held by a practitioner.",
    keywords: [
      "sound healing & wellness retreat near Bengaluru",
      "mud bath",
      "guided meditation",
      "five elements",
    ],
    format: "Single session · full-day journey",
    tone: "olive",
    hero: "/images/wellness-sound-healing.jpg",
    photos: [
      "/images/wellness-sound-healing.jpg",
      "/images/wellness-hall.jpg",
      "/images/wellness-terrace.jpg",
    ],
    chips: ["Sound healing", "Water spa", "Soil walk", "Mud bath", "Fire altars", "Guided meditation"],
    story:
      "A descent inward, and a rise back out — Aaroha's wellness journey moves the body through five elements, from breath to earth to fire, each held by a practitioner rather than left self-guided.",
    experience: [
      "Himalayan bowl & gong bath, held open-air on the lawn",
      "Pool-based hydrotherapy & float rituals",
      "A barefoot grounding trail across the grounds",
      "Ceremonial fire meditation, lit at dusk",
    ],
    addedValue: [
      "Sound healers for bowl & gong sessions",
      "Certified meditation guides for breathwork",
      "Ayurvedic ritual leaders for mud & soil work",
    ],
  },
];

export function getExperience(slug: string): Experience | undefined {
  return experiences.find((e) => e.slug === slug);
}

export const elements = [
  { sanskrit: "Akasha", title: "Sound healing", line: "Himalayan bowl & gong bath, held open-air on the lawn.", icon: "audio" },
  { sanskrit: "Jala", title: "Water spa", line: "Pool-based hydrotherapy & float rituals.", icon: "water" },
  { sanskrit: "Prithvi", title: "Soil walk", line: "A barefoot grounding trail across the grounds.", icon: "soil" },
  { sanskrit: "Prithvi", title: "Mud bath", line: "A detoxifying earth ritual, drawn from the land itself.", icon: "mud" },
  { sanskrit: "Agni", title: "Fire altars", line: "Ceremonial fire meditation, lit at dusk.", icon: "fire" },
  { sanskrit: "Vayu", title: "Guided meditation", line: "Breathwork & stillness, one-on-one or in a circle.", icon: "air" },
] as const;

export const wellnessProgrammes = {
  practitioners: [
    "Sound healers for bowl & gong sessions",
    "Certified meditation guides for breathwork",
    "Ayurvedic ritual leaders for mud & soil work",
  ],
  formats: [
    "60-minute session — single element",
    "Half-day journey — three elements",
    "Full 24-hour immersion — all five elements",
  ],
  pairedWith: [
    "A private family stay, closing on the fire altar",
    "A corporate offsite, closing the working day",
    "The morning after a wedding or celebration",
  ],
};
