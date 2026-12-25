"use client";

import React, { useEffect, useRef, useState } from "react";

const TESTIMONIALS = [
  {
    id: "01",
    logoText: "Startech Engineers",
    quote:
      "Delivered a B2B industrial showcase detailing CNC tolerances, precision manufacturing machinery, ISO standards, and quotation inquiry workflows.",
    authorName: "Startech Engineers",
    domain: "startechengineers.vercel.app",
    role: "Industrial & Precision",
    url: "https://startechengineers.vercel.app/",
    avatar: "/images/startechengineers_cover.webp",
  },
  {
    id: "02",
    logoText: "The Cheese Atelier",
    quote:
      "Built a luxury digital storefront for artisanal gourmet collections featuring sensory storytelling, product lookbooks, and streamlined checkout.",
    authorName: "The Cheese Atelier",
    domain: "thecheeseatelier.com",
    role: "Luxury E-Commerce",
    url: "https://thecheeseatelier.com/",
    avatar: "/images/thecheeseatelier.webp",
  },
  {
    id: "03",
    logoText: "Aranya Seva",
    quote:
      "Engineered a science-backed plantation and land development web platform integrating botanical data, interactive crop estimation, and proposal flows.",
    authorName: "Aranya Seva",
    domain: "aranyaseva.com",
    role: "Sustainable Agriculture",
    url: "https://aranyaseva.com/",
    avatar: "/images/aranyaseva_cover.webp",
  },
  {
    id: "04",
    logoText: "AGCS",
    quote:
      "Created an executive strategy and operations advisory platform presenting transformation capabilities, methodology, leadership, and client engagement.",
    authorName: "Abhijeet Gopal Consulting",
    domain: "abhijeetgopalconsultingservices.com",
    role: "Strategy Advisory",
    url: "https://www.abhijeetgopalconsultingservices.com/",
    avatar: "/images/agcs_cover.webp",
  },
];

