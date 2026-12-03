import type { Metadata } from "next";
import { absoluteUrl, site } from "./site";

type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  index?: boolean;
  follow?: boolean;
};

export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  index = false,
  follow = false,
}: PageSeoInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle
    ? title
    : `${title} | ${site.name} Mabel, MN`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "en-US": url,
        "x-default": url,
      },
    },
    robots: {
      index,
      follow,
      googleBot: {
        index,
        follow,
        noimageindex: true,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.name,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
