export const SITEMAP_XML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.mablepitstop.com/</loc>
    <lastmod>2026-12-07</lastmod>
  </url>
  <url>
    <loc>https://www.mablepitstop.com/site-map</loc>
    <lastmod>2026-12-07</lastmod>
  </url>
  <url>
    <loc>https://www.mablepitstop.com/privacy-policy</loc>
    <lastmod>2026-12-07</lastmod>
  </url>
  <url>
    <loc>https://www.mablepitstop.com/ai-policy</loc>
    <lastmod>2026-12-07</lastmod>
  </url>
  <url>
    <loc>https://www.mablepitstop.com/ai-readiness-service-index</loc>
    <lastmod>2026-12-07</lastmod>
  </url>
</urlset>
`;

export function sitemapResponse(): Response {
  return new Response(SITEMAP_XML, {
    status: 200,
    headers: {
      "Content-Type": "text/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
