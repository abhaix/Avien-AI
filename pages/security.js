import Link from "next/link";
import SeoHead from "@/components/common/SeoHead";

const description =
  "Overview of how Avien AI handles website security, access control, and vulnerability reporting.";

export default function SecurityPage() {
  return (
    <>
      <SeoHead
        title="Security | Avien AI"
        description={description}
        path="/security"
      />
      <main className="seo-landing seo-landing--software">
        <div className="seo-landing__container">
          <nav className="seo-landing__breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Security</span>
          </nav>

          <header className="seo-landing__hero">
            <div className="seo-landing__hero-copy">
              <p className="seo-landing__eyebrow">SECURITY PRACTICES (DRAFT)</p>
              <h1>Security</h1>
              <p className="seo-landing__lead">
                An accurate summary of the technical controls currently used on avienai.com and
                how to report a security issue.
              </p>
              <p className="seo-landing__microcopy">Last updated: December 2026</p>
            </div>
          </header>

          <section className="seo-landing__section">
            <h2>1. Current Application Controls</h2>
            <div className="seo-landing__grid">
              <article>
                <h3>Transport &amp; Hosting</h3>
                <p>
                  The site is served over HTTPS in production. Public form data is transmitted to
                  Next.js API routes and stored in Google Cloud Firestore via the Firebase Admin
                  SDK on the server.
                </p>
              </article>
              <article>
                <h3>Admin Access Control</h3>
                <p>
                  Administrative booking endpoints verify Firebase ID tokens server-side (including
                  revocation checks) and enforce an explicit server-side administrator UID allowlist.
                </p>
              </article>
              <article>
                <h3>Input Validation</h3>
                <p>
                  Server-side API handlers validate required fields, character limits, and booking
                  slot availability in Firestore transactions to prevent double-booking.
                </p>
              </article>
            </div>
          </section>

          <section className="seo-landing__section">
            <h2>2. Reporting a Vulnerability</h2>
            <p>
              If you discover a security issue or bug on avienai.com, please report it responsibly
              to <a href="mailto:aavienai@gmail.com">aavienai@gmail.com</a> or{" "}
              <a href="mailto:patelabhay6980@gmail.com">patelabhay6980@gmail.com</a> with steps to
              reproduce.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
