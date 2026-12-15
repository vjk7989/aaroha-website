import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "Nakshatra · A Wellness Retreat in the Nandi Hills",
  description:
    "A boutique wellness retreat under a hill of stars in Muddenahalli, Nandi Hills: six suites, mini spa, healing kitchen and a rooftop observatory.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${hanken.variable} scroll-smooth scroll-pt-20`}
    >
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
