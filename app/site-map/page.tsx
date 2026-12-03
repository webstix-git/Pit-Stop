import JsonLd from "@/components/JsonLd";
import SiteMapLists from "@/components/SiteMapLists";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { pages } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: pages.siteMap.title,
  description: pages.siteMap.description,
  path: pages.siteMap.path,
});

export default function SiteMapPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: pages.siteMap.path,
            title: `${pages.siteMap.title} | Pit Stop Mabel, MN`,
            description: pages.siteMap.description,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Site Map", path: pages.siteMap.path },
          ]),
        ]}
      />
      <main>
        <section className="page-hero page-hero--compact">
          <div className="container">
            <h1>Site&nbsp;Map</h1>
            <p>
              Browse the site pages and services below to find what you
              need.
            </p>
          </div>
        </section>
        <div className="page-breadcrumb-bar">
          <div className="container">
            <div className="breadcrumbs">
              <a href="/">Home</a> / Site&nbsp;Map
            </div>
          </div>
        </div>
        <section className="page-content">
          <div className="container">
            <div className="prose sitemap-prose">
              <SiteMapLists />
              <p>
                <a className="btn btn-red" href="/">
                  Back to&nbsp;Home
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
