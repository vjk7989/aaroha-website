import { faqs } from "@/lib/faq";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

const amenities = [
  "Steam bath",
  "Massage suite",
  "Ice bath",
  "Sound & music therapy",
  "Rooftop stargazing deck with telescope",
  "Pool",
  "Library & co-working",
  "Bonfire deck",
  "Wellness kitchen",
];

const description =
  "A boutique wellness retreat under a hill of stars in Muddenahalli, Nandi Hills: six en-suite rooms, mini spa, Ayurvedic healing kitchen and a rooftop stargazing deck.";

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Resort", "LodgingBusiness"],
      "@id": absoluteUrl("/#resort"),
      name: "Nakshatra Wellness Retreat",
      description,
      url: absoluteUrl("/"),
      image: absoluteUrl("/images/hero-villa.jpg"),
      telephone: site.phone,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Muddenahalli, Chikkaballapur district, Nandi Hills",
        addressLocality: "Muddenahalli",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      checkinTime: "14:00",
      checkoutTime: "11:00",
      numberOfRooms: 6,
      amenityFeature: amenities.map((name) => ({
        "@type": "LocationFeatureSpecification",
        name,
        value: true,
      })),
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: "Nakshatra Wellness Retreat",
      url: absoluteUrl("/"),
      inLanguage: "en-IN",
    },
    {
      "@type": "FAQPage",
      "@id": absoluteUrl("/#faq"),
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
