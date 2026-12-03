import { buildPageMetadata } from "@/lib/seo";
import { pages } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: pages.thankYou.title,
  description: pages.thankYou.description,
  path: pages.thankYou.path,
  index: false,
  follow: false,
});

export default function ThankYouPage() {
  return (
<main>
    <section className="page-hero page-hero--compact">
      <div className="container">
        <h1>Contact - Thank&nbsp;You</h1>
      </div>
    </section>
    <div className="page-breadcrumb-bar">
      <div className="container">
        <div className="breadcrumbs"><a href="/">Home</a> / <a href="/#contact">Contact Us</a> / Contact Us - Thank&nbsp;You</div>
      </div>
    </div>
    <section className="page-content">
      <div className="container">
        <div className="thank-you-panel">
          <p className="thank-you-lead">Thanks for contacting&nbsp;us!</p>
          <p>We will get in touch with you&nbsp;shortly.</p>
        </div>
      </div>
    </section>
  </main>
  );
}
