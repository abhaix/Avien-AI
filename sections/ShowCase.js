import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiGlobeAlt,
  HiLightningBolt,
  HiTerminal,
  HiX,
  HiChevronDown,
} from "react-icons/hi";
import { HiArrowUpRight } from "react-icons/hi2";

const TechSpecsModal = dynamic(() => import("@/components/TechSpecsModal"), {
  ssr: false,
});

const SHOWCASE_PROJECTS = [
  {
    id: "khodiyar-theta",
    num: "01",
    title: "Khodiyar Theta",
    displayName: "Khodiyar",
    client: "Khodiyar Industrial Solutions",
    year: "2024",
    category: "Industrial & Precision",
    categorySlug: "industrial",
    cover: "/images/khodiyar_cover.webp",
    chip: "/images/cyber_chip_1.webp",
    link: "https://khodiyar-theta.vercel.app/index.html",
    domain: "khodiyar-theta.vercel.app",
    tagline: "Industrial Machinery & Precision Engineering Web Platform",
    description:
      "High-precision digital presence engineered for heavy manufacturing, featuring interactive machinery catalogs and responsive quotation inquiry workflows.",
    impact: "3.4x Quotation Pipeline Growth",
    stack: ["HTML5", "Modern SCSS", "JavaScript", "Vercel Edge"],
    accentColor: "#38bdf8",
    tiltAngle: "-5deg",
    prevName: "Parul University",
    nextName: "Trading Terminal",
  },
  {
    id: "trading-demo",
    num: "02",
    title: "Trading Terminal",
    displayName: "Trading Demo",
    client: "Fintech Alpha Labs",
    year: "2024",
    category: "Fintech & SaaS",
    categorySlug: "fintech",
    cover: "/images/trading-demo_cover.webp",
    chip: "/images/cyber_chip_3.webp",
    link: "https://trading-demo-website.vercel.app/",
    domain: "trading-demo-website.vercel.app",
    tagline: "Algorithmic Market Analytics & Real-Time Trading Interface",
    description:
      "Interactive dark-mode trading interface featuring real-time price action, candlestick telemetry, order book simulation, and ultra-low latency responsiveness.",
    impact: "< 50ms Real-Time Chart Telemetry",
    stack: ["React", "Next.js", "Chart.js", "Tailwind CSS"],
    accentColor: "#10b981",
    tiltAngle: "5deg",
    prevName: "Khodiyar Theta",
    nextName: "Startup Launchpad",
  },
  {
    id: "startup-launch",
    num: "03",
    title: "Startup Launchpad",
    displayName: "Launchpad",
    client: "Venture Launchpad",
    year: "2024",
    category: "Fintech & SaaS",
    categorySlug: "fintech",
    cover: "/images/startup-launch_cover.webp",
    chip: "/images/cyber_chip_4.webp",
    link: "https://startup-launch-page.vercel.app/",
    domain: "startup-launch-page.vercel.app",
    tagline: "High-Conversion SaaS Launch & Beta Waitlist Ecosystem",
    description:
      "Conversion-optimized landing architecture engineered with interactive feature visualizers, dynamic onboarding flows, and automated lead capture.",
    impact: "42% Waitlist Conversion Rate",
    stack: ["Next.js", "Framer Motion", "Tailwind CSS", "Supabase"],
    accentColor: "#8b5cf6",
    tiltAngle: "-4deg",
    prevName: "Trading Terminal",
    nextName: "Cheese Atelier",
  },
  {
    id: "cheese-atelier",
    num: "04",
    title: "The Cheese Atelier",
    displayName: "Cheese Atelier",
    client: "The Cheese Atelier Gourmet",
    year: "2025",
    category: "Luxury E-Commerce",
    categorySlug: "commerce",
    cover: "/images/thecheeseatelier.webp",
    chip: "/images/cyber_chip_1.webp",
    link: "https://thecheeseatelier.com/",
    domain: "thecheeseatelier.com",
    tagline: "Artisanal Culinary Brand & Digital Storefront",
    description:
      "Luxury digital storefront celebrating gourmet gastronomic collections with sensory storytelling, fluid product lookbooks, and frictionless checkout.",
    impact: "+280% Average Order Value",
    stack: ["Shopify Plus", "Liquid", "Custom CSS", "Payment API"],
    accentColor: "#f59e0b",
    tiltAngle: "5deg",
    prevName: "Startup Launchpad",
    nextName: "Casa Botanical",
  },
  {
    id: "casa-botanical",
    num: "05",
    title: "Casa Botanical",
    displayName: "Casa Botanical",
    client: "Casa Botanical Living",
    year: "2025",
    category: "Luxury E-Commerce",
    categorySlug: "commerce",
    cover: "/images/Casa_botanical.webp",
    chip: "/images/cyber_chip_3.webp",
    link: "https://www.casabotanical.com/",
    domain: "casabotanical.com",
    tagline: "Botanical Living & Curated Greenery Lifestyle Store",
    description:
      "Earthy, minimalist lifestyle e-commerce experience featuring species care visualizers, custom plant bundles, and automated shipping synchronization.",
    impact: "99.9% Checkout Reliability",
    stack: ["Headless Commerce", "React", "Next.js", "Stripe API"],
    accentColor: "#10b981",
    tiltAngle: "-6deg",
    prevName: "Cheese Atelier",
    nextName: "Devas Athletics",
  },
  {
    id: "devas-gym",
    num: "06",
    title: "Devas Athletics",
    displayName: "Devas Gym",
    client: "Devas High-Performance Gym",
    year: "2025",
    category: "Athletics & Education",
    categorySlug: "health",
    cover: "/images/devasgym_cover.webp",
    chip: "/images/cyber_chip_4.webp",
    link: "https://gym-demo-delta.vercel.app/devasgym.html",
    domain: "gym-demo-delta.vercel.app/devasgym",
    tagline: "High-Energy Athletic Training & Member Portal",
    description:
      "Punchy, high-contrast dark aesthetic showcasing elite training regimes, trainer bios, class schedules, and streamlined membership signups.",
    impact: "+190% Monthly Signups",
    stack: ["HTML5", "Modern CSS", "JavaScript", "Responsive UI"],
    accentColor: "#ef4444",
    tiltAngle: "4deg",
    prevName: "Casa Botanical",
    nextName: "Fitness One",
  },
  {
    id: "fitness-one",
    num: "07",
    title: "Fitness One Club",
    displayName: "Fitness One",
    client: "Fitness One Wellness",
    year: "2025",
    category: "Athletics & Education",
    categorySlug: "health",
    cover: "/images/fitnessone_cover.webp",
    chip: "/images/cyber_chip_1.webp",
    link: "https://gym-demo-delta.vercel.app/fitnessone.html",
    domain: "gym-demo-delta.vercel.app/fitnessone",
    tagline: "Personalized Fitness & Wellness Booking Platform",
    description:
      "Vibrant holistic wellness portal designed for seamless personal training bookings, facility tours, and customized workout program registration.",
    impact: "Zero Drop-off Booking Funnel",
    stack: ["HTML5", "SCSS", "JavaScript", "Performance UI"],
    accentColor: "#06b6d4",
    tiltAngle: "-5deg",
    prevName: "Devas Athletics",
    nextName: "Parul University",
  },
  {
    id: "parul-university",
    num: "08",
    title: "Parul University",
    displayName: "Parul Portal",
    client: "Parul University Digital",
    year: "2025",
    category: "Athletics & Education",
    categorySlug: "health",
    cover: "/images/parul_cover.webp",
    chip: "/images/cyber_chip_3.webp",
    link: "https://paruluniversityacin-eta.vercel.app/",
    domain: "paruluniversityacin-eta.vercel.app",
    tagline: "Academic Degree Directory & Student Experience",
    description:
      "Modernized university academic portal providing streamlined degree discovery, research publications access, and prospective student admissions funnels.",
    impact: "50K+ Monthly Prospective Visits",
    stack: ["React", "Next.js", "Tailwind CSS", "API Routing"],
    accentColor: "#3b82f6",
    tiltAngle: "5deg",
    prevName: "Fitness One",
    nextName: "Startech",
  },
  {
    id: "startech-engineers",
    num: "09",
    title: "Startech Engineers",
    displayName: "Startech",
    client: "Startech Heavy Engineering",
    year: "2025",
    category: "Industrial & Precision",
    categorySlug: "industrial",
    cover: "/images/startechengineers_cover.webp",
    chip: "/images/cyber_chip_4.webp",
    link: "https://startechengineers.vercel.app/",
    domain: "startechengineers.vercel.app",
    tagline: "Heavy Engineering & Precision Fabrication B2B Hub",
    description:
      "B2B industrial showcase detailing CNC tolerances, precision manufacturing machinery, ISO standards, and rapid quotation inquiry workflows.",
    impact: "ISO-Grade B2B Lead Engine",
    stack: ["HTML5", "Modern CSS", "JavaScript", "Vercel Hosting"],
    accentColor: "#f97316",
    tiltAngle: "-4deg",
    prevName: "Parul University",
    nextName: "Venture Corp",
  },
  {
    id: "company-portfolio",
    num: "10",
    title: "Corporate Venture",
    displayName: "Venture Corp",
    client: "Global Capital & Ventures",
    year: "2025",
    category: "Fintech & SaaS",
    categorySlug: "fintech",
    cover: "/images/company-portfolio_cover.webp",
    chip: "/images/cyber_chip_1.webp",
    link: "https://company-portfolio-one-omega.vercel.app/",
    domain: "company-portfolio-one-omega.vercel.app",
    tagline: "Executive Investment & Enterprise Portfolio",
    description:
      "Authoritative corporate presence communicating multi-sector investments, portfolio company directories, and executive leadership profiles.",
    impact: "Cross-Border Investor Inquiries",
    stack: ["React", "Next.js", "Framer Motion", "Tailwind CSS"],
    accentColor: "#a855f7",
    tiltAngle: "4deg",
    prevName: "Startech",
    nextName: "AGCS",
  },
  {
    id: "agcs-consulting",
    num: "11",
    title: "Abhijeet Gopal Consulting",
    displayName: "AGCS",
    client: "Abhijeet Gopal Consulting Services",
    year: "2026",
    category: "Fintech & SaaS",
    categorySlug: "fintech",
    cover: "/images/agcs_cover.webp",
    chip: "/images/cyber_chip_3.webp",
    link: "https://www.abhijeetgopalconsultingservices.com/",
    domain: "abhijeetgopalconsultingservices.com",
    tagline: "Execution-Led Strategy & Operations Advisory Platform",
    description:
      "Executive consulting platform built for India-focused businesses, presenting operational transformation capabilities, methodology, leadership, and client engagement workflows.",
    impact: "Executive Strategy & Advisory Hub",
    stack: ["Next.js", "React", "Modern CSS", "Responsive UI"],
    accentColor: "#38bdf8",
    tiltAngle: "-5deg",
    prevName: "Venture Corp",
    nextName: "Aranya Seva",
  },
  {
    id: "aranya-seva",
    num: "12",
    title: "Aranya Seva",
    displayName: "Aranya Seva",
    client: "Aranya Seva",
    year: "2026",
    category: "Industrial & Precision",
    categorySlug: "industrial",
    cover: "/images/aranyaseva_cover.webp",
    chip: "/images/cyber_chip_4.webp",
    link: "https://aranyaseva.com/",
    domain: "aranyaseva.com",
    tagline: "Science-Backed Sustainable Agriculture & Land Development",
    description:
      "End-to-end plantation and land development web platform integrating botanical data, proposal flows, and multi-crop estimator tools for farms, estates, and campuses.",
    impact: "Plantation Proposals & Land Estimator",
    stack: ["Next.js", "React", "Interactive Estimator", "Responsive UI"],
    accentColor: "#10b981",
    tiltAngle: "5deg",
    prevName: "AGCS",
    nextName: "FindMyConsole",
  },
  {
    id: "findmyconsole",
    num: "13",
    title: "FindMyConsole",
    displayName: "FindMyConsole",
    client: "FindMyConsole",
    year: "2026",
    category: "Fintech & SaaS",
    categorySlug: "fintech",
    cover: "/images/findmyconsole_cover.webp",
    chip: "/images/cyber_chip_1.webp",
    link: "https://findmyconsole.vercel.app/",
    domain: "findmyconsole.vercel.app",
    tagline: "Real-Time Gaming Cafe & Rig Availability Platform",
    description:
      "Live gaming arena discovery platform featuring walk-in rig availability, RTX 40-series and PS5 hardware specs, owner portal controls, and instant session reservations.",
    impact: "Live Arena Radar & Owner Portal",
    stack: ["Next.js", "React", "Real-Time State", "Vercel"],
    accentColor: "#06b6d4",
    tiltAngle: "-4deg",
    prevName: "Aranya Seva",
    nextName: "Matcha Monk",
  },
  {
    id: "matcha-monk",
    num: "14",
    title: "Matcha Monk",
    displayName: "Matcha Monk",
    client: "Matcha Monk",
    year: "2026",
    category: "Luxury E-Commerce",
    categorySlug: "commerce",
    cover: "/images/matchamonk_cover.webp",
    chip: "/images/cyber_chip_3.webp",
    link: "https://matcha-monk-ivory.vercel.app/",
    domain: "matcha-monk-ivory.vercel.app",
    tagline: "First-Harvest Ceremonial Japanese Matcha Storefront",
    description:
      "Editorial direct-to-consumer storefront for Kagoshima ceremonial matcha featuring product bundles, subscription options, preparation guides, and cart checkout.",
    impact: "D2C Storefront & Subscriptions",
    stack: ["Next.js", "React", "E-Commerce UI", "Vercel"],
    accentColor: "#22c55e",
    tiltAngle: "4deg",
    prevName: "FindMyConsole",
    nextName: "Khodiyar",
  },
];

