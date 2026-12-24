import Link from "next/link";
import SeoHead from "@/components/common/SeoHead";

export default function Custom404() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Avien AI"
        description="The page you requested could not be found on avienai.com."
        path="/404"
        noindex={true}
      />
      <main className="seo-landing seo-landing--software">
        <div className="seo-landing__container">
          <nav className="seo-landing__breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">404</span>
          </nav>

          <header className="seo-landing__hero">
            <div className="seo-landing__hero-copy">
              <p className="seo-landing__eyebrow">ERROR 404</p>
              <h1>Page not found</h1>
              <p className="seo-landing__lead">
                The link may be outdated or the page may have moved. You can return home, explore
                our services, or reach our team directly.
              </p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "24px" }}>
                <Link className="seo-landing__button" href="/">
                  Back to Home <span aria-hidden="true">↗</span>
                </Link>
                <Link className="seo-landing__button" href="/contact">
                  Contact Us <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </header>
        </div>
      </main>
    </>
  );
}