// Smooth Easing Utility Functions
function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export default function Testimonial() {
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);
  const curtainLeftRef = useRef(null);
  const curtainRightRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);
  const numRef = useRef(null);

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
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      targetProgressRef.current = raw;
      if (!animId) animId = window.requestAnimationFrame(renderLoop);
    };

    // Zero-Friction Direct DOM Mutation Loop with Even Pacing & Full Card Visibility
    const renderLoop = () => {
      animId = 0;
      const diff = targetProgressRef.current - currentProgressRef.current;

      const isMobileScreen = typeof window !== "undefined" && window.innerWidth <= 768;
      const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      // When Lenis is driving smooth scroll, sync 1:1 to avoid double-lerp lag.
      const lenisActive = Boolean(window.__lenis);
      const lerpSpeed = (reduceMotion || lenisActive) ? 1 : (isMobileScreen ? 0.12 : 0.075);

      if (Math.abs(diff) > 0.00001) {
        currentProgressRef.current += diff * lerpSpeed;
      } else {
        currentProgressRef.current = targetProgressRef.current;
      }

      const progress = currentProgressRef.current;

      // 1. Photo curtain split progress (0.00 to 0.18)
      const rawCurtain = Math.min(1, Math.max(0, progress / 0.18));
      const curtainShift = easeInOutCubic(rawCurtain);

      if (curtainLeftRef.current) {
        curtainLeftRef.current.style.transform = `translate3d(${-curtainShift * 100}%, 0, 0)`;
      }
      if (curtainRightRef.current) {
        curtainRightRef.current.style.transform = `translate3d(${curtainShift * 100}%, 0, 0)`;
      }

      // 2. 3D Card Flip Transforms with Even Pacing & Full Visibility
      // Card 1: progress 0.18 to 0.42
      const rawP1 = Math.min(1, Math.max(0, (progress - 0.18) / 0.24));
      const p1 = easeInOutCubic(rawP1);

      // Card 2: progress 0.42 to 0.66
      const rawP2 = Math.min(1, Math.max(0, (progress - 0.42) / 0.24));
      const p2 = easeInOutCubic(rawP2);

      // Card 3: progress 0.66 to 0.90
      const rawP3 = Math.min(1, Math.max(0, (progress - 0.66) / 0.24));
      const p3 = easeInOutCubic(rawP3);

      // Card 1: Fully visible 3D flip (opacity remains clear until off-screen)
      if (card1Ref.current) {
        const op1 = p1 > 0.85 ? (1 - (p1 - 0.85) / 0.15) : 1;
        card1Ref.current.style.transform = `translate3d(${p1 * 60}vw, ${-p1 * 120}vh, 0) rotateX(${p1 * 180}deg) rotateZ(${p1 * 20}deg)`;
        card1Ref.current.style.opacity = op1.toString();
        card1Ref.current.style.pointerEvents = p1 >= 0.85 ? "none" : "auto";
      }

      // Card 2: Fully visible 3D flip
      if (card2Ref.current) {
        const op2 = p2 > 0.85 ? (1 - (p2 - 0.85) / 0.15) : 1;
        card2Ref.current.style.transform = `translate3d(${-p2 * 60}vw, ${p2 * 140}vh, 0) rotateX(${p2 * 180}deg) rotateZ(${p2 * 20}deg)`;
        card2Ref.current.style.opacity = op2.toString();
        card2Ref.current.style.pointerEvents = p2 >= 0.85 ? "none" : "auto";
      }

      // Card 3: Fully visible 3D flip
      if (card3Ref.current) {
        const op3 = p3 > 0.85 ? (1 - (p3 - 0.85) / 0.15) : 1;
        card3Ref.current.style.transform = `translate3d(${-p3 * 100}vw, ${-p3 * 140}vh, 0) rotateX(${p3 * 180}deg) rotateZ(${p3 * 17}deg)`;
        card3Ref.current.style.opacity = op3.toString();
        card3Ref.current.style.pointerEvents = p3 >= 0.85 ? "none" : "auto";
      }

      // 3. Step number indicator update
      let currentNum = "01";
      if (progress >= 0.78) {
        currentNum = "04";
      } else if (progress >= 0.54) {
        currentNum = "03";
      } else if (progress >= 0.30) {
        currentNum = "02";
      }

      if (numRef.current && numRef.current.innerText !== currentNum) {
        numRef.current.innerText = currentNum;
      }

      if (Math.abs(targetProgressRef.current - currentProgressRef.current) > 0.0005) {
        animId = window.requestAnimationFrame(renderLoop);
      } else {
        currentProgressRef.current = targetProgressRef.current;
        animId = 0;
      }
    };

    let boundLenis = null;
    const bindLenis = () => {
      const lenis = window.__lenis;
      if (lenis && boundLenis !== lenis) {
        boundLenis?.off?.("scroll", updateTarget);
        boundLenis = lenis;
        boundLenis.on("scroll", updateTarget);
      }
    };

    updateTarget();
    bindLenis();
    window.addEventListener("lenis-ready", bindLenis);
    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget, { passive: true });

    return () => {
      window.removeEventListener("lenis-ready", bindLenis);
      boundLenis?.off?.("scroll", updateTarget);
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="testimonials-scroll-sequence"
      className="testimonials-section"
      style={{ height: isMobile ? "320vh" : "500vh" }}
    >
      <div className="testimonials-sticky">
        {/* Seamless Single Image Split Curtain Half Panels */}
        <div ref={curtainLeftRef} className="photo-half _01" />
        <div ref={curtainRightRef} className="photo-half _02" />

        {/* Center Crosshair Guide Lines & Center Dot */}
        <div className="testimonials-guide-h" />
        <div className="testimonials-guide-v" />
        <div className="testimonials-center-dot" />

        {/* 3-Column Grid Canvas */}
        <div className="testimonials-width">
          {/* Left Column: Tag Label */}
          <div className="testimonials-left-label">
            <span className="testimonials-pill-tag">(Client Work)</span>
          </div>

          {/* Center Column: Note Page Notebook Deck */}
          <div className="testimonials-card-wrapper">
            {/* Card 1 */}
            <div ref={card1Ref} className="testimonials-card _01" style={{ zIndex: 4 }}>
              {/* Note Binder Holes & Tear Seam */}
              <div className="note-binder-holes">
                {[...Array(8)].map((_, i) => (
                  <span key={i} className="note-hole" />
                ))}
              </div>
              <div className="note-tear-seam" />
              <div className="note-ruling-overlay" />

              <div className="flex-btw make-flx" style={{ zIndex: 2 }}>
                <span className="logo-text-brand">{TESTIMONIALS[0].logoText}</span>
                <div className="start-flex">
                  <div className="circle-divider act"></div>
                  <div className="circle-divider gry"></div>
                  <div className="circle-divider gry"></div>
                  <div className="circle-divider gry"></div>
                </div>
              </div>

              <div className="card-testi" style={{ zIndex: 2 }}>
                <div className="top-text for-tst">
                  "{TESTIMONIALS[0].quote}"
                </div>
                <div className="card-author">
                  <img
                    src={TESTIMONIALS[0].avatar}
                    alt={TESTIMONIALS[0].authorName}
                    loading="lazy"
                    decoding="async"
                    className="author-circle"
                  />
                  <div>
                    <p className="top-text author-name">{TESTIMONIALS[0].authorName}</p>
                    <p className="top-text sml" style={{ marginBottom: "2px" }}>
                      {TESTIMONIALS[0].role}
                    </p>
                    <a
                      href={TESTIMONIALS[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="top-text sml"
                      style={{
                        color: "#76d9ff",
                        textDecoration: "underline",
                        textUnderlineOffset: "3px",
                        display: "inline-block",
                        letterSpacing: "0.04em",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Visit website ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div ref={card2Ref} className="testimonials-card _02" style={{ zIndex: 3 }}>
              {/* Note Binder Holes & Tear Seam */}
              <div className="note-binder-holes">
                {[...Array(8)].map((_, i) => (
                  <span key={i} className="note-hole" />
                ))}
              </div>
              <div className="note-tear-seam" />
              <div className="note-ruling-overlay" />

              <div className="flex-btw make-flx" style={{ zIndex: 2 }}>
                <span className="logo-text-brand">{TESTIMONIALS[1].logoText}</span>
                <div className="start-flex">
                  <div className="circle-divider act"></div>
                  <div className="circle-divider act"></div>
                  <div className="circle-divider gry"></div>
                  <div className="circle-divider gry"></div>
                </div>
              </div>

              <div className="card-testi" style={{ zIndex: 2 }}>
                <div className="top-text for-tst">
                  “{TESTIMONIALS[1].quote}”
                </div>
                <div className="card-author">
                  <img
                    src={TESTIMONIALS[1].avatar}
                    alt={TESTIMONIALS[1].authorName}
                    loading="lazy"
                    decoding="async"
                    className="author-circle"
                  />
                  <div>
                    <p className="top-text author-name">{TESTIMONIALS[1].authorName}</p>
                    <p className="top-text sml" style={{ marginBottom: "2px" }}>
                      {TESTIMONIALS[1].role}
                    </p>
                    <a
                      href={TESTIMONIALS[1].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="top-text sml"
                      style={{
                        color: "#76d9ff",
                        textDecoration: "underline",
                        textUnderlineOffset: "3px",
                        display: "inline-block",
                        letterSpacing: "0.04em",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Visit website ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 (Dark Portrait Card) */}
            <div ref={card3Ref} className="testimonials-card _03 drk-card" style={{ zIndex: 2 }}>
              {/* Note Binder Holes & Tear Seam */}
              <div className="note-binder-holes">
                {[...Array(8)].map((_, i) => (
                  <span key={i} className="note-hole" />
                ))}
              </div>
              <div className="note-tear-seam" />
              <div className="note-ruling-overlay" />

              <div className="card-dark-overlay" />
              <div className="flex-btw make-flx" style={{ zIndex: 2 }}>
                <span className="logo-text-brand light">{TESTIMONIALS[2].logoText}</span>
                <div className="start-flex invert">
                  <div className="circle-divider act"></div>
                  <div className="circle-divider act"></div>
                  <div className="circle-divider act"></div>
                  <div className="circle-divider gry"></div>
                </div>
              </div>

              <div className="card-testi" style={{ zIndex: 2 }}>
                <div className="top-text for-tst light-text">
                  “{TESTIMONIALS[2].quote}”
                </div>
                <div className="card-author">
                  <img
                    src={TESTIMONIALS[2].avatar}
                    alt={TESTIMONIALS[2].authorName}
                    loading="lazy"
                    decoding="async"
                    className="author-circle"
                  />
                  <div>
                    <p className="top-text author-name light-text">{TESTIMONIALS[2].authorName}</p>
                    <p className="top-text sml light-sub" style={{ marginBottom: "2px" }}>
                      {TESTIMONIALS[2].role}
                    </p>
                    <a
                      href={TESTIMONIALS[2].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="top-text sml"
                      style={{
                        color: "#76d9ff",
                        textDecoration: "underline",
                        textUnderlineOffset: "3px",
                        display: "inline-block",
                        letterSpacing: "0.04em",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Visit website ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4 (Final Card - AGCS Portrait) */}
            <div
              className="testimonials-card _04 drk-card"
              style={{
                zIndex: 1,
                opacity: 1,
                backgroundImage: 'url("/images/agcs_card_bg.webp")',
                backgroundSize: "cover",
                backgroundPosition: "center top",
              }}
            >
              {/* Note Binder Holes & Tear Seam */}
              <div className="note-binder-holes">
                {[...Array(8)].map((_, i) => (
                  <span key={i} className="note-hole" />
                ))}
              </div>
              <div className="note-tear-seam" />
              <div className="note-ruling-overlay" />

              <div className="card-dark-overlay" />
              <div className="flex-btw make-flx" style={{ zIndex: 2 }}>
                <span className="logo-text-brand light">{TESTIMONIALS[3].logoText}</span>
                <div className="start-flex invert">
                  <div className="circle-divider act"></div>
                  <div className="circle-divider act"></div>
                  <div className="circle-divider act"></div>
                  <div className="circle-divider act"></div>
                </div>
              </div>

              <div className="card-testi" style={{ zIndex: 2 }}>
                <div className="top-text for-tst light-text">
                  “{TESTIMONIALS[3].quote}”
                </div>
                <div className="card-author">
                  <img
                    src={TESTIMONIALS[3].avatar}
                    alt={TESTIMONIALS[3].authorName}
                    loading="lazy"
                    decoding="async"
                    className="author-circle"
                  />
                  <div>
                    <p className="top-text author-name light-text">{TESTIMONIALS[3].authorName}</p>
                    <p className="top-text sml light-sub" style={{ marginBottom: "2px" }}>
                      {TESTIMONIALS[3].role}
                    </p>
                    <a
                      href={TESTIMONIALS[3].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="top-text sml"
                      style={{
                        color: "#76d9ff",
                        textDecoration: "underline",
                        textUnderlineOffset: "3px",
                        display: "inline-block",
                        letterSpacing: "0.04em",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Visit website ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Number Rotator Counter */}
          <div className="number-rotator">
            <span ref={numRef} className="num-curr">01</span>
            <span className="num-total">/04</span>
          </div>
        </div>

        {/* Bottom Scroll Hint */}
        <div className="absolute-top btm">
          <p className="top-text gry">(Scroll for more)</p>
        </div>
      </div>
    </section>
  );
}