const CATEGORIES = [
  { label: "All Works", slug: "all", count: 14 },
  { label: "Industrial & Precision", slug: "industrial", count: 3 },
  { label: "Fintech & SaaS", slug: "fintech", count: 5 },
  { label: "Luxury Commerce", slug: "commerce", count: 3 },
  { label: "Athletics & Education", slug: "health", count: 3 },
];

const ShowCase = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeVisibleId, setActiveVisibleId] = useState(SHOWCASE_PROJECTS[0].id);
  const [selectedSpecsProject, setSelectedSpecsProject] = useState(null);

  const cardRefs = useRef({});

  const filteredProjects = useMemo(
    () =>
      activeCategory === "all"
        ? SHOWCASE_PROJECTS
        : SHOWCASE_PROJECTS.filter((p) => p.categorySlug === activeCategory),
    [activeCategory]
  );

  // Track active card while scrolling (Lenis + native fallback)
  useEffect(() => {
    let rafId = 0;
    let boundLenis = null;

    const handleScroll = (scrollOverride) => {
      rafId = 0;
      const baseScroll =
        typeof scrollOverride === "number"
          ? scrollOverride
          : window.__lenis?.scroll ?? window.scrollY;
      const scrollPos = baseScroll + window.innerHeight * 0.4;
      for (let i = filteredProjects.length - 1; i >= 0; i--) {
        const item = filteredProjects[i];
        const el = cardRefs.current[item.id];
        if (el && el.offsetTop <= scrollPos) {
          setActiveVisibleId((prev) => (prev === item.id ? prev : item.id));
          break;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(() => handleScroll());
    };

    const onLenisScroll = ({ scroll }) => {
      handleScroll(scroll);
    };

    const attachLenis = () => {
      const lenis = window.__lenis;
      if (lenis && lenis !== boundLenis) {
        if (boundLenis) boundLenis.off("scroll", onLenisScroll);
        boundLenis = lenis;
        boundLenis.on("scroll", onLenisScroll);
      }
    };

    attachLenis();
    window.addEventListener("lenis-ready", attachLenis);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("lenis-ready", attachLenis);
      window.removeEventListener("scroll", onScroll);
      if (boundLenis) boundLenis.off("scroll", onLenisScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [filteredProjects]);

  const scrollToCard = (id) => {
    const el = cardRefs.current[id];
    if (el) {
      const top = el.offsetTop - 95;
      if (typeof window !== "undefined" && window.__lenis) {
        window.__lenis.scrollTo(top);
      } else {
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <section className="scroll-stacking-showcase">
      {/* Dynamic Ambient Background Grid */}
      <div className="stacking-bg-grid" />

      {/* =================================================================
          1. FULL-BLEED HERO INTRODUCTION (HARMONIZED WITH WHO WE ARE SECTION)
          ================================================================= */}
      <div className="stacking-hero-billboard">
        <div className="hero-status-pill">
          <span className="pulsing-cyan-dot" />
          <span className="pill-mono-text">
            SCROLL-DRIVEN PRODUCTION ARCHIVE // 2024 &mdash; 2026
          </span>
        </div>

        <h1 className="hero-monumental-title">
          Crafted for Distinction.
          <span className="hero-subtitle-line">Engineered for Global Scale.</span>
        </h1>

        <p className="hero-subtext">
          A scroll-driven exhibition of verified digital flagships, high-throughput trading terminals,
          and custom intelligent ecosystems engineered by Avien AI.
        </p>

        {/* Scroll Cue Indicator */}
        <div className="scroll-cue">
          <span>SCROLL TO EXPLORE WORKS</span>
          <HiChevronDown className="scroll-down-arrow" />
        </div>
      </div>

      {/* =================================================================
          2. STICKY QUICK-ROSTER & CATEGORY NAVIGATOR (ALIGNED WITH MAIN NAVBAR)
          ================================================================= */}
      <div className="stacking-sticky-nav">
        <div className="container">
          <div className="nav-pills-row">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  onClick={() => {
                    setActiveCategory(cat.slug);
                    if (typeof window !== "undefined" && window.__lenis) {
                      window.__lenis.scrollTo(350);
                    } else {
                      window.scrollTo({ top: 350, behavior: "smooth" });
                    }
                  }}
                  className={`category-nav-btn ${isActive ? "active" : ""}`}
                >
                  <span className="cat-label">{cat.label}</span>
                  <span className="cat-count">({cat.count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* =================================================================
          3. FULL-BLEED STICKY STACKING CARDS DECK (INSPIRED BY BOTH EXAMPLES)
             - Stacks on scroll with curved top corners (Image 5)
             - Kinetic giant typography + floating 3D tilted screen + cyber token (Images 1-4)
             - NO boxy card containers!
          ================================================================= */}
      <div className="stacking-cards-deck">
        {filteredProjects.map((project, index) => {
          const isCurrentActive = activeVisibleId === project.id;

          return (
            <div
              key={project.id}
              ref={(el) => (cardRefs.current[project.id] = el)}
              id={`project-${project.id}`}
              className={`stacking-card-stage ${isCurrentActive ? "is-focused" : ""}`}
              style={{
                // Sticky stacking offset: stays pinned so the next card stacks smoothly on top
                zIndex: index + 10,
              }}
            >
              {/* Dynamic Glow Aura inside card */}
              <div
                className="card-internal-glow"
                style={{
                  background: `radial-gradient(ellipse at 70% 35%, ${project.accentColor}25 0%, rgba(6, 8, 14, 0) 70%)`,
                }}
              />

              {/* Card Top HUD Status Line */}
              <div className="card-top-hud">
                <div className="hud-project-ref">
                  <span
                    className="hud-accent-dot"
                    style={{ backgroundColor: project.accentColor }}
                  />
                  <span className="hud-code-title">
                    AVIEN // {project.category.toUpperCase()} // PROD-DEPLOYMENT
                  </span>
                </div>

                <div className="hud-index-badge">
                  <span className="hud-current-num">{project.num}</span>
                  <span className="hud-divider">/</span>
                  <span className="hud-total-num">
                    {String(filteredProjects.length).padStart(2, "0")}
                  </span>
                </div>
              </div>

              {/* Card Main Stage: Kinetic Typography (Left) + 3D Angled Screen & Token (Right) */}
              <div className="card-kinetic-stage">
                {/* LEFT: GIANT KINETIC TYPOGRAPHY WITH GHOSTED TITLES (FROM IMAGES 1-4) */}
                <div className="stage-typographic-col">
                  {/* Ghosted Previous Project Name */}
                  <div className="ghost-stream-prev">
                    <span>{project.prevName}</span>
                  </div>

                  {/* ACTIVE GIANT BOLD TITLE */}
                  <div className="active-monumental-title">
                    <span
                      className="active-indicator-bar"
                      style={{ backgroundColor: project.accentColor }}
                    />
                    <h2 className="title-text">{project.displayName || project.title}</h2>
                  </div>

                  {/* Ghosted Next Project Name */}
                  <div className="ghost-stream-next">
                    <span>{project.nextName}</span>
                  </div>

                  {/* Architectural Tagline */}
                  <p className="project-tagline-text">{project.tagline}</p>

                  {/* Minimalist Corner Metadata (matching Images 1, 2, 4) */}
                  <div className="stage-metadata-strip">
                    <div className="meta-capsule">
                      <span className="capsule-label">YEAR</span>
                      <strong className="capsule-val">{project.year}</strong>
                    </div>

                    <div className="meta-capsule">
                      <span className="capsule-label">SECTOR</span>
                      <strong className="capsule-val">{project.category}</strong>
                    </div>

                    <div className="meta-capsule">
                      <span className="capsule-label">KEY IMPACT</span>
                      <strong className="capsule-val impact-highlight">
                        {project.impact}
                      </strong>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="stage-actions-cluster">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="launch-live-site-btn"
                    >
                      <span>LAUNCH PRODUCTION SITE</span>
                      <HiArrowUpRight className="icon" />
                    </a>

                    <button
                      onClick={() => setSelectedSpecsProject(project)}
                      className="view-specs-btn"
                    >
                      <HiTerminal className="icon" />
                      <span>TECH SPECS</span>
                    </button>
                  </div>
                </div>

                {/* RIGHT: FLOATING 3D ANGLED SCREEN & CYBER KEYCHAIN TOKEN (FROM IMAGES 1-4) */}
                <div className="stage-visual-col">
                  {/* The Angled Screen Device (Image 2) */}
                  <div
                    className="angled-device-viewport"
                    style={{
                      transform: `perspective(1200px) rotateY(-8deg) rotateX(4deg) rotateZ(${project.tiltAngle})`,
                    }}
                  >
                    {/* macOS Browser Chrome */}
                    <div className="device-browser-chrome">
                      <div className="chrome-traffic-dots">
                        <span className="dot red" />
                        <span className="dot yellow" />
                        <span className="dot green" />
                      </div>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="chrome-domain-pill"
                        title="Open live site"
                      >
                        <HiGlobeAlt className="icon" />
                        <span>https://{project.domain}</span>
                      </a>
                      <div className="chrome-live-chip">
                        <span className="dot" />
                        <span>LIVE</span>
                      </div>
                    </div>

                    {/* Screenshot Preview */}
                    <div className="device-screenshot-area">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="screenshot-anchor"
                      >
                        <img
                          src={project.cover}
                          alt={project.title}
                          className="screenshot-img"
                        />
                        <div className="screenshot-hover-glass">
                          <span>OPEN LIVE SITE</span>
                          <HiArrowUpRight className="icon" />
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Strip */}
              <div className="card-bottom-strip">
                <div className="strip-left">
                  <span className="strip-client">
                    CLIENT: <strong>{project.client}</strong>
                  </span>
                </div>
                <div className="strip-right">
                  <div className="strip-tech-stack">
                    {project.stack.map((item, sIdx) => (
                      <span key={sIdx} className="tech-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* =================================================================
          4. ARCHITECTURE & TECH SPECS MODAL (Dynamically Loaded)
          ================================================================= */}
      {selectedSpecsProject && (
        <TechSpecsModal
          project={selectedSpecsProject}
          onClose={() => setSelectedSpecsProject(null)}
        />
      )}
    </section>
  );
};

export default ShowCase;
