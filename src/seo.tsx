// Single source of truth for site-wide SEO details and structured data.
// Edit business details here and every page picks them up.

export const SITE_URL = "https://www.heritagedesignctr.com";
export const SITE_NAME = "Heritage Design Center";
// Other names Google may show if it can't use the main name.
export const SITE_ALTERNATE_NAMES = [
  "Heritage Design Center Kitchen & Bath Showroom",
  "Heritage Design Ctr",
];
export const LOGO_URL = `${SITE_URL}/assets/logo.png`;

// Official social profiles (shown in the footer and given to Google as "sameAs").
export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/profile.php?id=61596543436948",
  instagram: "https://www.instagram.com/heritagedesignctr/",
};

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

// Shared Open Graph fields. Next.js replaces (does not merge) a parent's
// openGraph object when a page defines its own, so every page spreads this in.
export const baseOpenGraph = {
  type: "website" as const,
  locale: "en_US",
  siteName: SITE_NAME,
};

export function ogImage(file: string, alt: string) {
  return { url: `/og/${file}`, width: 1200, height: 630, alt, type: "image/jpeg" };
}

/** The business itself — a LocalBusiness subtype that also acts as the Organization. */
export const localBusinessJsonLd = {
  "@type": "HomeAndConstructionBusiness",
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: SITE_ALTERNATE_NAMES,
  description:
    "Kitchen and bath design showroom offering cabinetry, countertops, tile, and fixtures in Lacey, Washington — serving all of Western Washington including Seattle, Tacoma, Olympia, and the Puget Sound region.",
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: LOGO_URL, width: 400, height: 139 },
  image: `${SITE_URL}/og/home.jpg`,
  telephone: "+13605573441",
  email: "showroom@heritagedesignctr.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "8695 Martin Way E #101",
    addressLocality: "Lacey",
    addressRegion: "WA",
    postalCode: "98516",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 47.0558, longitude: -122.7987 },
  areaServed: [
    { "@type": "State", name: "Washington" },
    ...[
      "Lacey", "Olympia", "Tumwater", "Tacoma", "Seattle", "Bellevue",
      "Puyallup", "Gig Harbor", "Centralia", "Chehalis",
    ].map((name) => ({
      "@type": "City",
      name,
      containedInPlace: { "@type": "State", name: "Washington" },
    })),
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:30",
    },
  ],
  hasMap: "https://maps.google.com/?q=8695+Martin+Way+E+STE+101,+Lacey,+WA+98516",
  sameAs: [SOCIAL_LINKS.facebook, SOCIAL_LINKS.instagram],
};

/** WebSite entity — homepage only. This is what Google uses for the site name. */
export const websiteJsonLd = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  alternateName: SITE_ALTERNATE_NAMES,
  url: `${SITE_URL}/`,
  inLanguage: "en-US",
  description:
    "Kitchen and bath design showroom in Lacey, WA serving Western Washington with cabinetry, countertops, tile, and fixtures.",
  publisher: { "@id": ORG_ID },
};

export function breadcrumbJsonLd(name: string, path: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}

/** Renders one JSON-LD script with an @graph of the given nodes. */
export function JsonLd({ graph }: { graph: object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
