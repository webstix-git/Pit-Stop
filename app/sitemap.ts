import type { MetadataRoute } from "next";

// Site is intentionally not indexed — return an empty sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  return [];
}
