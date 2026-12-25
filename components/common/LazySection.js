import React, { useState, useEffect, useRef } from "react";

/**
 * LazySection - Amazon / Flipkart style progressive scroll loader
 * Defers rendering and asset downloading of below-the-fold sections until
 * the user scrolls near them (using IntersectionObserver with 300px lookahead).
 */
const LazySection = ({ children, minHeight = "400px", className = "", rootMargin = "300px 0px" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    // If IntersectionObserver is not supported, render immediately
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin,
        threshold: 0.01,
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [rootMargin]);

  return (
    <div
      ref={containerRef}
      className={`lazy-section-wrapper ${className}`}
      style={{ minHeight: isVisible ? "auto" : minHeight }}
    >
      {isVisible ? (
        children
      ) : (
        <div
          className="lazy-section-skeleton"
          style={{ minHeight, width: "100%", opacity: 0 }}
          aria-hidden="true"
        />
      )}
    </div>
  );
};

export default LazySection;
