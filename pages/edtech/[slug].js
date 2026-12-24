import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi";
import SeoHead from "@/components/common/SeoHead";
import EdTechInquiryForm from "@/components/edtech/EdTechInquiryForm";
import { EDTECH_META, EDTECH_TRACKS } from "@/lib/edtech-data";

function scrollToInquiry() {
  if (typeof window === "undefined") return;
  const el = document.querySelector("#edtech-inquiry");
  if (!el) return;
  if (window.__lenis && typeof window.__lenis.scrollTo === "function") {
    window.__lenis.scrollTo(el, { offset: -90 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function EdTechTrackPage({ track }) {
  const otherTracks = EDTECH_TRACKS.filter((t) => t.slug !== track.slug);

  return (
    <>
      <SeoHead
        title={track.metaTitle}
        description={track.metaDescription}
        path={track.href}
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Course",
            name: track.title,
            description: track.overview,
            provider: {
              "@type": "Organization",
              "@id": "https://avienai.com/#organization",
              name: "Avien AI",
              url: "https://avienai.com/",
            },
            url: `https://avienai.com${track.href}`,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://avienai.com/" },
              { "@type": "ListItem", position: 2, name: "EdTech", item: "https://avienai.com/edtech" },
              {
                "@type": "ListItem",
                position: 3,
                name: track.title,
                item: `https://avienai.com${track.href}`,
              },
            ],
          },
        ]}
      />

      <main className="seo-landing seo-landing--edtech">
        <div className="seo-landing__container">
          <nav className="seo-landing__breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/edtech">EdTech</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{track.title}</span>
          </nav>

          {/* Overview Hero */}
          <header className="seo-landing__hero">
            <div className="seo-landing__hero-copy">
              <p className="seo-landing__eyebrow">
                {track.code} · {track.duration.toUpperCase()} · {track.format.toUpperCase()}
              </p>
              <h1>{track.title}</h1>
              <p className="seo-landing__lead">{track.overview}</p>
              <button type="button" className="seo-landing__button" onClick={scrollToInquiry}>
                Inquire about this track <span aria-hidden="true">↗</span>
              </button>
              <p className="seo-landing__microcopy">
                Format: {track.format} · Duration: {track.duration} · Fees: {EDTECH_META.fees} ·
                Next batch: {EDTECH_META.nextBatch}
              </p>
            </div>

            <div className="seo-landing__visual" aria-hidden="true">
              <div className="seo-landing__visual-top">
                <span>{track.code} / SUMMARY</span>
                <span className="seo-landing__live">
                  <i /> {track.duration.toUpperCase()}
                </span>
              </div>
              <div className="edtech-visual-tracks">
                <div className="edtech-visual-track">
                  <div className="edtech-visual-track__head">
                    <span>PREREQUISITES</span>
                    <span>{track.format}</span>
                  </div>
                  <strong>{track.prerequisite}</strong>
                </div>
                <div className="edtech-visual-track">
                  <div className="edtech-visual-track__head">
                    <span>TOOLS</span>
                    <span>{track.tools.length} CORE</span>
                  </div>
                  <strong>{track.tools.join(" · ")}</strong>
                </div>
                <div className="edtech-visual-track">
                  <div className="edtech-visual-track__head">
                    <span>PROJECTS</span>
                    <span>{track.projects.length} DELIVERABLES</span>
                  </div>
                  <strong>{track.projects.join(" · ")}</strong>
                </div>
              </div>
              <div className="seo-landing__visual-caption">
                <span>LIVE ONLINE</span>
                <span>FEES: ON REQUEST</span>
                <span>CERTIFICATE: NONE</span>
              </div>
            </div>
          </header>

          {/* Who it's for & Prerequisites */}
          <section className="seo-landing__section" aria-labelledby="track-fit-title">
            <p className="seo-landing__section-kicker">FIT &amp; PREREQUISITES</p>
            <h2 id="track-fit-title">Who this track is for &amp; what you need</h2>
            <div className="inquiry-guide__grid">
              <article>
                <h3>Who it&apos;s for</h3>
                <p>{track.whoItIsFor}</p>
              </article>
              <article>
                <h3>Prerequisites</h3>
                <p>{track.prerequisite}</p>
              </article>
            </div>
          </section>

          {/* Skills & Tools */}
          <section className="seo-landing__section" aria-labelledby="track-skills-title">
            <p className="seo-landing__section-kicker">SKILLS &amp; TOOLS</p>
            <h2 id="track-skills-title">Skills you will gain</h2>
            <ul className="edtech-skills-list">
              {track.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            <div className="edtech-tools-strip">
              <span className="edtech-track-card__label">Tools covered</span>
              <div className="edtech-pill-list">
                {track.tools.map((tool) => (
                  <span className="edtech-pill" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Week-by-week Syllabus */}
          <section className="seo-landing__section" aria-labelledby="track-syllabus-title">
            <p className="seo-landing__section-kicker">WEEK-BY-WEEK SYLLABUS</p>
            <h2 id="track-syllabus-title">
              {track.duration} live curriculum breakdown
            </h2>
            <ul className="edtech-syllabus-list edtech-syllabus-list--standalone">
              {track.syllabus.map((row) => (
                <li key={row.period}>
                  <span className="edtech-syllabus-list__period">{row.period}</span>
                  <span className="edtech-syllabus-list__topic">{row.topic}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Projects */}
          <section className="seo-landing__section" aria-labelledby="track-projects-title">
            <p className="seo-landing__section-kicker">WORKING PROJECTS</p>
            <h2 id="track-projects-title">Projects you will build</h2>
            <div className="inquiry-guide__grid">
              {track.projectDetails.map((proj) => (
                <article key={proj.title}>
                  <h3>{proj.title}</h3>
                  <p>{proj.description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Other tracks */}
          <section className="seo-landing__section" aria-labelledby="track-other-title">
            <p className="seo-landing__section-kicker">OTHER TRACKS</p>
            <h2 id="track-other-title">Explore the rest of the EdTech curriculum</h2>
            <div className="inquiry-guide__grid">
              {otherTracks.map((other) => (
                <article key={other.id}>
                  <h3>
                    {other.title} ({other.duration})
                  </h3>
                  <p>{other.overview}</p>
                  <Link href={other.href} className="edtech-inline-btn">
                    View {other.code.toLowerCase()} <HiOutlineArrowRight aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </section>

          <EdTechInquiryForm
            defaultInterest={track.inquiryOption}
            eyebrow={`INQUIRE · ${track.code}`}
            headingLine1={`Apply for ${track.title}`}
            headingLine2="or ask a question."
            introText="Fees are shared on request and the next batch date is not announced yet. Send your details and we will follow up."
          />
        </div>
      </main>
    </>
  );
}

export async function getStaticPaths() {
  return {
    paths: EDTECH_TRACKS.map((track) => ({ params: { slug: track.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const track = EDTECH_TRACKS.find((t) => t.slug === params.slug);
  if (!track) {
    return { notFound: true };
  }
  return { props: { track } };
}
