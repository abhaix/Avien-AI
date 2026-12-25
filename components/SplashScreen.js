"use client";

import React, { useState, useEffect, useRef } from "react";
import { FRAME_COUNT, currentFrameSrc, globalFrameCache } from "@/lib/frameCache";

export default function SplashScreen({ onComplete }) {
  const [percent, setPercent] = useState(0);
  const [statusMessage, setStatusMessage] = useState("INITIALIZING NEURAL RUNTIME...");
  const [isExiting, setIsExiting] = useState(false);
  const [isMounted, setIsMounted] = useState(true);

  const targetProgressRef = useRef(0);
  const displayProgressRef = useRef(0);
  const hasFinishedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      if (window.sessionStorage.getItem("avien_splash_seen") === "1") {
        setIsMounted(false);
        if (onComplete) onComplete();
        return;
      }
    } catch {}

    // Lock page scrolling while splash screen is active
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let loadedCount = 0;
    const totalFrames = FRAME_COUNT;
    let animFrameId = 0;
    let fallbackTimer = null;

    // Smooth progress interpolation loop
    const updateProgressLoop = () => {
      if (displayProgressRef.current < targetProgressRef.current) {
        // Accelerate smoothly towards target
        const diff = targetProgressRef.current - displayProgressRef.current;
        const step = Math.max(0.5, diff * 0.12);
        displayProgressRef.current = Math.min(
          targetProgressRef.current,
          displayProgressRef.current + step
        );
        const currentInt = Math.floor(displayProgressRef.current);
        setPercent(currentInt);

        // Update status text based on progress milestone
        if (currentInt < 30) {
          setStatusMessage("INITIALIZING NEURAL RUNTIME...");
        } else if (currentInt < 70) {
          setStatusMessage("PRELOADING CINEMATIC FRAMES...");
        } else if (currentInt < 95) {
          setStatusMessage("CACHING HIGH-RESOLUTION ASSETS...");
        } else if (currentInt < 100) {
          setStatusMessage("OPTIMIZING HARDWARE COMPOSITOR...");
        }
      }

      // Check if target reached 100% and display matched
      if (
        targetProgressRef.current >= 100 &&
        displayProgressRef.current >= 99.5 &&
        !hasFinishedRef.current
      ) {
        hasFinishedRef.current = true;
        setPercent(100);
        setStatusMessage("SYSTEM OPERATIONAL");

        // Brief hold at 100% before smooth cinematic fadeout
        setTimeout(() => {
          try {
            window.sessionStorage.setItem("avien_splash_seen", "1");
          } catch {}
          setIsExiting(true);
          document.body.style.overflow = originalOverflow;
          if (onComplete) onComplete();

          // Unmount from DOM after CSS transition finishes
          setTimeout(() => {
            setIsMounted(false);
          }, 750);
        }, 320);

        return;
      }

      animFrameId = requestAnimationFrame(updateProgressLoop);
    };

    animFrameId = requestAnimationFrame(updateProgressLoop);

    // Preload all 240 frames in parallel batches with concurrency control
    const CONCURRENCY = 16;
    let nextIndexToLoad = 0;

    const loadSingleFrame = (idx) => {
      return new Promise((resolve) => {
        if (globalFrameCache[idx]) {
          resolve();
          return;
        }

        const src = currentFrameSrc(idx);
        const img = new window.Image();
        img.decoding = "async";
        img.src = src;

        const onDone = () => {
          globalFrameCache[idx] = img;
          resolve();
        };

        img.onload = onDone;
        img.onerror = onDone;
      });
    };

    const runWorker = async () => {
      while (nextIndexToLoad < totalFrames) {
        const currentIdx = nextIndexToLoad++;
        await loadSingleFrame(currentIdx);
        loadedCount++;
        const rawPercent = Math.min(100, Math.round((loadedCount / totalFrames) * 100));
        targetProgressRef.current = rawPercent;
      }
    };

    // Spawn concurrent preloader workers
    const workers = [];
    for (let i = 0; i < CONCURRENCY; i++) {
      workers.push(runWorker());
    }

    // Safety fallback: Ensure splash screen never hangs permanently
    fallbackTimer = setTimeout(() => {
      targetProgressRef.current = 100;
    }, 4500);

    return () => {
      if (animFrameId) cancelAnimationFrame(animFrameId);
      if (fallbackTimer) clearTimeout(fallbackTimer);
      document.body.style.overflow = originalOverflow;
    };
  }, [onComplete]);

  if (!isMounted) return null;

  return (
    <div
      className={`avien-splash-screen ${isExiting ? "is-hidden" : ""}`}
      aria-label="Loading Avien AI"
      role="status"
    >
      {/* Ambient Radial Cyber Glow */}
      <div className="splash-ambient-glow" />

      {/* Cyber Grid Lines */}
      <div className="splash-grid-lines" />

      {/* Corner Tactical Alignment Markers */}
      <span className="splash-corner-marker top-left">+ SYS // 01</span>
      <span className="splash-corner-marker top-right">LOC // NYC</span>
      <span className="splash-corner-marker bottom-left">+ 240 FPS READY</span>
      <span className="splash-corner-marker bottom-right">AVIEN.AI™</span>

      {/* Central Interactive Preloader Content */}
      <div className="splash-content">
        {/* Glowing Geometric Brand Symbol */}
        <div className="splash-logo-symbol">
          <div className="splash-symbol-ring" />
          <img
            src="/images/logo_symbol.webp"
            alt="Avien AI Logo"
            className="splash-symbol-img"
          />
        </div>

        {/* Brand Identity Headline */}
        <p className="splash-brand-title">AVIEN AI</p>
        <p className="splash-brand-sub">Neural Systems &amp; Autonomous AI</p>

        {/* Progress Preloader Bar Module */}
        <div className="splash-progress-module">
          <div className="splash-progress-track">
            <div
              className="splash-progress-bar"
              style={{ width: `${percent}%` }}
            />
          </div>

          <div className="splash-meta-row">
            <span className="splash-status-text">
              <span className="splash-pulse-dot" />
              {statusMessage}
            </span>
            <span className="splash-percent-text">{percent}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
