import type { Metadata } from "next";
import IconSprites from "@/components/IconSprites";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollTop from "@/components/ScrollTop";
import JsonLd from "@/components/JsonLd";
import GoogleTag from "@/components/GoogleTag";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { absoluteUrl, pages, site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: pages.home.title,
    template: `%s | ${site.name} Mabel, MN`,
  },
  description: pages.home.description,
  applicationName: site.name,
  keywords: [
    "Pit Stop Mabel MN",
    "oil change Mabel",
    "tire repair Mabel Minnesota",
    "brake work Mabel",
    "UTV service Mabel",
    "lawnmower maintenance Mabel",
    "auto repair Fillmore County",
  ],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: absoluteUrl("/"),
    languages: {
      "en-US": absoluteUrl("/"),
      "x-default": absoluteUrl("/"),
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: absoluteUrl("/"),
    siteName: site.name,
    title: pages.home.title,
    description: pages.home.description,
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: "Pit Stop shop at 102 W Prairie Ave., Mabel, MN",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pages.home.title,
    description: pages.home.description,
    images: [site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  appleWebApp: {
    title: site.name,
  },
  category: "automotive",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/assets/archivo-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script
          defer
          data-site="11e7f1bdd3034b24"
          data-endpoint="https://ywwxvriolxwuqcwjaluh.supabase.co/functions/v1/track-event"
          src="https://midwestfamilyportal.com/track.js"
        />
      </head>
      <body>
        <GoogleTag />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <IconSprites />
        <Header />
        {children}
        <Footer />
        <ScrollTop />
      </body>
    </html>
  );
}
