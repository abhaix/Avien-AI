"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const SERVICES_DATA = [
  {
    id: "001",
    num: "(001)",
    title: "Custom CRM & ERP Software",
    desc: "We scope and build custom CRM, ERP, and internal business systems around your workflows, users, data, and integrations.",
    imgSrc: "/images/service-custom-crm-erp.webp",
  },
  {
    id: "002",
    num: "(002)",
    title: "Research Paper Support",
    desc: "We support master's and PhD students with research consultation, technical implementation, data analysis, draft review, and formatting. Students remain the authors.",
    imgSrc: "/images/service-research-support.webp",
  },
  {
    id: "003",
    num: "(003)",
    title: "Web Application Development",
    desc: "We develop web applications and digital systems tailored to specific product and business requirements.",
    imgSrc: "/images/service-web-app-development.webp",
  },
  {
    id: "004",
    num: "(004)",
    title: "AI Solutions & Workflow Automation",
    desc: "We plan practical AI systems, document search, and automated workflows for business requirements.",
    imgSrc: "/images/service-ai-automation.webp",
  },
  {
    id: "005",
    num: "(005)",
    title: "Digital Marketing & Performance Growth",
    desc: "We support search visibility, campaign planning, and conversion improvements to help businesses reach relevant customers.",
    imgSrc: "/images/service-digital-marketing.webp",
  },
  {
    id: "006",
    num: "(006)",
    title: "E-Commerce Engineering",
    desc: "We build online stores, subscription platforms, and payment or inventory integrations around commerce requirements.",
    imgSrc: "/images/service-ecommerce.webp",
  },
  {
    id: "007",
    num: "(007)",
    title: "Branding & Visual Identity",
    desc: "We create visual identity systems and digital design assets for businesses that need a consistent brand presentation.",
    imgSrc: "/images/service-brand-identity.webp",
  },
];

export default function Expertise() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);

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

    const handleScroll = () => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const scrollableHeight = el.offsetHeight - window.innerHeight;
      if (scrollableHeight <= 0) return;

      const rawProgress = -rect.top / scrollableHeight;
      const clampedProgress = Math.min(1, Math.max(0, rawProgress));

      const index = Math.min(
        SERVICES_DATA.length - 1,
        Math.floor(clampedProgress * SERVICES_DATA.length)
      );

      setActiveIndex((prev) => (prev !== index ? index : prev));
      rafId = 0;
    };

    const requestUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(handleScroll);
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const currentService = SERVICES_DATA[activeIndex];
  const sectionHeight = isMobile ? "300vh" : "420vh";

  return (
    <section
      ref={containerRef}
      id="services-scroll-section"
      className="services-section"
      style={{ height: sectionHeight }}
    >
      <div className="services-section__sticky">
        {/* Header Bar */}
        <div className="services-section__header">
          <div className="services-section__header-left">
            <span className="services-section__tag">(Services)</span>
            <span className="services-section__dot">•</span>
            <span className="services-section__counter">
              0{activeIndex + 1} / 0{SERVICES_DATA.length}
            </span>
          </div>

          <div className="services-section__header-right">
            <Link href="/services" className="services-section__cta-btn">
              Get started
            </Link>
          </div>
        </div>

        {/* Main Content Area: Left List + Center Line (Laptop) + Right Card */}
        <div className="services-section__content">
          {/* Left Column: Full List of Services (Active item lights up on scroll) */}
          <div className="services-section__left">
            <div className="services-section__intro">
              <span className="services-section__eyebrow">WHAT WE DO</span>
              <h2>Technology and research, built around your goals.</h2>
            </div>
            <div className="services-section__list">
              {SERVICES_DATA.map((service, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={service.id}
                    className={`services-section__item ${
                      isActive ? "is-active" : ""
                    }`}
                    onClick={() => setActiveIndex(index)}
                  >
                    <span className="services-section__num">{service.num}</span>
                    <h3 className="services-section__title">{service.title}</h3>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center Vertical Divider Line with Dot (Laptop) */}
          <div className="services-section__divider">
            <div className="services-section__divider-line" />
            <div
              className="services-section__divider-dot"
              style={{
                top: `${((activeIndex + 0.5) / SERVICES_DATA.length) * 100}%`,
              }}
            />
          </div>

          {/* Right Column (Laptop) / Below List (Mobile): Animated Card */}
          <div className="services-section__right">
            <div className="services-section__card-wrap">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentService.id}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="services-section__card"
                >
                  <div className="services-section__img-box">
                    <img
                      src={currentService.imgSrc}
                      alt={currentService.title}
                      className="services-section__img"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <p className="services-section__desc">
                    {currentService.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
