"use client";

import React, { useEffect, useRef, useState } from "react";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "STARTECH ENGINEERS",
    desc: "Heavy engineering and precision fabrication B2B showcase detailing CNC tolerances, machinery, ISO standards, and quotation workflows.",
    bullets: [
      "B2B Industrial Showcase",
      "Precision Machinery Catalog",
      "Rapid Quotation Workflows",
    ],
    timePeriod: "CATEGORY: INDUSTRIAL",
    imgSrc: "/images/startechengineers_cover.webp",
    link: "https://startechengineers.vercel.app/",
    side: "left",
    start: 0.05,
    end: 0.28,
  },
  {
    num: "02",
    title: "THE CHEESE ATELIER",
    desc: "Luxury digital storefront celebrating artisanal gourmet collections with sensory storytelling, product lookbooks, and seamless checkout.",
    bullets: [
      "Luxury E-Commerce Storefront",
      "Editorial Product Lookbooks",
      "Frictionless Checkout Flow",
    ],
    timePeriod: "CATEGORY: COMMERCE",
    imgSrc: "/images/thecheeseatelier.webp",
    link: "https://thecheeseatelier.com/",
    side: "right",
    start: 0.28,
    end: 0.52,
  },
  {
    num: "03",
    title: "ARANYA SEVA",
    desc: "Science-backed sustainable agriculture and land development platform integrating botanical data, proposal flows, and multi-crop estimators.",
    bullets: [
      "Plantation & Land Platform",
      "Interactive Crop Estimator",
      "Proposal & Impact Reporting",
    ],
    timePeriod: "CATEGORY: SUSTAINABILITY",
    imgSrc: "/images/aranyaseva_cover.webp",
    link: "https://aranyaseva.com/",
    side: "left",
    start: 0.52,
    end: 0.75,
  },
  {
    num: "04",
    title: "MATCHA MONK",
    desc: "Direct-to-consumer ceremonial Japanese matcha storefront featuring product bundles, subscription options, and preparation guides.",
    bullets: [
      "D2C E-Commerce Experience",
      "Bundles & Subscriptions",
      "Editorial Brand Storytelling",
    ],
    timePeriod: "CATEGORY: COMMERCE",
    imgSrc: "/images/matchamonk_cover.webp",
    link: "https://matcha-monk-ivory.vercel.app/",
    side: "right",
    start: 0.75,
    end: 0.98,
  },
];

function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function rangeProgress(progress, start, end) {
  if (progress <= start) return 0;
  if (progress >= end) return 1;
  return (progress - start) / (end - start);
}

function stepVisibility(progress, start, end) {
  const fade = 0.05;
  if (progress < start || progress > end) return 0;
  if (progress <= start + fade) return rangeProgress(progress, start, start + fade);
  if (progress >= end - fade) return 1 - rangeProgress(progress, end - fade, end);
  return 1;
}

export default function ProcessSequence() {
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let animId = 0;

    const updateTarget = () => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      const raw = clamp(-rect.top / scrollable);
      targetProgressRef.current = raw;
      if (!animId) animId = window.requestAnimationFrame(renderLoop);
    };

    // Zero-Friction Direct DOM Mutation Loop
    const renderLoop = () => {
      animId = 0;
      const diff = targetProgressRef.current - currentProgressRef.current;
      const isMobileScreen = typeof window !== "undefined" && window.innerWidth <= 768;
      const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      // Keep scroll-linked motion close to the reader's input; reduced-motion
      // preferences skip interpolation entirely.
      const lerpSpeed = reduceMotion ? 1 : (isMobileScreen ? 0.22 : 0.16);

      if (Math.abs(diff) > 0.00001) {
        currentProgressRef.current += diff * lerpSpeed;
      } else {
        currentProgressRef.current = targetProgressRef.current;
      }

      const progress = currentProgressRef.current;

      PROCESS_STEPS.forEach((step, idx) => {
        const cardEl = cardRefs.current[idx];
        if (!cardEl) return;

        const visibility = stepVisibility(progress, step.start, step.end);
        const isMobileScreen = typeof window !== "undefined" && window.innerWidth <= 768;
        const yShift = (1 - visibility) * (isMobileScreen ? 15 : 30);
        const xShift = isMobileScreen ? 0 : (1 - visibility) * (step.side === "left" ? -30 : 30);

        cardEl.style.opacity = visibility.toString();
        cardEl.style.transform = `translate3d(${xShift}px, ${yShift}px, 0)`;
        cardEl.style.pointerEvents = visibility > 0.1 ? "auto" : "none";
      });

      if (Math.abs(targetProgressRef.current - currentProgressRef.current) > 0.0005) {
        animId = window.requestAnimationFrame(renderLoop);
      } else {
        currentProgressRef.current = targetProgressRef.current;
        animId = 0;
      }
    };

    updateTarget();
    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget);

    return () => {
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="process-scroll-sequence"
      className="process-sequence"
      style={{ height: isMobile ? "900vh" : "1200vh" }}
    >
      <div className="process-sequence__sticky">
        {/* Header Title Bar */}
        <div className="process-sequence__header">
          <div className="process-sequence__pill">OUR WORK</div>
          <h2 className="process-sequence__headline">
            EXPLORE OUR FEATURED <br />
            <span className="process-sequence__headline-accent">PROJECTS</span>
          </h2>
        </div>

        {/* Process Steps Dynamic Cards Area */}
        <div className="process-sequence__stage">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.num}
              ref={(el) => (cardRefs.current[idx] = el)}
              className={`process-card process-card--${step.side}`}
              style={{ opacity: 0 }}
            >
              <div className="process-card__inner">
                {/* Left Column: Project Cover Image */}
                <div className="process-card__visual">
                  <img
                    src={step.imgSrc}
                    alt={step.title}
                    loading="lazy"
                    decoding="async"
                    className="process-card__img"
                    draggable="false"
                  />
                </div>

                {/* Right Column: Step Content */}
                <div className="process-card__content">
                  <h3 className="process-card__title">{step.title}</h3>
                  <p className="process-card__desc">{step.desc}</p>

                  <ul className="process-card__bullets">
                    {step.bullets.map((bullet, i) => (
                      <li key={i}>
                        <span className="process-card__arrow">&gt;</span> {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="process-card__footer">
                    {step.link ? (
                      <a
                        href={step.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="process-card__time"
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        {step.timePeriod} &nbsp;&rarr;
                      </a>
                    ) : (
                      <span className="process-card__time">{step.timePeriod}</span>
                    )}
                    <span className="process-card__num">{step.num}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
