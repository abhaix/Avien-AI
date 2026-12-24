import { useState } from "react";
import Link from "next/link";
import { HiOutlineArrowRight, HiOutlineCheck, HiChevronDown } from "react-icons/hi";
import { BsWhatsapp } from "react-icons/bs";
import SeoHead from "@/components/common/SeoHead";
import { EDTECH_META, EDTECH_TRACKS } from "@/lib/edtech-data";

const description =
  "Live online training in Machine Learning, Deep Learning, Building and Fine-Tuning LLMs, and RAG & Agentic AI, plus custom workshops for colleges and companies.";

const INQUIRY_OPTIONS = [
  "Track 1: Machine Learning and Deep Learning (8 weeks)",
  "Track 2: Building and Fine-Tuning LLMs (8 weeks)",
  "Track 3: RAG and Agentic AI (6 weeks)",
  "College Training / Custom Workshop",
  "Company Training / Custom Workshop",
];

function scrollToTarget(selector) {
  if (typeof window === "undefined") return;
  const el = document.querySelector(selector);
  if (!el) return;
  if (window.__lenis && typeof window.__lenis.scrollTo === "function") {
    window.__lenis.scrollTo(el, { offset: -90 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function EdTechPage() {
  const [openTrackId, setOpenTrackId] = useState(EDTECH_TRACKS[0].id);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    interest: INQUIRY_OPTIONS[0],
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const selectInquiryAndScroll = (interestLabel) => {
    setFormState((prev) => ({ ...prev, interest: interestLabel }));
    setSubmitSuccess(false);
    setSubmitError("");
    scrollToTarget("#edtech-inquiry");
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMsg = formState.message.trim();

    if (trimmedName.length < 2 || !trimmedEmail || trimmedMsg.length < 5) {
      setSubmitError("Please enter your name, a valid email address, and your inquiry details.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");
    setSubmitSuccess(false);

    try {
      const response = await fetch("/api/sendMail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: formState.phone.trim(),
          organization: formState.organization.trim(),
          projectDetails: `Vertical: EdTech\nProgram / Interest: ${formState.interest}\n\nMessage:\n${trimmedMsg}`,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          data.message || "Unable to send inquiry right now. Please email or message us directly."
        );
      }

      setSubmitSuccess(true);
      setFormState({
        name: "",
        email: "",
        phone: "",
        organization: "",
        interest: INQUIRY_OPTIONS[0],
        message: "",
      });
    } catch (err) {
      setSubmitError(
        err.message ||
          "Unable to send inquiry right now. Please email aavienai@gmail.com or message us on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="AI & ML Live Online Training | Avien AI EdTech"
        description={description}
        path="/edtech"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Avien AI EdTech",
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

          {/* Hero */}
          <header className="seo-landing__hero">
            <div className="seo-landing__hero-copy">
              <p className="seo-landing__eyebrow">AVIEN AI EDTECH · LIVE ONLINE</p>
              <h1>Hands-on AI &amp; ML training, taught live.</h1>
              <p className="seo-landing__lead">
                Structured, project-driven tracks in Machine Learning, Deep Learning, Building and
                Fine-Tuning LLMs, and RAG &amp; Agentic AI—plus custom workshops for colleges and
                companies.
              </p>
              <button
                type="button"
                className="seo-landing__button"
                onClick={() => scrollToTarget("#edtech-inquiry")}
              >
                Inquire about a track <span aria-hidden="true">↗</span>
              </button>
              <p className="seo-landing__microcopy">
                Format: {EDTECH_META.format} · Next batch: {EDTECH_META.nextBatch} · Fees:{" "}
                {EDTECH_META.fees}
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
                <span>ML &amp; DL</span>
                <span>LLMs</span>
                <span>RAG &amp; AGENTS</span>
                <span>WORKSHOPS</span>
              </div>
            </div>
          </header>

          {/* Track Cards */}
          <section className="seo-landing__section" aria-labelledby="edtech-tracks-title">
            <p className="seo-landing__section-kicker">TRAINING TRACKS</p>
            <h2 id="edtech-tracks-title">Three focused tracks built around real code</h2>
            <p>
              Every track runs live online with weekly implementation milestones and hands-on
              projects. Fees are shared on request, and the next batch date is currently not
              announced.
            </p>

            <div className="seo-landing__grid edtech-tracks-grid">
              {EDTECH_TRACKS.map((track, idx) => (
                <article className="edtech-track-card" key={track.id}>
                  <div className="edtech-track-card__meta">
                    <span>{track.code}</span>
                    <span>
                      {track.duration} · {track.format}
                    </span>
                  </div>
                  <h3>{track.title}</h3>
                  {track.prerequisite && (
                    <p className="edtech-track-card__prereq">
                      <strong>Prerequisite:</strong> {track.prerequisite}
                    </p>
                  )}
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
                    <button
                      type="button"
                      className="edtech-inline-btn"
                      onClick={() => selectInquiryAndScroll(INQUIRY_OPTIONS[idx])}
                    >
                      Inquire for {track.code.toLowerCase()} <HiOutlineArrowRight aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Week-by-week Syllabus Accordions */}
          <section className="seo-landing__section" aria-labelledby="edtech-syllabus-title">
            <p className="seo-landing__section-kicker">WEEK-BY-WEEK SYLLABUS</p>
            <h2 id="edtech-syllabus-title">What each track covers week by week</h2>
            <div className="edtech-accordions">
              {EDTECH_TRACKS.map((track) => {
                const isOpen = openTrackId === track.id;
                const panelId = `syllabus-panel-${track.id}`;
                return (
                  <div
                    className={`edtech-accordion ${isOpen ? "is-open" : ""}`}
                    key={track.id}
                  >
                    <button
                      type="button"
                      className="edtech-accordion__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenTrackId(isOpen ? null : track.id)}
                    >
                      <div className="edtech-accordion__title-wrap">
                        <span className="edtech-accordion__code">{track.code}</span>
                        <strong>{track.title}</strong>
                        <span className="edtech-accordion__duration">{track.duration}</span>
                      </div>
                      <HiChevronDown className="edtech-accordion__chevron" aria-hidden="true" />
                    </button>

                    {isOpen && (
                      <div id={panelId} className="edtech-accordion__panel">
                        <ul className="edtech-syllabus-list">
                          {track.syllabus.map((row) => (
                            <li key={row.period}>
                              <span className="edtech-syllabus-list__period">{row.period}</span>
                              <span className="edtech-syllabus-list__topic">{row.topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Projects */}
          <section className="seo-landing__section" aria-labelledby="edtech-projects-title">
            <p className="seo-landing__section-kicker">HANDS-ON PROJECTS</p>
            <h2 id="edtech-projects-title">Projects you build across the tracks</h2>
            <ol className="seo-landing__steps">
              {EDTECH_TRACKS.map((track) => (
                <li key={track.id}>
                  <strong>{track.title}:</strong> {track.projects.join(" and ")}.
                </li>
              ))}
            </ol>
            <p>
              Each track culminates in applied implementations using the core tools covered in that
              curriculum.
            </p>
          </section>

          {/* College and Company Training */}
          <section className="seo-landing__section" aria-labelledby="edtech-workshops-title">
            <p className="seo-landing__section-kicker">COLLEGE &amp; COMPANY TRAINING</p>
            <h2 id="edtech-workshops-title">Custom workshops for institutions and teams</h2>
            <p>
              We deliver custom live workshops tailored around Machine Learning &amp; Deep Learning,
              Building &amp; Fine-Tuning LLMs, and RAG &amp; Agentic AI.
            </p>
            <div className="inquiry-guide__grid">
              <article>
                <h3>College workshops</h3>
                <p>
                  Focused live sessions and multi-day workshops for engineering departments and
                  student cohorts covering Python, ML, LLMs, or RAG.
                </p>
                <button
                  type="button"
                  className="edtech-inline-btn"
                  onClick={() => selectInquiryAndScroll(INQUIRY_OPTIONS[3])}
                >
                  Request a college workshop <HiOutlineArrowRight aria-hidden="true" />
                </button>
              </article>
              <article>
                <h3>Company training</h3>
                <p>
                  Practical upskilling for software and data teams adopting fine-tuned LLMs, RAG
                  pipelines, or agentic workflows.
                </p>
                <button
                  type="button"
                  className="edtech-inline-btn"
                  onClick={() => selectInquiryAndScroll(INQUIRY_OPTIONS[4])}
                >
                  Request company training <HiOutlineArrowRight aria-hidden="true" />
                </button>
              </article>
            </div>
          </section>

          {/* Inquiry Form */}
          <section
            id="edtech-inquiry"
            className="seo-landing__section edtech-inquiry-section"
            aria-labelledby="edtech-inquiry-title"
          >
            <div className="avien-contact__inquiry edtech-inquiry-grid">
              <div className="avien-contact__form-intro">
                <p className="avien-contact__eyebrow">EDTECH INQUIRY</p>
                <h2 id="edtech-inquiry-title">
                  Ask about a track
                  <br />
                  <span>or custom workshop.</span>
                </h2>
                <p>
                  Share which track or workshop topic you are interested in. We will follow up with
                  schedule details, fees, and next steps.
                </p>
                <div className="edtech-direct-links">
                  <a href={EDTECH_META.phoneHref}>{EDTECH_META.phone}</a>
                  <a href="mailto:aavienai@gmail.com">aavienai@gmail.com</a>
                  <a
                    className="avien-contact__whatsapp"
                    href={EDTECH_META.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BsWhatsapp aria-hidden="true" /> Message on WhatsApp
                  </a>
                </div>
              </div>

              <div className="avien-contact__form-wrap">
                {submitSuccess && (
                  <div className="avien-contact__alert is-success" role="status">
                    <HiOutlineCheck aria-hidden="true" /> Your EdTech inquiry has been sent. We
                    will reply shortly.
                  </div>
                )}
                {submitError && (
                  <div className="avien-contact__alert is-error" role="alert">
                    {submitError}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="avien-contact__form">
                  <div className="avien-contact__field-row">
                    <label className="avien-contact__field">
                      Your name <span>*</span>
                      <input
                        type="text"
                        name="name"
                        autoComplete="name"
                        value={formState.name}
                        onChange={handleFormChange}
                        placeholder="Name"
                        required
                      />
                    </label>
                    <label className="avien-contact__field">
                      Email address <span>*</span>
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={formState.email}
                        onChange={handleFormChange}
                        placeholder="you@example.com"
                        required
                      />
                    </label>
                  </div>

                  <div className="avien-contact__field-row">
                    <label className="avien-contact__field">
                      Phone / WhatsApp
                      <input
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        value={formState.phone}
                        onChange={handleFormChange}
                        placeholder="+91 98765 43210"
                      />
                    </label>
                    <label className="avien-contact__field">
                      College / Company
                      <input
                        type="text"
                        name="organization"
                        autoComplete="organization"
                        value={formState.organization}
                        onChange={handleFormChange}
                        placeholder="Optional"
                      />
                    </label>
                  </div>

                  <label className="avien-contact__field">
                    Program or workshop
                    <select
                      name="interest"
                      value={formState.interest}
                      onChange={handleFormChange}
                    >
                      {INQUIRY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="avien-contact__field">
                    Questions or workshop requirements <span>*</span>
                    <textarea
                      name="message"
                      value={formState.message}
                      onChange={handleFormChange}
                      placeholder="Tell us your background, preferred track, or workshop goals for your college or team."
                      required
                    />
                  </label>

                  <div className="avien-contact__form-submit">
                    <p>We’ll only use these details to respond to your inquiry.</p>
                    <button type="submit" disabled={isSubmitting}>
                      {isSubmitting ? "Sending…" : "Send inquiry"}
                      <HiOutlineArrowRight aria-hidden="true" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
