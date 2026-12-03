import type { Metadata } from "next";
import { JsonLd, baseOpenGraph, breadcrumbJsonLd, ogImage } from "@/src/seo";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Heritage Design Center collects, uses, and protects the information you share with us through our website, consultation booking, and contact forms.",
  alternates: { canonical: "https://www.heritagedesignctr.com/privacy" },
  openGraph: {
    ...baseOpenGraph,
    title: "Privacy Policy · Heritage Design Center",
    description:
      "How Heritage Design Center collects, uses, and protects the information you share with us.",
    url: "https://www.heritagedesignctr.com/privacy",
    images: [ogImage("home.jpg", "Heritage Design Center showroom — Lacey, WA")],
  },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd graph={[breadcrumbJsonLd("Privacy Policy", "/privacy")]} />
      {children}
    </>
  );
}
