"use client";

import React, { useEffect, useRef, useState } from "react";
import { FRAME_COUNT, currentFrameSrc, globalFrameCache } from "@/lib/frameCache";

const STORY_BEATS = [
  {
    eyebrow: "Avien AI",
    title: "Custom business software built around your workflows.",
    body: "Avien AI helps companies plan and build CRM, ERP, and other business systems around their teams and processes.",
    start: 0.15,
    end: 0.38,
    align: "right",
  },
  {
    eyebrow: "What We Do",
    title: "Research support for master's and PhD students.",
    body: "Get technical guidance, research consultation, draft review, and formatting support while remaining the author of your work.",
    start: 0.38,
    end: 0.60,
    align: "right",
  },
  {
    eyebrow: "How We Work",
    title: "Every layer is designed to serve clarity.",
    body: "Our approach connects design thinking, technical depth, and execution discipline into one product system.",
    start: 0.60,
    end: 0.80,
    align: "right",
  },
  {
    eyebrow: "Why Avien AI",
    title: "We turn intelligence into products people can trust.",
    body: "The result is AI that feels refined, understandable, and ready for meaningful adoption.",
    start: 0.80,
    end: 1.00,
    align: "right",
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

function sceneVisibility(progress, start, end) {
  const fade = 0.05;
  if (progress < start || progress > end) return 0;
  if (progress <= start + fade) return rangeProgress(progress, start, start + fade);
  if (progress >= end - fade) return 1 - rangeProgress(progress, end - fade, end);
  return 1;
}

export default function CinematicHero() {
  const [isMobile, setIsMobile] = useState(false);
  const imageCacheRef = useRef(globalFrameCache);
  const lastFrameRef = useRef(0);
  const imgRef = useRef(null);
  const introRef = useRef(null);
  const beatRefs = useRef([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let rafId = 0;
    let mounted = true;

    const loadFrame = (index) => {
      if (index < 0 || index >= FRAME_COUNT) return;
      if (imageCacheRef.current[index]) return;

      const img = new window.Image();
      img.decoding = "async";
      img.src = currentFrameSrc(index);
      img.onload = () => {
        if (!mounted) return;
        imageCacheRef.current[index] = img;
      };
      imageCacheRef.current[index] = img;
    };

    const preloadNear = (center) => {
      const radius = 8;
      for (
        let i = Math.max(0, center - radius);
        i <= Math.min(FRAME_COUNT - 1, center + radius);
        i++
      ) {
        loadFrame(i);
      }
    };

    // Initial load: frame 0 immediately, defer frames 1..10 until idle so LCP isn't contended
    loadFrame(0);
    const idlePreload = () => {
      for (let i = 1; i <= 10; i++) {
        loadFrame(i);
      }
    };
    const idleId = typeof window.requestIdleCallback === "function"
      ? window.requestIdleCallback(idlePreload, { timeout: 1000 })
      : window.setTimeout(idlePreload, 800);

    const update = () => {
      rafId = 0;
      const section = document.getElementById("avien-identity-sequence");
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
      const nextProgress = clamp(-rect.top / scrollable);
      const nextFrame = Math.min(
        FRAME_COUNT - 1,
        Math.round(nextProgress * (FRAME_COUNT - 1))
      );

      if (nextFrame !== lastFrameRef.current) {
        lastFrameRef.current = nextFrame;
        preloadNear(nextFrame);
        if (imgRef.current) {
          const nextSrc = currentFrameSrc(nextFrame);
          if (!imgRef.current.src.endsWith(nextSrc)) {
            imgRef.current.src = nextSrc;
          }
        }
      }

      if (introRef.current) {
        const introOpacity = isMobile ? Math.max(0, 1 - nextProgress * 4.2) : 1;
        introRef.current.style.opacity = String(introOpacity);
        introRef.current.style.pointerEvents = isMobile && nextProgress > 0.18 ? "none" : "auto";
      }

      STORY_BEATS.forEach((beat, idx) => {
        const el = beatRefs.current[idx];
        if (!el) return;
        const visibility = sceneVisibility(nextProgress, beat.start, beat.end);
        if (visibility <= 0) {
          el.style.opacity = "0";
          el.style.visibility = "hidden";
        } else {
          const yShift = (1 - visibility) * 20;
          el.style.visibility = "visible";
          el.style.opacity = String(visibility);
          el.style.transform = `translate3d(0, ${yShift}px, 0)`;
        }
      });
    };

    const requestUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });

    return () => {
      mounted = false;
      if (typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isMobile]);

  return (
    <section
      id="avien-identity-sequence"
      className="scroll-cinematic-hero"
      style={{ height: isMobile ? "300vh" : "420vh" }}
    >
      <div className="scroll-cinematic-hero__sticky">
        <div className="scroll-cinematic-hero__backdrop" />

        {/* Persistent Frame Image Background */}
        <div className="scroll-cinematic-hero__media">
          <img
            ref={imgRef}
            src={currentFrameSrc(0)}
            alt="Avien AI logo identity animation frame"
            className="scroll-cinematic-hero__frame"
            fetchPriority="high"
            draggable="false"
          />
        </div>

        <div className="scroll-cinematic-hero__wash" />

        {/* Center Crosshair Guide Lines */}
        <div className="scroll-cinematic-hero__grid-guide" aria-hidden="true">
          <div className="scroll-cinematic-hero__guide-v" />
          <div className="scroll-cinematic-hero__guide-h" />
        </div>

        {/* Top Right Status Pill */}
        <div className="scroll-cinematic-hero__status-pill">
          <span>SOFTWARE &amp; RESEARCH</span>
          <span className="scroll-cinematic-hero__status-val">SUPPORT</span>
        </div>

        {/* Left Pinned Headline Section */}
        <div
          ref={introRef}
          className="scroll-cinematic-hero__left-intro"
        >
          <p className="scroll-cinematic-hero__kicker">AVIEN AI</p>
          <h1 className="scroll-cinematic-hero__headline">
            Custom<br />
            software for<br />
            companies.<br />
            Research<br />
            support for scholars.
          </h1>
          <p className="scroll-cinematic-hero__lede">
            We build CRM, ERP, and other business software, and support master's and PhD students with technical research and writing guidance.
          </p>
        </div>

        {/* Story Beats Section */}
        <div className="scroll-cinematic-hero__beats" aria-hidden="true">
          {STORY_BEATS.map((beat, idx) => (
            <article
              key={beat.title}
              ref={(el) => { beatRefs.current[idx] = el; }}
              className="scroll-cinematic-hero__beat"
              style={{ opacity: 0, visibility: "hidden" }}
            >
              <p className="scroll-cinematic-hero__beat-eyebrow">{beat.eyebrow}</p>
              <h2 className="scroll-cinematic-hero__beat-title">{beat.title}</h2>
              <p className="scroll-cinematic-hero__beat-body">{beat.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
