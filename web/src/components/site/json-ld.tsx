import { faqs } from "@/lib/faq";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

const amenities = [
  "Lush lawn",
  "Hall for 50",
  "Swimming pool",
  "3 bedrooms with attached baths",
  "Terrace machan",
  "Kitchenette",
  "Fire altar",
];

const description =
  "Aaroha is a private event and wellness estate in Anekal, Bengaluru, Karnataka, India. It has a lush lawn, a hall for 50, a pool and 3 bedrooms for celebrations, weddings, offsites and wellness, as an 8-hour social or a 24-hour stay.";

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EventVenue", "LocalBusiness"],
      "@id": absoluteUrl("/#venue"),
      name: "Aaroha",
      alternateName: "Aaroha Estate, Anekal",
      disambiguatingDescription:
        "A private event and wellness estate in Anekal, Bengaluru, Karnataka, India. Not a festival, school or music group.",
      description,
      slogan: site.tagline,
      url: absoluteUrl("/"),
      image: absoluteUrl("/images/estate-sunset.jpg"),
      telephone: site.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Anekal",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      maximumAttendeeCapacity: site.capacity,
      amenityFeature: amenities.map((name) => ({
        "@type": "LocationFeatureSpecification",
        name,
        value: true,
      })),
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: "Aaroha",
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
