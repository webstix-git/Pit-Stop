import type { MetadataRoute } from "next";
import { absoluteUrl, pages } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: absoluteUrl(pages.home.path),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl(pages.privacyPolicy.path),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: absoluteUrl(pages.aiPolicy.path),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: absoluteUrl(pages.aiReadiness.path),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
