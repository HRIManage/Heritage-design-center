import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import PromoBar from "@/components/PromoBar";
import ScrollAnimations from "@/components/ScrollAnimations";
import SmoothScroll from "@/components/SmoothScroll";
import { Analytics } from "@vercel/analytics/react";
import { SITE_URL, SITE_NAME, baseOpenGraph, ogImage } from "@/src/seo";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FAFAF8",
};

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: "Heritage Design Center · Kitchen & Bath Showroom · Lacey, WA",
    template: "%s · Heritage Design Center",
  },
  description:
    "Kitchen and bath design showroom in Lacey, Washington — serving all of Western Washington. Cabinetry, countertops, tile, and fixtures — all under one roof. Free design consultations available.",
  keywords: [
    "kitchen design Lacey WA",
    "bathroom design Olympia WA",
    "kitchen showroom Lacey Washington",
    "bath remodel Thurston County",
    "cabinetry showroom Lacey WA",
    "countertops Lacey WA",
    "Heritage Design Center",
    "kitchen remodel Olympia",
    "custom cabinetry Lacey",
    "tile showroom Lacey WA",
    "kitchen showroom Western Washington",
    "bath remodel Seattle WA",
    "kitchen design Tacoma WA",
    "kitchen remodel Bellevue WA",
    "cabinetry Western Washington",
    "countertops Tacoma",
    "kitchen showroom Puget Sound",
    "bath design Western WA",
    "kitchen remodel Thurston County",
    "design showroom Pacific Northwest",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  openGraph: {
    ...baseOpenGraph,
    url: SITE_URL,
    title: "Heritage Design Center · Kitchen & Bath Showroom · Lacey, WA",
    description:
      "Kitchen and bath design showroom in Lacey, WA — serving all of Western Washington. Cabinetry, countertops, tile, and fixtures — all under one roof. Free design consultations.",
    images: [ogImage("home.jpg", "Heritage Design Center showroom — Lacey, WA")],
  },
  twitter: {
    card: "summary_large_image",
    title: "Heritage Design Center · Kitchen & Bath Showroom · Lacey, WA",
    description:
      "Kitchen and bath design showroom in Lacey, WA. Cabinetry, countertops, tile, and fixtures all under one roof.",
    images: ["/og/home.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cinzel.variable} ${cormorant.variable} ${jost.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <SmoothScroll />
        <PromoBar />
        <ScrollAnimations />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
