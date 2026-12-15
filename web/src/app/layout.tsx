import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { FloatingActions } from "@/components/site/floating-actions";
import { JsonLd } from "@/components/site/json-ld";
import { absoluteUrl, siteUrl } from "@/lib/seo";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const description =
  "Nakshatra, a wellness retreat in Muddenahalli, Nandi Hills, Chikkaballapur, 40 min from Bengaluru airport: six suites, spa, Ayurvedic kitchen and stargazing.";

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: {
    default: "Nakshatra · Wellness Retreat in Nandi Hills, near Bengaluru",
    template: "%s · Nakshatra Wellness Retreat",
  },
  description,
  keywords: [
    "wellness retreat",
    "Nandi Hills",
    "Muddenahalli",
    "Chikkaballapur",
    "retreat near Bengaluru",
    "Ayurvedic kitchen",
    "stargazing",
    "villa stay",
  ],
  applicationName: "Nakshatra Wellness Retreat",
  category: "travel",
  alternates: { canonical: "./" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Nakshatra Wellness Retreat",
    url: "./",
    title: "Nakshatra · Wellness Retreat in Nandi Hills, near Bengaluru",
    description,
    images: [
      {
        url: absoluteUrl("/images/hero-villa.jpg"),
        width: 1201,
        height: 880,
        alt: "Nakshatra villa among the hills of Nandi Hills",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nakshatra · Wellness Retreat in Nandi Hills, near Bengaluru",
    description,
    images: [absoluteUrl("/images/hero-villa.jpg")],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${playfair.variable} ${cormorant.variable} ${hanken.variable} scroll-smooth scroll-pt-20`}
    >
      <body className="min-h-screen flex flex-col"><JsonLd />
        {children}
        <FloatingActions />
      </body>
    </html>
  );
}
