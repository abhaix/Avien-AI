"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/router";
import Lenis from "lenis";

const MODAL_AND_INNER_SCROLL_SELECTOR = [
  '[role="dialog"]',
  ".specs-modal-overlay",
  ".scroll-modal-overlay",
  ".booking-modal-backdrop",
  ".video-modal-backdrop",
  ".mobile-nav-overlay",
  ".timezone-dropdown",
  "[data-lenis-prevent]",
].join(", ");

const BACKGROUND_LOCK_SELECTOR = [
  ".specs-modal-overlay",
  ".scroll-modal-overlay",
  ".booking-modal-backdrop",
  ".video-modal-backdrop",
  ".mobile-nav-overlay",
].join(", ");

export default function SmoothScroll() {
  const router = useRouter();
  const lenisRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (router.pathname.startsWith("/admin")) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis = null;
    let observer = null;

    const syncScrollLock = () => {
      if (!lenis) return;
      const bodyLocked = document.body.style.overflow === "hidden";
      const hasModal = Boolean(document.querySelector(BACKGROUND_LOCK_SELECTOR));
      if (bodyLocked || hasModal) {
        lenis.stop();
        document.documentElement.classList.add("lenis-stopped");
      } else {
        document.documentElement.classList.remove("lenis-stopped");
        lenis.start();
      }
    };

    const initLenis = () => {
      if (motionQuery.matches || lenis) return;
      lenis = new Lenis({
        autoRaf: true,
        smoothWheel: true,
        syncTouch: false,
        anchors: true,
        prevent: (node) => Boolean(node?.closest?.(MODAL_AND_INNER_SCROLL_SELECTOR)),
      });
      lenisRef.current = lenis;
      window.__lenis = lenis;
      window.dispatchEvent(new Event("lenis-ready"));

      observer = new MutationObserver(syncScrollLock);
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ["style", "class"],
        childList: true,
        subtree: true,
      });
      syncScrollLock();
    };

    const destroyLenis = () => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      lenisRef.current = null;
      if (window.__lenis) delete window.__lenis;
      document.documentElement.classList.remove("lenis-stopped");
    };

    initLenis();

    const onMotionChange = (e) => {
      if (e.matches) destroyLenis();
      else initLenis();
    };
    motionQuery.addEventListener?.("change", onMotionChange);

    return () => {
      motionQuery.removeEventListener?.("change", onMotionChange);
      destroyLenis();
    };
  }, [router.pathname]);

  // Ensure Next.js client-side route transitions with #hash land on the target element
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hashIndex = router.asPath.indexOf("#");
    if (hashIndex === -1) return;

    const hashId = router.asPath.slice(hashIndex + 1);
    if (!hashId) return;

    const timer = window.setTimeout(() => {
      const target = document.getElementById(decodeURIComponent(hashId));
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -80 });
      } else {
        target.scrollIntoView({ behavior: "auto" });
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, [router.asPath]);

  return null;
}
