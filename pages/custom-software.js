import Link from "next/link";
import SeoHead from "@/components/common/SeoHead";

const description =
  "Avien AI designs custom CRM, ERP, and business software around your team's workflows, data, and integration needs.";

export default function CustomSoftwarePage() {
  const inquiry =
    "mailto:aavienai@gmail.com?subject=Custom%20Business%20Software%20Inquiry&body=Company%20and%20role%3A%0ACurrent%20tools%20or%20process%3A%0AWhat%20the%20software%20should%20do%3A%0AUsers%20and%20teams%3A%0ARequired%20integrations%3A%0ATarget%20timeline%3A";

  return (
    <>
      <SeoHead
        title="Custom CRM & ERP Software Development | Avien AI"
        description={description}
        path="/custom-software"
        image="/images/service-custom-crm-erp.webp"
        imageAlt="Custom CRM and ERP business software"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Custom Business Software Development",
            serviceType: "Custom CRM, ERP, and business software development",
            description,
            provider: {
              "@type": "Organization",
              "@id": "https://avienai.com/#organization",
              name: "Avien AI",
              url: "https://avienai.com/",
            },
            url: "https://avienai.com/custom-software",
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://avienai.com/" },
              { "@type": "ListItem", position: 2, name: "Services", item: "https://avienai.com/services" },
              { "@type": "ListItem", position: 3, name: "Custom business software", item: "https://avienai.com/custom-software" },
            ],
          },
        ]}
      />
      <main className="seo-landing seo-landing--software">
        <div className="seo-landing__container">
          <nav className="seo-landing__breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/services">Services</Link><span aria-hidden="true">/</span>
            <span aria-current="page">Custom business software</span>
          </nav>
          <header className="seo-landing__hero">
            <div className="seo-landing__hero-copy">
              <p className="seo-landing__eyebrow">BUSINESS SOFTWARE ENGINEERING</p>
              <h1>Custom CRM, ERP &amp; business software</h1>
              <p className="seo-landing__lead">
                Avien AI plans and builds software around the way your company works—from customer and sales management to operations, reporting, and connections between existing systems.
              </p>
              <a className="seo-landing__button" href={inquiry}>Discuss your software project <span aria-hidden="true">↗</span></a>
              <p className="seo-landing__microcopy">A focused first conversation. Clear scope before build.</p>
            </div>
            <div className="seo-landing__visual seo-landing__visual--software" aria-hidden="true">
              <div className="seo-landing__visual-top"><span>AVIEN / SYSTEMS</span><span className="seo-landing__live"><i /> BUILT AROUND YOU</span></div>
              <div className="seo-landing__dashboard">
                <div className="seo-landing__dash-sidebar"><b>A</b><i /><i /><i /><i /></div>
                <div className="seo-landing__dash-main">
                  <div className="seo-landing__dash-heading"><span /><span /><span /></div>
                  <div className="seo-landing__dash-welcome"><small>WORKSPACE OVERVIEW</small><b>One clear view<br />of your operation.</b></div>
                  <div className="seo-landing__dash-stats"><i /><i /><i /></div>
                  <div className="seo-landing__dash-chart"><span /><span /><span /><span /><span /><span /><span /></div>
                </div>
              </div>
              <div className="seo-landing__visual-caption"><span>CRM</span><span>ERP</span><span>WORKFLOWS</span><span>INTEGRATIONS</span></div>
            </div>
          </header>

          <section className="seo-landing__section">
            <p className="seo-landing__section-kicker">WHAT WE BUILD</p>
            <h2>Software shaped around your workflows</h2>
            <p>
              Off-the-shelf tools can leave gaps when a process spans teams, depends on legacy systems, or needs a specific approval and reporting flow. A custom system can bring those steps into one maintainable product. The right scope depends on your users, data, security needs, and integrations.
            </p>
            <div className="seo-landing__grid">
              <article>
                <h3>Custom CRM software</h3>
                <p>Plan customer records, lead stages, account activity, follow-ups, and sales reporting around your team's process.</p>
              </article>
              <article>
                <h3>ERP and operations systems</h3>
                <p>Connect operational records and workflows such as inventory, purchasing, finance hand-offs, and management reporting where they fit your requirements.</p>
              </article>
              <article>
                <h3>Internal business applications</h3>
                <p>Build staff portals, approval tools, dashboards, and integrations to reduce fragmented or repetitive work.</p>
              </article>
            </div>
          </section>

          <section className="seo-landing__section">
            <p className="seo-landing__section-kicker">A PRACTICAL PROCESS</p>
            <h2>From requirements to a clear project scope</h2>
            <ol className="seo-landing__steps">
              <li><strong>Map the need.</strong> Describe the users, current workflow, pain points, and existing tools.</li>
              <li><strong>Define the first release.</strong> Prioritize essential features, data, permissions, and integrations.</li>
              <li><strong>Plan and build.</strong> Agree on the technical approach, milestones, and acceptance criteria before implementation.</li>
              <li><strong>Prepare for handover.</strong> Discuss deployment, documentation, ownership, and ongoing support in the project scope.</li>
            </ol>
            <p>Project estimates are provided after the requirements and integrations are understood.</p>
          </section>

          <section className="seo-landing__section seo-landing__section--questions">
            <h2>Questions to consider before choosing custom software</h2>
            <h3>Should we build a custom CRM or use an existing product?</h3>
            <p>Start with the workflows and integrations you need. If a configurable existing CRM covers them at a reasonable cost, customization may be enough. Custom development is worth evaluating when important workflows remain unsupported or disconnected.</p>
            <h3>Can an ERP be developed in stages?</h3>
            <p>Often, the project can be scoped into releases. The right sequence depends on process dependencies, data migration, and which teams need the system first.</p>
            <h3>What information helps you estimate the project?</h3>
            <p>Share your current tools, main workflow, user groups, required integrations, must-have features, and target timing. This helps determine whether the work is a new system, an integration, or an extension to software you already use.</p>
          </section>

          <aside className="seo-landing__cta">
            <h2>Tell us what your business software needs to do</h2>
            <p>Include the current process, the users involved, and any systems that need to connect.</p>
            <a className="seo-landing__button" href={inquiry}>Send project details</a>
          </aside>
        </div>
      </main>
    </>
  );
}
