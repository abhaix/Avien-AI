import Link from "next/link";
import SeoHead from "@/components/common/SeoHead";

const description =
  "How Avien AI collects, uses, and stores information submitted through avienai.com.";

export default function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Avien AI"
        description={description}
        path="/privacy"
      />
      <main className="seo-landing seo-landing--software">
        <div className="seo-landing__container">
          <nav className="seo-landing__breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Privacy Policy</span>
          </nav>

          <header className="seo-landing__hero">
            <div className="seo-landing__hero-copy">
              <p className="seo-landing__eyebrow">LEGAL &amp; DATA PRACTICES (DRAFT)</p>
              <h1>Privacy Policy</h1>
              <p className="seo-landing__lead">
                This policy explains what information Avien AI (Vadodara, India) collects when you
                visit avienai.com or submit an inquiry or consultation request, and how that
                information is handled.
              </p>
              <p className="seo-landing__microcopy">Last updated: December 2026</p>
            </div>
          </header>

          <section className="seo-landing__section">
            <h2>1. Information We Collect</h2>
            <p>We only collect personal details that you voluntarily submit through our forms:</p>
            <div className="seo-landing__grid">
              <article>
                <h3>Project, Service &amp; EdTech Inquiries</h3>
                <p>
                  When you submit a form on the Contact, Services, or EdTech pages, we collect your
                  name, email address, optional phone/WhatsApp number, optional college or
                  organization name, track or service interest, and inquiry details (and optional
                  budget/timeframe where provided).
                </p>
              </article>
              <article>
                <h3>Consultation Bookings</h3>
                <p>
                  When you book a consultation slot on the Agency page, we collect your name, email
                  address, phone/WhatsApp number, optional project note, and your selected date,
                  time slot, and time zone.
                </p>
              </article>
              <article>
                <h3>Analytics Data</h3>
                <p>
                  We use Google Analytics 4 (<code>G-2NECK0FWZ6</code>) to measure aggregate page
                  views and site usage. Google Analytics may set cookies or collect technical
                  browser/device metadata according to Google&apos;s privacy terms.
                </p>
              </article>
            </div>
          </section>

          <section className="seo-landing__section">
            <h2>2. How We Use &amp; Store Your Information</h2>
            <p>
              Submitted details are used solely to respond to your inquiry, schedule and confirm
              consultations, coordinate live training or workshop requests, and communicate with
              you about requested software, EdTech, or research support services.
            </p>
            <p>
              Form submissions are stored in Google Cloud Firestore (Firebase) and, for project
              and EdTech inquiries, may also be dispatched via email (Nodemailer / Gmail) to{" "}
              <a href="mailto:aavienai@gmail.com">aavienai@gmail.com</a> and{" "}
              <a href="mailto:patelabhay6980@gmail.com">patelabhay6980@gmail.com</a>. We do not
              sell or rent your contact details to third parties.
            </p>
          </section>

          <section className="seo-landing__section">
            <h2>3. Data Retention &amp; Your Rights</h2>
            <p>
              You may request access to, correction of, or deletion of your submitted inquiry or
              booking records at any time by contacting us at{" "}
              <a href="mailto:aavienai@gmail.com">aavienai@gmail.com</a> or{" "}
              <a href="mailto:patelabhay6980@gmail.com">patelabhay6980@gmail.com</a>.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
