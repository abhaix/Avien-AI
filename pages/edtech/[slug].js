import Link from "next/link";
import SeoHead from "@/components/common/SeoHead";
import EdTechInquiryForm from "@/components/edtech/EdTechInquiryForm";
import { EDTECH_META, EDTECH_TRACKS } from "@/lib/edtech-data";
import styles from "@/styles/EdTech.module.scss";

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

      <main className={styles.page}>
        <div className={styles.container}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/edtech">EdTech</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{track.title}</span>
          </nav>

          {/* Header */}
          <header className={styles.hero}>
            <p className={styles.eyebrow}>
              {track.code} · {track.duration.toUpperCase()} · {track.format.toUpperCase()}
            </p>
            <h1>{track.title}</h1>
            <p className={styles.lead}>{track.overview}</p>
          </header>

          {/* 2-Column Track Body + Sticky Summary Panel */}
          <div className={styles.trackLayout}>
            <div className={styles.trackBody}>
              {/* Who it's for & Prerequisites */}
              <section className={styles.section} aria-labelledby="track-fit-title">
                <p className={styles.eyebrow}>FIT &amp; PREREQUISITES</p>
                <h2 id="track-fit-title">Who it&apos;s for</h2>
                <p>{track.whoItIsFor}</p>
                <ul className={styles.lineList}>
                  <li>
                    <strong>Prerequisites</strong>
                    {track.prerequisite}
                  </li>
                  <li>
                    <strong>Tools covered</strong>
                    {track.tools.join(", ")}
                  </li>
                </ul>
              </section>

              {/* Skills & Pipeline Diagram */}
              <section className={styles.section} aria-labelledby="track-skills-title">
                <p className={styles.eyebrow}>SKILLS &amp; ARCHITECTURE</p>
                <h2 id="track-skills-title">Skills you will gain</h2>
                <ul className={styles.lineList}>
                  {track.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>

                {track.diagram && (
                  <div
                    className={styles.pipelineDiagram}
                    role="region"
                    aria-label={track.diagram.title}
                  >
                    {track.diagram.steps.map((step) => (
                      <div className={styles.pipelineStep} key={step.label}>
                        <span>{step.label}</span>
                        <strong>{step.name}</strong>
                        <p>{step.detail}</p>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Week-by-Week Timeline */}
              <section className={styles.section} aria-labelledby="track-syllabus-title">
                <p className={styles.eyebrow}>SYLLABUS TIMELINE</p>
                <h2 id="track-syllabus-title">{track.duration} week-by-week breakdown</h2>
                <ol className={styles.timeline}>
                  {track.syllabus.map((row) => (
                    <li className={styles.timelineItem} key={row.period}>
                      <span className={styles.timelinePeriod}>{row.period}</span>
                      <p className={styles.timelineTopic}>{row.topic}</p>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Projects: Input -> Built -> Output */}
              <section className={styles.section} aria-labelledby="track-projects-title">
                <p className={styles.eyebrow}>WORKING PROJECTS</p>
                <h2 id="track-projects-title">What goes in, what you build, what comes out</h2>
                <div className={styles.projectSpecs}>
                  {track.projectDetails.map((proj) => (
                    <article className={styles.projectSpecCard} key={proj.title}>
                      <h3>{proj.title}</h3>
                      <p>{proj.description}</p>
                      <div className={styles.ioGrid}>
                        <div>
                          <span>Input</span>
                          <p>{proj.input}</p>
                        </div>
                        <div>
                          <span>Built</span>
                          <p>{proj.built}</p>
                        </div>
                        <div>
                          <span>Output</span>
                          <p>{proj.output}</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* Other Tracks */}
              <section
                className={`${styles.section} ${styles.sectionNoBorder}`}
                aria-labelledby="track-other-title"
              >
                <p className={styles.eyebrow}>OTHER TRACKS</p>
                <h2 id="track-other-title">Continue exploring the catalogue</h2>
                <ul className={styles.lineList}>
                  {otherTracks.map((other) => (
                    <li key={other.id}>
                      <strong>
                        <Link href={other.href} className={styles.textLink}>
                          {other.title} ({other.duration}) →
                        </Link>
                      </strong>
                      {other.overview}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Sticky Summary Panel */}
            <aside className={styles.summaryPanel} aria-label="Track summary">
              <h2>Track summary</h2>
              <dl className={styles.summaryList}>
                <div>
                  <dt>Duration</dt>
                  <dd>{track.duration}</dd>
                </div>
                <div>
                  <dt>Format</dt>
                  <dd>{track.format}</dd>
                </div>
                <div>
                  <dt>Prerequisites</dt>
                  <dd>{track.prerequisite}</dd>
                </div>
                <div>
                  <dt>Fees</dt>
                  <dd>{EDTECH_META.fees}</dd>
                </div>
                <div>
                  <dt>Next batch</dt>
                  <dd>{EDTECH_META.nextBatch}</dd>
                </div>
                <div>
                  <dt>Certificate</dt>
                  <dd>{EDTECH_META.certificate}</dd>
                </div>
                <div>
                  <dt>Tools</dt>
                  <dd>{track.tools.join(", ")}</dd>
                </div>
              </dl>
              <button
                type="button"
                className={styles.primaryBtn}
                style={{ width: "100%" }}
                onClick={scrollToInquiry}
              >
                Inquire about this track →
              </button>
            </aside>
          </div>

          <div style={{ borderTop: "1px solid rgba(255, 255, 255, 0.12)", marginTop: "56px" }}>
            <EdTechInquiryForm
              defaultInterest={track.inquiryOption}
              eyebrow={`INQUIRE · ${track.code}`}
              headingLine1={`Apply for ${track.title}`}
              headingLine2="or ask a question."
              introText="Fees are shared on request and the next batch date is not announced yet. Send your details and we will follow up."
            />
          </div>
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
