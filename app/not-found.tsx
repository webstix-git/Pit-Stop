import SiteMapLists from "@/components/SiteMapLists";
import { buildPageMetadata } from "@/lib/seo";
import { pages } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: pages.notFound.title,
  description: pages.notFound.description,
  path: "/",
  index: false,
  follow: false,
});

export default function NotFoundPage() {
  return (
    <main>
      <section className="page-hero page-hero--compact">
        <div className="container">
          <h1>Page Not&nbsp;Found</h1>
          <p>
            The page you requested is unavailable or may have moved. Browse
            the site pages below to&nbsp;continue.
          </p>
        </div>
      </section>
      <div className="page-breadcrumb-bar">
        <div className="container">
          <div className="breadcrumbs">
            <a href="/">Home</a> / Page Not&nbsp;Found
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
  );
}
