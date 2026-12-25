import Link from "next/link";
import SeoHead from "@/components/common/SeoHead";
import EdTechInquiryForm from "@/components/edtech/EdTechInquiryForm";
import {
  EDTECH_AUDIENCE,
  EDTECH_FAQS,
  EDTECH_LEARNING_STEPS,
  EDTECH_META,
  EDTECH_TRACKS,
} from "@/lib/edtech-data";
import styles from "@/styles/EdTech.module.scss";

const description =
  "Avien AI EdTech offers live online training in machine learning, deep learning, LLMs, RAG and agentic AI, focused on building working projects.";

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

export default function EdTechOverviewPage() {
  return (
    <>
      <SeoHead
        title="AI, ML, LLM & Agentic AI Live Online Training | Avien AI EdTech"
        description={description}
        path="/edtech"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Avien AI EdTech Overview",
            description,
            url: "https://avienai.com/edtech",
            publisher: {
              "@type": "Organization",
              "@id": "https://avienai.com/#organization",
              name: "Avien AI",
              url: "https://avienai.com/",
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://avienai.com/" },
              { "@type": "ListItem", position: 2, name: "EdTech", item: "https://avienai.com/edtech" },
            ],
          },
        ]}
      />

      <main className={styles.page}>
        <div className={styles.container}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">EdTech</span>
          </nav>

          {/* Hero */}
          <header className={styles.hero}>
            <p className={styles.eyebrow}>AVIEN AI EDTECH · COURSE CATALOGUE</p>
            <h1>Live AI &amp; ML training built around working projects.</h1>
            <p className={styles.lead}>{EDTECH_META.tagline}</p>
            <div className={styles.heroActions}>
              <button type="button" className={styles.primaryBtn} onClick={scrollToInquiry}>
                Apply or ask a question →
              </button>
              <Link href="/edtech/training" className={styles.textLink}>
                College &amp; company workshops →
              </Link>
            </div>
            <p className={styles.metaLine}>
              Format: {EDTECH_META.format} · Next batch: {EDTECH_META.nextBatch} · Fees:{" "}
              {EDTECH_META.fees} · Certificate: {EDTECH_META.certificate}
            </p>
          </header>

          {/* Who it's for & How learning works */}
          <section className={styles.section} aria-labelledby="edtech-who-title">
            <div className={styles.splitGrid}>
              <div>
                <p className={styles.eyebrow}>WHO IT&apos;S FOR</p>
                <h2 id="edtech-who-title">Built for learners and teams</h2>
                <ul className={styles.lineList}>
                  {EDTECH_AUDIENCE.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}</strong>
                      {item.detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className={styles.eyebrow}>HOW LEARNING WORKS</p>
                <h2>Concepts, coding, then a project</h2>
                <ol className={styles.lineList}>
                  {EDTECH_LEARNING_STEPS.map((step, idx) => (
                    <li key={step.title}>
                      <strong>
                        0{idx + 1}. {step.title}
                      </strong>
                      {step.detail}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* Learning Path Diagram */}
          <section className={styles.section} aria-labelledby="edtech-path-title">
            <p className={styles.eyebrow}>LEARNING PATH</p>
            <h2 id="edtech-path-title">How the three tracks fit together</h2>
            <p>
              Start with Machine Learning and Deep Learning, then move to Building and Fine-Tuning
              LLMs. RAG and Agentic AI is a separate entry point if you already know Python basics.
            </p>

            <div className={styles.pathDiagram} role="region" aria-label="Curriculum learning path">
              <div className={styles.pathGroup}>
                <span className={styles.pathLabel}>Core Sequence (ML → LLMs)</span>
                <div className={styles.pathChain}>
                  <Link href={EDTECH_TRACKS[0].href} className={styles.pathNode}>
                    <span>01 · 8 WEEKS</span>
                    <strong>{EDTECH_TRACKS[0].title}</strong>
                    <small>Python for data, ML, PyTorch, CNNs</small>
                  </Link>
                  <div className={styles.pathArrow} aria-hidden="true">
                    →
                  </div>
                  <Link href={EDTECH_TRACKS[1].href} className={styles.pathNode}>
                    <span>02 · 8 WEEKS</span>
                    <strong>{EDTECH_TRACKS[1].title}</strong>
                    <small>Requires Python &amp; deep learning basics</small>
                  </Link>
                </div>
              </div>

              <div className={styles.pathGroup}>
                <span className={styles.pathLabel}>Separate Entry (Python basics)</span>
                <Link href={EDTECH_TRACKS[2].href} className={styles.pathNode}>
                  <span>03 · 6 WEEKS</span>
                  <strong>{EDTECH_TRACKS[2].title}</strong>
                  <small>Prompting, retrieval, reranking, LangChain &amp; LangGraph agents</small>
                </Link>
              </div>
            </div>
          </section>

          {/* Numbered List of Tracks */}
          <section className={styles.section} aria-labelledby="edtech-tracks-title">
            <p className={styles.eyebrow}>COURSE INDEX</p>
            <h2 id="edtech-tracks-title">Three live online tracks</h2>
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
                      <span>Duration</span>
                      {track.duration} ({track.format})
                    </div>
                    <div>
                      <span>Level</span>
                      {track.level}
                    </div>
                    <div>
                      <span>Tools</span>
                      {track.tools.join(", ")}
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

          {/* College & Company Training */}
          <section className={styles.section} aria-labelledby="edtech-training-callout">
            <p className={styles.eyebrow}>INSTITUTIONAL &amp; TEAM TRAINING</p>
            <h2 id="edtech-training-callout">Custom workshops for colleges and companies</h2>
            <p>
              We run custom live online workshops for academic departments and engineering teams on
              Machine Learning &amp; Deep Learning, Building &amp; Fine-Tuning LLMs, and RAG &amp;
              Agentic AI.
            </p>
            <div className={styles.heroActions}>
              <Link href="/edtech/training" className={styles.textLink}>
                See how to request a workshop →
              </Link>
            </div>
          </section>

          {/* FAQ */}
          <section className={styles.section} aria-labelledby="edtech-faq-title">
            <p className={styles.eyebrow}>FREQUENTLY ASKED QUESTIONS</p>
            <h2 id="edtech-faq-title">Prerequisites, format, fees &amp; applying</h2>
            <div className={styles.faqList}>
              {EDTECH_FAQS.map((faq) => (
                <div className={styles.faqItem} key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <EdTechInquiryForm />
        </div>
      </main>
    </>
  );
}
