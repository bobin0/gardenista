import { site } from "./site";

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LandscapingBusiness",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  image: `${site.url}/og.jpg`,
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: "SK",
  },
  areaServed: site.areaServed.map((name) => ({ "@type": "City", name })),
  sameAs: [site.facebook],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "100",
  },
  makesOffer: [
    "Návrh záhrad",
    "Realizácia záhrad",
    "Údržba záhrad",
    "Kosenie",
    "Výsadba stromov a kríkov",
    "Zavlažovacie systémy",
    "Terénne úpravy",
  ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
};
