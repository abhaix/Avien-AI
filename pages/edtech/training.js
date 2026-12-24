import { useState } from "react";
import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi";
import SeoHead from "@/components/common/SeoHead";
import EdTechInquiryForm from "@/components/edtech/EdTechInquiryForm";
import { EDTECH_INQUIRY_OPTIONS, EDTECH_META, EDTECH_TRACKS } from "@/lib/edtech-data";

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

      <main className="seo-landing seo-landing--edtech">
        <div className="seo-landing__container">
          <nav className="seo-landing__breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/edtech">EdTech</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">College &amp; Company Training</span>
          </nav>

          {/* Hero */}
          <header className="seo-landing__hero">
            <div className="seo-landing__hero-copy">
              <p className="seo-landing__eyebrow">CUSTOM WORKSHOPS · LIVE ONLINE</p>
              <h1>College &amp; company AI training.</h1>
              <p className="seo-landing__lead">
                Custom live online workshops for academic departments and engineering teams on
                Machine Learning, Deep Learning, Building and Fine-Tuning LLMs, and RAG &amp;
                Agentic AI.
              </p>
              <button type="button" className="seo-landing__button" onClick={scrollToInquiry}>
                Request a custom workshop <span aria-hidden="true">↗</span>
              </button>
              <p className="seo-landing__microcopy">
                Format: {EDTECH_META.format} · Fees: {EDTECH_META.fees} · Certificate:{" "}
                {EDTECH_META.certificate}
              </p>
            </div>

            <div className="seo-landing__visual" aria-hidden="true">
              <div className="seo-landing__visual-top">
                <span>CUSTOM WORKSHOPS</span>
                <span className="seo-landing__live">
                  <i /> LIVE ONLINE
                </span>
              </div>
              <div className="edtech-visual-tracks">
                <div className="edtech-visual-track">
                  <div className="edtech-visual-track__head">
                    <span>COLLEGES</span>
                    <span>STUDENT COHORTS</span>
                  </div>
                  <strong>Department workshops &amp; hands-on bootcamps</strong>
                  <p>Python, ML/DL fundamentals, LLM concepts, or RAG project sessions.</p>
                </div>
                <div className="edtech-visual-track">
                  <div className="edtech-visual-track__head">
                    <span>COMPANIES</span>
                    <span>ENGINEERING TEAMS</span>
                  </div>
                  <strong>Applied LLM fine-tuning, RAG &amp; agentic workflows</strong>
                  <p>Focused upskilling around your team&apos;s Python and AI stack.</p>
                </div>
              </div>
              <div className="seo-landing__visual-caption">
                <span>ML &amp; DL</span>
                <span>LLMs</span>
                <span>RAG &amp; AGENTS</span>
              </div>
            </div>
          </header>

          {/* Audience cards */}
          <section className="seo-landing__section" aria-labelledby="training-who-title">
            <p className="seo-landing__section-kicker">WHO WE WORK WITH</p>
            <h2 id="training-who-title">Tailored for colleges and engineering teams</h2>
            <div className="inquiry-guide__grid">
              <article>
                <h3>College training &amp; workshops</h3>
                <p>
                  Live online workshops for university departments and student groups covering
                  Python for data, machine learning, deep learning, LLMs, or RAG.
                </p>
                <button
                  type="button"
                  className="edtech-inline-btn"
                  onClick={() => chooseWorkshopType(EDTECH_INQUIRY_OPTIONS[3])}
                >
                  Request college workshop <HiOutlineArrowRight aria-hidden="true" />
                </button>
              </article>
              <article>
                <h3>Company training</h3>
                <p>
                  Practical live training for software and data teams adopting fine-tuned LLMs,
                  retrieval-augmented generation, evaluation, and tool-calling agents.
                </p>
                <button
                  type="button"
                  className="edtech-inline-btn"
                  onClick={() => chooseWorkshopType(EDTECH_INQUIRY_OPTIONS[4])}
                >
                  Request company training <HiOutlineArrowRight aria-hidden="true" />
                </button>
              </article>
            </div>
          </section>

          {/* Workshop Topics */}
          <section className="seo-landing__section" aria-labelledby="training-topics-title">
            <p className="seo-landing__section-kicker">WORKSHOP TOPICS</p>
            <h2 id="training-topics-title">Built around our three core curricula</h2>
            <div className="seo-landing__grid edtech-tracks-grid">
              {EDTECH_TRACKS.map((track) => (
                <article className="edtech-track-card" key={track.id}>
                  <div className="edtech-track-card__meta">
                    <span>{track.code}</span>
                    <span>{track.format}</span>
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
                  <div className="edtech-track-card__footer">
                    <Link href={track.href} className="edtech-inline-btn">
                      See full track syllabus <HiOutlineArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* How to request */}
          <section className="seo-landing__section" aria-labelledby="training-request-title">
            <p className="seo-landing__section-kicker">HOW TO REQUEST A WORKSHOP</p>
            <h2 id="training-request-title">Three steps to schedule live training</h2>
            <ol className="seo-landing__steps edtech-steps-three">
              <li>
                <strong>Share your goals:</strong> Tell us your college or company name, participant
                background, and which topics you want to cover.
              </li>
              <li>
                <strong>Scope the schedule:</strong> We align on duration, prerequisites, and
                hands-on project focus.
              </li>
              <li>
                <strong>Run live online:</strong> Sessions combine concepts, guided Python coding,
                and project implementation.
              </li>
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
