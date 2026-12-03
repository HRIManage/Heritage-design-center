import type { Metadata } from "next";
import { JsonLd, baseOpenGraph, breadcrumbJsonLd, ogImage } from "@/src/seo";

export const metadata: Metadata = {
  title: "Builders & Trade Partners",
  description:
    "No showroom? Use ours. Heritage Design Center's trade partner program lets builders and contractors bring clients to our Lacey, WA showroom. We design and supply the materials, and you keep the client and the billing.",
  alternates: { canonical: "https://www.heritagedesignctr.com/trade" },
  openGraph: {
    ...baseOpenGraph,
    title: "Builders & Trade Partners · Heritage Design Center",
    description:
      "Bring your clients to our showroom. We handle design and material supply, and you keep the client and the billing.",
    url: "https://www.heritagedesignctr.com/trade",
    images: [ogImage("trade.jpg", "Heritage Design Center showroom cabinetry displays for trade partners")],
  },
  twitter: {
    card: "summary_large_image",
    title: "Builders & Trade Partners · Heritage Design Center",
    description:
      "A showroom for contractors who don't have one. We design and supply; you keep the client and the billing.",
    images: ["/og/trade.jpg"],
  },
};

export default function TradeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd graph={[breadcrumbJsonLd("Builders & Trade Partners", "/trade")]} />
      {children}
    </>
  );
}
