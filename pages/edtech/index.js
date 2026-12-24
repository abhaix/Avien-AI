import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi";
import SeoHead from "@/components/common/SeoHead";
import EdTechInquiryForm from "@/components/edtech/EdTechInquiryForm";
import {
  EDTECH_AUDIENCE,
  EDTECH_FAQS,
  EDTECH_LEARNING_STEPS,
  EDTECH_META,
  EDTECH_TRACKS,
} from "@/lib/edtech-data";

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

      <main className="seo-landing seo-landing--edtech">
        <div className="seo-landing__container">
          <nav className="seo-landing__breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">EdTech</span>
          </nav>

          {/* Hero / What it is */}
          <header className="seo-landing__hero">
            <div className="seo-landing__hero-copy">
              <p className="seo-landing__eyebrow">AVIEN AI EDTECH · LIVE ONLINE</p>
              <h1>Live AI &amp; ML training built around working projects.</h1>
              <p className="seo-landing__lead">{EDTECH_META.tagline}</p>
              <div className="edtech-hero-actions">
                <button
                  type="button"
                  className="seo-landing__button"
                  onClick={scrollToInquiry}
                >
                  Apply or ask a question <span aria-hidden="true">↗</span>
                </button>
                <Link href="/edtech/training" className="edtech-secondary-link">
                  College &amp; company workshops <HiOutlineArrowRight aria-hidden="true" />
                </Link>
              </div>
              <p className="seo-landing__microcopy">
                Format: {EDTECH_META.format} · Next batch: {EDTECH_META.nextBatch} · Fees:{" "}
                {EDTECH_META.fees} · Certificate: {EDTECH_META.certificate}
              </p>
            </div>

            <div className="seo-landing__visual" aria-hidden="true">
              <div className="seo-landing__visual-top">
                <span>CURRICULUM / 3 TRACKS</span>
                <span className="seo-landing__live">
                  <i /> LIVE ONLINE
                </span>
              </div>
              <div className="edtech-visual-tracks">
                {EDTECH_TRACKS.map((track) => (
                  <div className="edtech-visual-track" key={track.id}>
                    <div className="edtech-visual-track__head">
                      <span>{track.code}</span>
                      <span>{track.duration}</span>
                    </div>
                    <strong>{track.title}</strong>
                    <p>{track.tools.join(" · ")}</p>
                  </div>
                ))}
              </div>
              <div className="seo-landing__visual-caption">
                <span>CONCEPTS</span>
                <span>CODING</span>
                <span>PROJECTS</span>
                <span>WORKSHOPS</span>
              </div>
            </div>
          </header>

          {/* Who it's for */}
          <section className="seo-landing__section" aria-labelledby="edtech-who-title">
            <p className="seo-landing__section-kicker">WHO IT&apos;S FOR</p>
            <h2 id="edtech-who-title">Designed for learners and engineering teams</h2>
            <div className="edtech-audience-grid">
              {EDTECH_AUDIENCE.map((item) => (
                <article className="edtech-info-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Learning Path */}
          <section className="seo-landing__section" aria-labelledby="edtech-path-title">
            <p className="seo-landing__section-kicker">LEARNING PATH</p>
            <h2 id="edtech-path-title">How the three tracks fit together</h2>
            <p>
              Start with <strong>Machine Learning and Deep Learning</strong>, then continue to{" "}
              <strong>Building and Fine-Tuning LLMs</strong> once you are comfortable with Python
              and deep learning basics. <strong>RAG and Agentic AI</strong> can be taken separately
              with Python basics.
            </p>
            <div className="edtech-path-grid">
              <div className="edtech-path-card">
                <span className="edtech-path-card__step">CORE SEQUENCE · STEP 1 → STEP 2</span>
                <p>
                  <Link href="/edtech/machine-learning-deep-learning">
                    Machine Learning and Deep Learning (8 weeks)
                  </Link>{" "}
                  →{" "}
                  <Link href="/edtech/building-fine-tuning-llms">
                    Building and Fine-Tuning LLMs (8 weeks)
                  </Link>
                </p>
              </div>
              <div className="edtech-path-card">
                <span className="edtech-path-card__step">STANDALONE TRACK · PYTHON BASICS</span>
                <p>
                  <Link href="/edtech/rag-agentic-ai">RAG and Agentic AI (6 weeks)</Link> can be
                  taken independently with Python basics.
                </p>
              </div>
            </div>
          </section>

          {/* Three Track Cards */}
          <section className="seo-landing__section" aria-labelledby="edtech-tracks-title">
            <p className="seo-landing__section-kicker">TRAINING TRACKS</p>
            <h2 id="edtech-tracks-title">Explore each track in detail</h2>
            <div className="seo-landing__grid edtech-tracks-grid">
              {EDTECH_TRACKS.map((track) => (
                <article className="edtech-track-card" key={track.id}>
                  <div className="edtech-track-card__meta">
                    <span>{track.code}</span>
                    <span>
                      {track.duration} · {track.format}
                    </span>
                  </div>
                  <h3>{track.title}</h3>
                  <p>{track.overview}</p>
                  <div className="edtech-track-card__block">
                    <span className="edtech-track-card__label">Tools</span>
                    <div className="edtech-pill-list">
                      {track.tools.map((tool) => (
                        <span className="edtech-pill" key={tool}>
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="edtech-track-card__block">
                    <span className="edtech-track-card__label">Projects</span>
                    <ul className="edtech-track-card__projects">
                      {track.projects.map((proj) => (
                        <li key={proj}>{proj}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="edtech-track-card__footer">
                    <Link href={track.href} className="edtech-inline-btn">
                      View track syllabus <HiOutlineArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* How learning works */}
          <section className="seo-landing__section" aria-labelledby="edtech-how-title">
            <p className="seo-landing__section-kicker">HOW LEARNING WORKS</p>
            <h2 id="edtech-how-title">Concepts, hands-on coding, then a project</h2>
            <ol className="seo-landing__steps edtech-steps-three">
              {EDTECH_LEARNING_STEPS.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}:</strong> {step.detail}
                </li>
              ))}
            </ol>
          </section>

          {/* College & Company Training Callout */}
          <section className="seo-landing__section" aria-labelledby="edtech-training-callout">
            <p className="seo-landing__section-kicker">INSTITUTIONAL &amp; TEAM TRAINING</p>
            <h2 id="edtech-training-callout">Custom workshops for colleges and companies</h2>
            <p>
              Looking to run a focused workshop for your department or engineering team on ML,
              LLMs, or RAG &amp; Agentic AI?
            </p>
            <Link href="/edtech/training" className="seo-landing__button">
              Explore college &amp; company training <span aria-hidden="true">↗</span>
            </Link>
          </section>

          {/* FAQ */}
          <section
            className="seo-landing__section seo-landing__section--questions"
            aria-labelledby="edtech-faq-title"
          >
            <p className="seo-landing__section-kicker">FREQUENTLY ASKED QUESTIONS</p>
            <h2 id="edtech-faq-title">Prerequisites, format, fees &amp; applying</h2>
            {EDTECH_FAQS.map((faq) => (
              <div key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </section>

          <EdTechInquiryForm />
        </div>
      </main>
    </>
  );
}
