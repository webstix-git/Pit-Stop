import { absoluteUrl, site } from "./site";

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.city,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
};

const serviceOffers = [
  {
    name: "Tire Repair",
    url: absoluteUrl("/#service-tires"),
    description:
      "Tire patching and repair for cars, pickups, SUVs, side-by-sides, and 4-wheelers.",
  },
  {
    name: "Oil Change",
    url: absoluteUrl("/#service-oil"),
    description:
      "Routine oil changes for vehicles, side-by-sides, 4-wheelers, and lawnmowers.",
  },
  {
    name: "Brake Work",
    url: absoluteUrl("/#service-brakes"),
    description:
      "Brake inspection and repair for cars, trucks, and UTVs.",
  },
  {
    name: "Maintenance",
    url: absoluteUrl("/#service-maintenance"),
    description:
      "Filters, fluids, belts, and everyday maintenance to keep equipment running smoothly.",
  },
] as const;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${absoluteUrl("/")}#business`,
    name: site.legalName,
    alternateName: site.name,
    url: absoluteUrl("/"),
    image: absoluteUrl(site.ogImage),
    logo: absoluteUrl(site.logo),
    description: site.description,
    telephone: site.phoneE164,
    email: site.email,
    foundingDate: site.foundingDate,
    priceRange: site.priceRange,
    address: postalAddress,
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    hasMap: site.sameAs[1],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "16:00",
      },
    ],
    areaServed: {
      "@type": "City",
      name: "Mabel",
      containedInPlace: {
        "@type": "State",
        name: "Minnesota",
      },
    },
    sameAs: [...site.sameAs],
    paymentAccepted: "Cash, Check, Credit Card, Debit Card, Venmo",
    currenciesAccepted: "USD",
    knowsAbout: [
      "Oil changes",
      "Tire repair",
      "Brake work",
      "Vehicle maintenance",
      "UTV service",
      "Lawnmower maintenance",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Pit Stop services",
      itemListElement: serviceOffers.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
          url: service.url,
          provider: { "@id": `${absoluteUrl("/")}#business` },
          areaServed: {
            "@type": "City",
            name: "Mabel",
          },
        },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absoluteUrl("/")}#website`,
    name: site.name,
    url: absoluteUrl("/"),
    description: site.description,
    publisher: { "@id": `${absoluteUrl("/")}#business` },
    inLanguage: "en-US",
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What do you work on?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Cars, pickups, SUVs, side-by-sides, 4-wheelers and lawnmowers.",
        },
      },
      {
        "@type": "Question",
        name: "What kind of work do you do?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oil changes, tire repairs, brake work, maintenance and most minor repairs. If you're unsure, we're glad to talk it through.",
        },
      },
      {
        "@type": "Question",
        name: "What if I'm not sure you can fix it?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Just ask. Call us at 507-493-5222, tell us what's going on, and we'll let you know if it's something we can handle.",
        },
      },
      {
        "@type": "Question",
        name: "How can I pay?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We take cash, check, credit, debit or Venmo.",
        },
      },
      {
        "@type": "Question",
        name: "When are you open?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Monday through Friday, 8 am to 4 pm. We're closed on weekends.",
        },
      },
      {
        "@type": "Question",
        name: "Where are you?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "102 W Prairie Ave., Mabel, MN 55954.",
        },
      },
      {
        "@type": "Question",
        name: "Anything else we should know?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "If you have a maintenance question or a repair that needs attention, reach out. If we can help, we will, and if we can't, we'll say so upfront.",
        },
      },
    ],
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageSchema({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: title,
    description,
    isPartOf: { "@id": `${absoluteUrl("/")}#website` },
    about: { "@id": `${absoluteUrl("/")}#business` },
    inLanguage: "en-US",
  };
}
