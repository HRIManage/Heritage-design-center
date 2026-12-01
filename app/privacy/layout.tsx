import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Heritage Design Center collects, uses, and protects the information you share with us through our website, consultation booking, and contact forms.",
  alternates: { canonical: "https://heritagedesignctr.com/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
