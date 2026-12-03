import type { Metadata } from "next";
import { JsonLd, baseOpenGraph, breadcrumbJsonLd, ogImage } from "@/src/seo";
import { faqs } from "@/src/faqs";

export const metadata: Metadata = {
  title: "Contact & FAQ",
  description:
    "Contact Heritage Design Center in Lacey, WA. Call (360) 557-3441, email the showroom, book a free consultation, or find answers to common questions.",
  alternates: { canonical: "https://www.heritagedesignctr.com/contact" },
  openGraph: {
    ...baseOpenGraph,
    title: "Contact & FAQ · Heritage Design Center",
    description: "Call, email, or visit our kitchen and bath showroom in Lacey, WA, and find answers to common questions.",
    url: "https://www.heritagedesignctr.com/contact",
    images: [ogImage("showroom.jpg", "Heritage Design Center showroom in Lacey, WA")],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & FAQ · Heritage Design Center",
    description: "Call, email, or visit our showroom in Lacey, WA.",
    images: ["/og/showroom.jpg"],
  },
};

const faqJsonLd = {
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd graph={[breadcrumbJsonLd("Contact & FAQ", "/contact"), faqJsonLd]} />
      {children}
    </>
  );
}
