import type { Metadata } from "next";
import { JsonLd, baseOpenGraph, breadcrumbJsonLd, ogImage } from "@/src/seo";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore Heritage Design Center's full material library — cabinetry, countertops, tile, fixtures, and bath in our Lacey, WA showroom. Top brands, all in one place.",
  alternates: { canonical: "https://www.heritagedesignctr.com/collections" },
  openGraph: {
    ...baseOpenGraph,
    title: "Collections · Heritage Design Center",
    description:
      "Cabinetry, countertops, tile, fixtures, and bath — explore every material we carry at our Lacey, WA showroom.",
    url: "https://www.heritagedesignctr.com/collections",
    images: [ogImage("collections.jpg", "Cabinetry and countertop collections at Heritage Design Center")],
  },
  twitter: {
    card: "summary_large_image",
    title: "Collections · Heritage Design Center",
    description:
      "Explore cabinetry, countertops, tile, fixtures, and bath materials in our Lacey showroom.",
    images: ["/og/collections.jpg"],
  },
};

export default function CollectionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd graph={[breadcrumbJsonLd("Collections", "/collections")]} />
      {children}
    </>
  );
}
