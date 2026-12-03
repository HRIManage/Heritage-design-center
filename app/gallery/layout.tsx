import type { Metadata } from "next";
import { JsonLd, baseOpenGraph, breadcrumbJsonLd, ogImage } from "@/src/seo";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse past kitchen and bath projects designed and supplied by Heritage Design Center in Lacey, WA. Real results for real homeowners across Western Washington.",
  alternates: { canonical: "https://www.heritagedesignctr.com/gallery" },
  openGraph: {
    ...baseOpenGraph,
    title: "Gallery · Heritage Design Center",
    description:
      "Past kitchen and bath projects designed and supplied by Heritage Design Center. Serving all of Western Washington.",
    url: "https://www.heritagedesignctr.com/gallery",
    images: [ogImage("gallery.jpg", "Kitchen and bath gallery projects by Heritage Design Center")],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery · Heritage Design Center",
    description:
      "Browse real kitchen and bath projects designed and supplied by Heritage Design Center.",
    images: ["/og/gallery.jpg"],
  },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd graph={[breadcrumbJsonLd("Gallery", "/gallery")]} />
      {children}
    </>
  );
}
