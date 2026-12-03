import type { Metadata } from "next";
import { JsonLd, baseOpenGraph, breadcrumbJsonLd, ogImage } from "@/src/seo";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "From free consultation to material delivery — Heritage Design Center handles every step of your kitchen or bath project in Lacey, WA. See exactly what to expect.",
  alternates: { canonical: "https://www.heritagedesignctr.com/process" },
  openGraph: {
    ...baseOpenGraph,
    title: "Our Process · Heritage Design Center",
    description:
      "From free consultation to material delivery — see how we handle every step of your kitchen or bath project.",
    url: "https://www.heritagedesignctr.com/process",
    images: [ogImage("process.jpg", "Heritage Design Center kitchen and bath design process")],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Process · Heritage Design Center",
    description:
      "See the 4-step process from free consultation to coordinated material delivery.",
    images: ["/og/process.jpg"],
  },
};

export default function ProcessLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd graph={[breadcrumbJsonLd("Our Process", "/process")]} />
      {children}
    </>
  );
}
