import { useState } from "react";
import Link from "next/link";
import SeoHead from "@/components/common/SeoHead";
import EdTechInquiryForm from "@/components/edtech/EdTechInquiryForm";
import { EDTECH_INQUIRY_OPTIONS, EDTECH_META, EDTECH_TRACKS } from "@/lib/edtech-data";
import styles from "@/styles/EdTech.module.scss";

const description =
  "Custom live online workshops for colleges and companies on Machine Learning, Deep Learning, Building and Fine-Tuning LLMs, and RAG & Agentic AI.";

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

export default function EdTechTrainingPage() {
  const [selectedInterest, setSelectedInterest] = useState(EDTECH_INQUIRY_OPTIONS[3]);

  const chooseWorkshopType = (option) => {
    setSelectedInterest(option);
    scrollToInquiry();
  };

  return (
    <>
      <SeoHead
        title="College & Company AI Workshops | Avien AI EdTech"
        description={description}
        path="/edtech/training"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Avien AI College & Company Training",
            description,
            provider: {
              "@type": "Organization",
              "@id": "https://avienai.com/#organization",
              name: "Avien AI",
              url: "https://avienai.com/",
            },
            url: "https://avienai.com/edtech/training",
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
                name: "College & Company Training",
                item: "https://avienai.com/edtech/training",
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
            <span aria-current="page">College &amp; Company Training</span>
          </nav>

          {/* Header */}
          <header className={styles.hero}>
            <p className={styles.eyebrow}>CUSTOM WORKSHOPS · LIVE ONLINE</p>
            <h1>College &amp; company AI training.</h1>
            <p className={styles.lead}>
              Custom live online workshops for academic departments and engineering teams on Machine
              Learning, Deep Learning, Building and Fine-Tuning LLMs, and RAG &amp; Agentic AI.
            </p>
            <div className={styles.heroActions}>
              <button type="button" className={styles.primaryBtn} onClick={scrollToInquiry}>
                Request a custom workshop →
              </button>
              <Link href="/edtech" className={styles.textLink}>
                Back to EdTech overview →
              </Link>
            </div>
            <p className={styles.metaLine}>
              Format: {EDTECH_META.format} · Fees: {EDTECH_META.fees} · Certificate:{" "}
              {EDTECH_META.certificate}
            </p>
          </header>

          {/* College vs Company split */}
          <section className={styles.section} aria-labelledby="training-who-title">
            <p className={styles.eyebrow}>WHO WE TRAIN</p>
            <h2 id="training-who-title">Tailored for colleges and engineering teams</h2>
            <div className={styles.splitGrid}>
              <div>
                <ul className={styles.lineList}>
                  <li>
                    <strong>College training &amp; workshops</strong>
                    Live online workshops for university departments and student cohorts covering
                    Python for data, machine learning, deep learning, LLMs, or RAG.
                  </li>
                </ul>
                <div style={{ marginTop: "16px" }}>
                  <button
                    type="button"
                    className={styles.textLink}
                    onClick={() => chooseWorkshopType(EDTECH_INQUIRY_OPTIONS[3])}
                  >
                    Request a college workshop →
                  </button>
                </div>
              </div>

              <div>
                <ul className={styles.lineList}>
                  <li>
                    <strong>Company training</strong>
                    Practical live training for software and data teams adopting fine-tuned LLMs,
                    retrieval-augmented generation, evaluation, and tool-calling agents.
                  </li>
                </ul>
                <div style={{ marginTop: "16px" }}>
                  <button
                    type="button"
                    className={styles.textLink}
                    onClick={() => chooseWorkshopType(EDTECH_INQUIRY_OPTIONS[4])}
                  >
                    Request company training →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Step-by-step request process */}
          <section className={styles.section} aria-labelledby="training-request-title">
            <p className={styles.eyebrow}>HOW TO REQUEST A WORKSHOP</p>
            <h2 id="training-request-title">Step-by-step workshop planning</h2>
            <ol className={styles.stepList}>
              <li>
                <span>STEP 01</span>
                <strong>Share your requirements</strong>
                <p>
                  Submit the form below with your college or company name, participant background
                  (e.g. Python familiarity), and preferred topics.
                </p>
              </li>
              <li>
                <span>STEP 02</span>
                <strong>Scope topics &amp; schedule</strong>
                <p>
                  We map the workshop to the relevant modules from our ML/DL, LLM, or RAG &amp;
                  Agentic AI curricula and align on session dates and fees.
                </p>
              </li>
              <li>
                <span>STEP 03</span>
                <strong>Run live online sessions</strong>
                <p>
                  Sessions follow our builder format: concepts, guided coding in Python, and
                  hands-on project implementation.
                </p>
              </li>
            </ol>
          </section>

          {/* Workshop Topics Index */}
          <section className={styles.section} aria-labelledby="training-topics-title">
            <p className={styles.eyebrow}>WORKSHOP TOPICS</p>
            <h2 id="training-topics-title">Built around our three core curricula</h2>
            <ol className={styles.trackList}>
              {EDTECH_TRACKS.map((track, idx) => (
                <li className={styles.trackRow} key={track.id}>
                  <div className={styles.trackNum}>0{idx + 1}</div>
                  <div className={styles.trackMain}>
                    <h3>
                      <Link href={track.href}>{track.title}</Link>
                    </h3>
                    <p>{track.overview}</p>
                  </div>
                  <div className={styles.trackSpecs}>
                    <div>
                      <span>Tools</span>
                      {track.tools.join(", ")}
                    </div>
                    <div>
                      <span>Projects</span>
                      {track.projects.join(", ")}
                    </div>
                  </div>
                  <div className={styles.trackAction}>
                    <Link href={track.href} className={styles.textLink}>
                      View syllabus →
                    </Link>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <EdTechInquiryForm
            defaultInterest={selectedInterest}
            eyebrow="WORKSHOP INQUIRY"
            headingLine1="Request a workshop"
            headingLine2="for your college or team."
            introText="Include your organization name, participant background, and preferred topics. Fees are shared on request."
          />
        </div>
      </main>
    </>
  );
}
