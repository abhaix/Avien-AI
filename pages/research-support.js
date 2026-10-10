import Link from "next/link";
import SeoHead from "@/components/common/SeoHead";

const description =
  "Research paper writing support for master's and PhD students: methodology, data analysis, draft review, and formatting. Students remain the authors.";

export default function ResearchSupportPage() {
  const inquiry =
    "mailto:aavienai@gmail.com?subject=Academic%20Research%20Support%20Inquiry&body=Degree%20and%20department%3A%0AResearch%20area%3A%0ACurrent%20stage%3A%0ASupport%20needed%3A%0AInstitution%20guidelines%20or%20format%3A%0ATarget%20date%3A";

  return (
    <>
      <SeoHead
        title="Master's & PhD Research Paper Writing Support | Avien AI"
        description={description}
        path="/research-support"
        image="/images/service-research-support.webp"
        imageAlt="Postgraduate academic research consultation and analysis support"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Master's and PhD Technical Research Support",
            serviceType: "Academic research consultation, technical analysis, editing, and formatting support",
            description,
            provider: {
              "@type": "Organization",
              "@id": "https://avienai.com/#organization",
              name: "Avien AI",
              url: "https://avienai.com/",
            },
            url: "https://avienai.com/research-support",
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://avienai.com/" },
              { "@type": "ListItem", position: 2, name: "Services", item: "https://avienai.com/services" },
              { "@type": "ListItem", position: 3, name: "Research support", item: "https://avienai.com/research-support" },
            ],
          },
        ]}
      />
      <main className="seo-landing seo-landing--research">
        <div className="seo-landing__container">
          <nav className="seo-landing__breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Research support</span>
          </nav>
          <header className="seo-landing__hero">
            <div className="seo-landing__hero-copy">
              <p className="seo-landing__eyebrow">RESEARCH &amp; ACADEMIA</p>
              <h1>Master’s &amp; PhD research paper writing support</h1>
              <p className="seo-landing__lead">
                Practical technical and writing support for postgraduate researchers. Get help clarifying methods, analyzing data, implementing algorithms, improving a draft, or preparing it for your institution’s required format.
              </p>
              <a className="seo-landing__button" href={inquiry}>Discuss research support <span aria-hidden="true">↗</span></a>
              <p className="seo-landing__microcopy">Ethical, student-led support at the stage you need it.</p>
            </div>
            <div className="seo-landing__visual seo-landing__visual--research" aria-hidden="true">
              <div className="seo-landing__visual-top"><span>RESEARCH / NOTE 01</span><span className="seo-landing__live"><i /> STUDENT-LED</span></div>
              <div className="seo-landing__paper-stack">
                <div className="seo-landing__paper-back" />
                <div className="seo-landing__paper">
                  <div className="seo-landing__paper-mark">A<span>V</span></div>
                  <small>RESEARCH FRAMEWORK</small>
                  <b>From a strong question<br />to a clear method.</b>
                  <i /><i /><i />
                  <div className="seo-landing__paper-chart"><span /><span /><span /><span /><span /></div>
                  <em>METHOD · ANALYSIS · REVIEW</em>
                </div>
                <div className="seo-landing__paper-note"><span>01</span> YOUR WORK. YOUR AUTHORSHIP.</div>
              </div>
              <div className="seo-landing__visual-caption"><span>METHODOLOGY</span><span>ANALYSIS</span><span>DRAFT REVIEW</span><span>FORMATTING</span></div>
            </div>
          </header>

          <section className="seo-landing__section">
            <p className="seo-landing__section-kicker">HOW WE CAN HELP</p>
            <h2>Support at the stage where you need it</h2>
            <div className="seo-landing__grid">
              <article>
                <h3>Research planning</h3>
                <p>Discuss research questions, scope, methodology, literature review structure, and ways to make your project plan clearer.</p>
              </article>
              <article>
                <h3>Technical implementation and analysis</h3>
                <p>Get guidance with algorithm implementation, reproducible experiments, data analysis, evaluation, and presenting results accurately.</p>
              </article>
              <article>
                <h3>Draft review and formatting</h3>
                <p>Improve clarity and organization in your own draft, check technical presentation, and apply relevant academic or publication formatting guidelines.</p>
              </article>
            </div>
          </section>

          <section className="seo-landing__section">
            <h2>Keep the research yours</h2>
            <p>
              The student remains the author and is responsible for the research, interpretation, citations, and final submission. Support is provided as consultation, technical guidance, editing, or formatting. Confirm that any assistance you use is allowed by your institution and disclose it when required. We do not fabricate data, references, results, or authorship.
            </p>
          </section>

          <section className="seo-landing__section seo-landing__section--questions">
            <h2>Frequently asked questions</h2>
            <h3>Can you help with a master's thesis or PhD paper?</h3>
            <p>Yes. Support can be scoped around a specific stage, such as research planning, technical implementation, analysis, draft review, or formatting.</p>
            <h3>Can you write the whole paper for me?</h3>
            <p>No. The student must remain the author and follow their institution’s academic integrity rules. We can provide feedback, consultation, editing, formatting, and technical guidance on student-led work.</p>
            <h3>What should I include in an inquiry?</h3>
            <p>Share your degree and research area, current stage, the specific support you need, applicable guidelines, and your target date. Do not send confidential participant data or unpublished sensitive material in an initial email.</p>
          </section>

          <aside className="seo-landing__cta">
            <h2>Describe the research support you need</h2>
            <p>Include your field, current stage, and the specific technical or writing challenge.</p>
            <a className="seo-landing__button" href={inquiry}>Send a research inquiry</a>
          </aside>
        </div>
      </main>
    </>
  );
}
