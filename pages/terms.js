import Link from "next/link";
import SeoHead from "@/components/common/SeoHead";

const description =
  "Terms of Service for using avienai.com and engaging Avien AI for custom software or technical research support.";

export default function TermsOfServicePage() {
  return (
    <>
      <SeoHead
        title="Terms of Service | Avien AI"
        description={description}
        path="/terms"
      />
      <main className="seo-landing seo-landing--software">
        <div className="seo-landing__container">
          <nav className="seo-landing__breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Terms of Service</span>
          </nav>

          <header className="seo-landing__hero">
            <div className="seo-landing__hero-copy">
              <p className="seo-landing__eyebrow">LEGAL (DRAFT)</p>
              <h1>Terms of Service</h1>
              <p className="seo-landing__lead">
                By accessing avienai.com or submitting an inquiry or consultation request to Avien
                AI (Vadodara, India), you agree to the terms outlined below.
              </p>
              <p className="seo-landing__microcopy">Last updated: December 2026</p>
            </div>
          </header>

          <section className="seo-landing__section">
            <h2>1. Scope of Website &amp; Inquiries</h2>
            <p>
              This website provides information about Avien AI&apos;s custom software engineering
              (CRM, ERP, web applications, AI automation) and postgraduate research support
              services. Submitting an inquiry or booking a consultation slot does not create a
              binding client contract; project scope, pricing, timelines, and deliverables are
              governed by a separate written agreement.
            </p>
          </section>

          <section className="seo-landing__section">
            <h2>2. Academic Research Support</h2>
            <p>
              For Master&apos;s and PhD research support, students remain the authors of their
              work. Avien AI provides technical consultation, implementation guidance, data analysis
              support, draft review, and formatting assistance, and does not condone academic
              misconduct or misrepresentation of authorship.
            </p>
          </section>

          <section className="seo-landing__section">
            <h2>3. Acceptable Use &amp; Intellectual Property</h2>
            <p>
              You agree not to misuse this website, attempt unauthorized access to administrative
              routes or APIs, or submit automated spam. All original copy, branding, and code on
              avienai.com belong to Avien AI unless otherwise stated.
            </p>
          </section>

          <section className="seo-landing__section">
            <h2>4. Contact</h2>
            <p>
              Questions regarding these terms may be directed to{" "}
              <a href="mailto:aavienai@gmail.com">aavienai@gmail.com</a> or{" "}
              <a href="mailto:patelabhay6980@gmail.com">patelabhay6980@gmail.com</a>.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
