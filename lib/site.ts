export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://www.pitstopllc.com";

export const site = {
  name: "Pit Stop",
  legalName: "Pit Stop LLC",
  url: SITE_URL,
  description:
    "Family-owned shop in Mabel, MN for oil changes, tire repairs, brake work, and maintenance on cars, pickups, SUVs, side-by-sides, 4-wheelers, and lawnmowers.",
  phone: "507-493-5222",
  phoneE164: "+15074935222",
  email: "pitstopllc26@gmail.com",
  address: {
    street: "102 W Prairie Ave.",
    city: "Mabel",
    region: "MN",
    postalCode: "55954",
    country: "US",
  },
  geo: {
    latitude: 43.5223361,
    longitude: -91.7702188,
  },
  hours: "Mo-Fr 08:00-16:00",
  priceRange: "$$",
  foundingDate: "2026",
  sameAs: [
    "https://www.facebook.com/profile.php?id=61589255056547",
    "https://www.google.com/maps/place/Pit+Stop/@43.5223361,-91.7702188,17z",
  ],
  ogImage: "/assets/hero.jpg",
  logo: "/assets/logo.png",
} as const;

export const pages = {
  home: {
    path: "/",
    title: "Pit Stop | Oil Changes, Tires & Brakes in Mabel, MN",
    description:
      "Family shop in Mabel, MN for oil changes, tire repairs, brake work, and maintenance on cars, pickups, SUVs, UTVs, 4-wheelers, and lawnmowers. Call 507-493-5222.",
  },
  privacyPolicy: {
    path: "/privacy-policy",
    title: "Privacy Policy",
    description:
      "How Pit Stop LLC in Mabel, MN collects, uses, and protects your information when you visit our website, contact us, or request automotive service.",
  },
  aiPolicy: {
    path: "/ai-policy",
    title: "AI Policy",
    description:
      "How Pit Stop in Mabel, MN uses AI responsibly. People review every recommendation, price, and service decision before it reaches you.",
  },
  aiReadiness: {
    path: "/ai-readiness-service-index",
    title: "AI Readiness Service Index",
    description:
      "Plain facts about Pit Stop LLC in Mabel, MN—services, hours, location, payment options, and how to contact the shop.",
  },
  thankYou: {
    path: "/thank-you",
    title: "Thank You",
    description:
      "Thanks for contacting Pit Stop in Mabel, MN. We received your message and will get back to you as soon as we can.",
  },
  notFound: {
    title: "Page Not Found",
    description:
      "The page you requested is unavailable or may have moved. Browse Pit Stop pages and services in Mabel, MN to continue.",
  },
  siteMap: {
    path: "/site-map",
    title: "Site Map",
    description:
      "Browse all Pit Stop pages and services in Mabel, MN—home, services, about, FAQ, contact, and more.",
  },
} as const;

export function absoluteUrl(path = "/") {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
