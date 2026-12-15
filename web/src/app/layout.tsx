import type { Metadata, Viewport } from "next";
import { Cinzel, Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { FloatingActions } from "@/components/site/floating-actions";
import { JsonLd } from "@/components/site/json-ld";
import { absoluteUrl, siteUrl } from "@/lib/seo";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const description =
  "Aaroha is a private event estate in Bengaluru, in Anekal: celebrations, weddings, offsites and wellness, as an 8-hour social or 24-hour stay.";
const title = "Aaroha: Private Event Estate in Anekal, Bengaluru";
const ogImage = absoluteUrl("/images/estate-sunset.jpg");

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: { default: title, template: "%s · Aaroha" },
  description,
  applicationName: "Aaroha",
  category: "events",
  alternates: { canonical: "./" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Aaroha",
    url: "./",
    title,
    description,
    images: [
      {
        url: ogImage,
        width: 1024,
        height: 768,
        alt: "Aaroha estate at sunset in Anekal, Bengaluru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${cinzel.variable} ${playfair.variable} ${inter.variable} scroll-smooth scroll-pt-16 md:scroll-pt-20`}
    >
      <body className="min-h-screen flex flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0 bg-cream text-olive font-sans antialiased"><JsonLd />
        {children}
        <FloatingActions />
      </body>
    </html>
  );
}
