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
  const [progress, setProgress] = useState(0);
  const [activeFrame, setActiveFrame] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const imageCacheRef = useRef(globalFrameCache);
  const pendingFrameRef = useRef(0);
  const imgRef = useRef(null);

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

    // Load a frame on demand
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

    // Preload a sliding window around the current frame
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
      const section = document.getElementById("avien-identity-sequence");
      if (!section) {
        rafId = 0;
        return;
      }

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
      const nextProgress = clamp(-rect.top / scrollable);
      const nextFrame = Math.min(
        FRAME_COUNT - 1,
        Math.round(nextProgress * (FRAME_COUNT - 1))
      );
      pendingFrameRef.current = nextFrame;

      preloadNear(nextFrame);

      setProgress((prev) =>
        Math.abs(prev - nextProgress) > 0.001 ? nextProgress : prev
      );

      setActiveFrame(nextFrame);
      if (imgRef.current) {
        const nextSrc = currentFrameSrc(nextFrame);
        if (!imgRef.current.src.endsWith(nextSrc)) {
          imgRef.current.src = nextSrc;
        }
      }

      rafId = 0;
    };

    const requestUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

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

  const introOpacity = isMobile ? Math.max(0, 1 - progress * 4.2) : 1;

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
            src={currentFrameSrc(activeFrame)}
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
          className="scroll-cinematic-hero__left-intro"
          style={{
            opacity: introOpacity,
            pointerEvents: isMobile && progress > 0.18 ? "none" : "auto",
          }}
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
          {STORY_BEATS.map((beat) => {
            const visibility = sceneVisibility(progress, beat.start, beat.end);
            if (visibility <= 0) return null;

            const yShift = (1 - visibility) * 20;

            return (
              <article
                key={beat.title}
                className="scroll-cinematic-hero__beat"
                style={{
                  opacity: visibility,
                  transform: `translate3d(0, ${yShift}px, 0)`,
                }}
              >
                <p className="scroll-cinematic-hero__beat-eyebrow">{beat.eyebrow}</p>
                <h2 className="scroll-cinematic-hero__beat-title">{beat.title}</h2>
                <p className="scroll-cinematic-hero__beat-body">{beat.body}</p>
              </article>
            );
          })}
        </div>

        {/* Right Vertical Scroll Progress Rail */}
        <div className="scroll-cinematic-hero__progress-rail" aria-hidden="true">
          <i style={{ transform: `scaleY(${Math.max(progress, 0.02)})` }} />
        </div>
      </div>
    </section>
  );
}
