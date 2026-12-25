import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { HiOutlineArrowRight, HiOutlineCheck } from "react-icons/hi";
import { HiArrowUpRight } from "react-icons/hi2";

const ServiceInquiryModal = dynamic(
  () => import("@/components/ServiceInquiryModal"),
  { ssr: false }
);

const SERVICES_LIST = [
  {
    id: "custom-business-software",
    num: "01",
    tag: "CUSTOM BUSINESS SOFTWARE",
    title: "Custom CRM, ERP & Business Software",
    subtitle: "Software designed around your workflows, teams, data, and integrations.",
    cover: "/images/e1.webp",
    description:
      "Plan and build business software around the way your company operates. Scope can include CRM workflows, ERP and operations tools, reporting dashboards, internal portals, and integrations with systems your teams already use.",
    deliverables: [
      "Requirements and workflow discovery",
      "CRM, ERP, and internal application planning",
      "Role-based interfaces and business dashboards",
      "API integrations and data flow design",
      "Deployment, documentation, and support planning",
    ],
    timeline: "Defined after discovery",
    page: "/custom-software",
    stack: ["React", "Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL"],
  },
  {
    id: "academic-support",
    num: "02",
    tag: "RESEARCH & ACADEMIA",
    title: "Master's & PhD Research Paper Support",
    subtitle: "Student-led research consultation, technical analysis, editing, and formatting.",
    cover: "/images/e5_academic.webp",
    description:
      "Technical and writing support for postgraduate researchers in AI, machine learning, computer science, and data science. Students remain the authors; support can be scoped around research methods, algorithm implementation, reproducible experiments, analysis, draft review, and formatting.",
    deliverables: [
      "Research question and methodology consultation",
      "Algorithm implementation guidance (Python / MATLAB)",
      "Experiment design, evaluation, and data analysis support",
      "Technical draft review and academic language editing",
      "Thesis and paper formatting guidance",
    ],
    timeline: "Scoped around the research stage",
    page: "/research-support",
    stack: ["Python", "LaTeX", "MATLAB", "PyTorch", "Jupyter Notebooks"],
  },
  {
    id: "web-engineering",
    num: "03",
    tag: "ENGINEERING",
    title: "Web Architecture & Full-Stack Development",
    subtitle: "High-performance web applications, Next.js architecture, & bespoke UI design.",
    cover: "/images/e1.webp",
    description:
      "We design and build web applications tailored to modern product requirements. From SaaS dashboards to portals, engineering can cover frontend architecture, accessible interfaces, API integrations, and deployment planning.",
    deliverables: [
      "Custom Next.js & React frontend architecture",
      "Responsive and accessible UI/UX design",
      "API and backend system integrations",
      "Performance review and optimization",
      "Cloud hosting and infrastructure setup",
    ],
    timeline: "Defined after discovery",
    stack: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL"],
  },
  {
    id: "ai-automation",
    num: "04",
    tag: "ARTIFICIAL INTELLIGENCE",
    title: "AI Solutions & Autonomous Workflows",
    subtitle: "Custom generative AI pipelines, RAG document search, & automated agent workflows.",
    cover: "/images/llm.webp",
    description:
      "Empower your operations with custom AI models, intelligent document retrieval systems (RAG), and automated workflows. We help businesses integrate practical artificial intelligence to eliminate repetitive manual tasks and enhance decision-making.",
    deliverables: [
      "Custom LLM Integration & Fine-Tuning",
      "Retrieval-Augmented Generation (RAG) Systems",
      "Automated Business Workflow Agents",
      "Conversational Chat & Voice AI Interfaces",
      "Secure Data Protection & On-Prem Options",
    ],
    timeline: "Scoped to requirements",
    stack: ["Python", "PyTorch", "LangChain", "OpenAI API", "Pinecone", "FastAPI"],
  },
  {
    id: "digital-marketing",
    num: "05",
    tag: "GROWTH",
    title: "Digital Marketing & Performance Growth",
    subtitle: "Data-driven marketing campaigns, technical SEO, & conversion optimization.",
    cover: "/images/e2.webp",
    description:
      "Grow your brand visibility and user acquisition with structured digital marketing strategies. We combine search engine optimization, performance ad management, and conversion rate optimization to turn visitors into long-term clients.",
    deliverables: [
      "Technical & Content Search Engine Optimization (SEO)",
      "Targeted Ad Campaign Strategy & Management",
      "Social Media Growth & Content Funnels",
      "Conversion Rate Optimization (CRO)",
      "Analytics & Monthly Performance Attribution Reports",
    ],
    timeline: "Scoped to requirements",
    stack: ["Google Analytics 4", "SEMrush", "Meta Ads", "Google Ads", "HubSpot"],
  },
  {
    id: "e-commerce",
    num: "06",
    tag: "COMMERCE",
    title: "E-Commerce Engineering & Digital Stores",
    subtitle: "Custom digital storefronts, subscription platforms, & payment gateway integration.",
    cover: "/images/e3.webp",
    description:
      "Build high-converting online stores with fast checkout flows, automated inventory tracking, and custom payment integrations. We engineer e-commerce solutions built to handle peak traffic without compromising speed.",
    deliverables: [
      "Custom Shopify & Headless E-Commerce Frontends",
      "Secure Payment Gateway & Subscription Setups",
      "Inventory, Shipping, & ERP Automation",
      "Mobile-First Optimized Checkout Flow",
      "Customer Account & Order Analytics",
    ],
    timeline: "Defined after discovery",
    stack: ["Shopify Plus", "WooCommerce", "Next.js", "Stripe API", "Redis"],
  },
  {
    id: "branding-design",
    num: "07",
    tag: "CREATIVE & BRAND",
    title: "Branding & Visual Identity Systems",
    subtitle: "Distinctive brand identity, UI component systems, & visual design assets.",
    cover: "/images/e4.webp",
    description:
      "Establish a strong, cohesive visual presence. We design visual identity systems, modern UI component libraries, digital brand guidelines, and visual graphics that communicate clarity and trust.",
    deliverables: [
      "Brand Identity & Logo Design System",
      "Digital UI Component Libraries & Figma Kits",
      "Visual Assets & Social Media Graphics",
      "Typography & Color Palette Guidelines",
      "Brand Style Vault & Usage Guidelines",
    ],
    timeline: "Defined after discovery",
    stack: ["Figma", "Illustrator", "After Effects", "Photoshop", "Spline"],
  },
];

const CAPABILITY_METRICS = [
  { label: "Project Scoping", val: "Requirements-led" },
  { label: "Delivery Timeline", val: "Defined by scope" },
  { label: "Supported Stacks", val: "Next.js, Python, LLMs" },
  { label: "Project Approach", val: "Scoped to requirements" },
];

const Services = () => {
  const [activeId, setActiveId] = useState(SERVICES_LIST[0].id);
  const [selectedService, setSelectedService] = useState(null);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", phone: "", message: "", budget: "", timeframe: "" });
  const [inquiryError, setInquiryError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const activeTabRef = useRef(null);

  // Real-time 60fps scroll position sync across all devices
  useEffect(() => {
    let rafId = null;

    const handleScroll = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      const targetOffset = 180;

      let currentId = SERVICES_LIST[0].id;
      for (let i = 0; i < SERVICES_LIST.length; i++) {
        const el = document.getElementById(SERVICES_LIST[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= targetOffset) {
            currentId = SERVICES_LIST[i].id;
          }
        }
      }

      setActiveId((prev) => (prev !== currentId ? currentId : prev));
      rafId = null;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(handleScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Smoothly center the active tab horizontally on mobile and tablet as you scroll
  useEffect(() => {
    if (activeTabRef.current && typeof window !== "undefined" && window.innerWidth <= 1024) {
      activeTabRef.current.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeId]);

  const scrollToSection = (id) => {
    setActiveId(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -120;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      if (typeof window !== "undefined" && window.__lenis) {
        window.__lenis.scrollTo(y);
      } else {
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    if (!selectedService || isSubmitting) return;

    setIsSubmitting(true);
    setInquiryError("");
    try {
      const response = await fetch("/api/sendMail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          budget: formState.budget,
          timeframe: formState.timeframe,
          projectDetails: `Service: ${selectedService.title}\nPhone / WhatsApp: ${formState.phone || "Not provided"}\nProject requirements: ${formState.message}`,
        }),
      });

      if (!response.ok) throw new Error("The inquiry could not be sent. Please try again or email aavienai@gmail.com.");

      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", "generate_lead", {
          service_name: selectedService.id,
          form_name: "service_inquiry",
        });
      }

      setInquirySubmitted(true);
      setTimeout(() => {
        setInquirySubmitted(false);
        setSelectedService(null);
        setFormState({ name: "", email: "", phone: "", message: "", budget: "", timeframe: "" });
      }, 4000);
    } catch (error) {
      setInquiryError(error.message || "The inquiry could not be sent. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeIndex = SERVICES_LIST.findIndex((s) => s.id === activeId);

  return (
    <section className="scroll-services-page">
      <div className="scroll-container">
        {/* Editorial Top Header */}
        <div className="scroll-header">
          <div className="scroll-header__meta">
            <span className="scroll-tag">[ SERVICES &amp; CAPABILITIES ]</span>
            <span className="scroll-loc">AVIEN AI AGENCY</span>
          </div>

          <h1 className="scroll-header__title">
            Custom CRM, ERP <br />
            <span className="muted-text">&amp; Research Support.</span>
          </h1>

          <p className="scroll-header__lead">
            We build custom business software for companies and provide technical research and writing support for master's and PhD students.
          </p>

          {/* Minimal Key Metrics Row */}
          <div className="scroll-header__metrics">
            {CAPABILITY_METRICS.map((item, idx) => (
              <div key={idx} className="metric-box">
                <span className="metric-label">{item.label}</span>
                <span className="metric-val">{item.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Sticky Scroll Showcase Layout */}
        <div className="scroll-showcase">
          {/* Sticky Left Sidebar Navigation */}
          <aside className="scroll-sidebar">
            <div className="sticky-track">
              <div className="sticky-track__header">
                <span className="track-label">INDEX / CAPABILITIES</span>
                <span className="track-count">
                  0{activeIndex + 1} / 0{SERVICES_LIST.length}
                </span>
              </div>

              {/* Laser Progress Indicator */}
              <div className="laser-bar">
                <div
                  className="laser-progress"
                  style={{
                    height: `${((activeIndex + 1) / SERVICES_LIST.length) * 100}%`,
                    width: `${((activeIndex + 1) / SERVICES_LIST.length) * 100}%`,
                  }}
                />
              </div>

              {/* Sidebar Menu Items */}
              <nav className="sidebar-menu">
                {SERVICES_LIST.map((service, index) => {
                  const isActive = activeId === service.id;
                  return (
                    <button
                      key={service.id}
                      ref={isActive ? activeTabRef : null}
                      onClick={() => scrollToSection(service.id)}
                      className={`sidebar-item ${isActive ? "active" : ""}`}
                    >
                      <span className="item-num">{service.num}</span>
                      <div className="item-text">
                        <span className="item-title">{service.title}</span>
                        <span className="item-tag">[{service.tag}]</span>
                      </div>
                      {isActive && (
                        <motion.div
                          layoutId="activeDot"
                          className="active-dot"
                          transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        />
                      )}
                    </button>
                  );
                })}
              </nav>

              <div className="sidebar-footer">
                <a href="mailto:aavienai@gmail.com" className="sidebar-contact-btn">
                  <span>Start a Conversation</span>
                  <HiArrowUpRight />
                </a>
              </div>
            </div>
          </aside>

          {/* Right Scrollable Feature Section List */}
          <main className="scroll-content">
            {SERVICES_LIST.map((service) => (
              <motion.article
                key={service.id}
                id={service.id}
                className="scroll-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Background Watermark Number */}
                <div className="card-watermark">{service.num}</div>

                <div className="card-header">
                  <span className="card-tag">[{service.tag}]</span>
                  <h2 className="card-title">{service.title}</h2>
                  <p className="card-subtitle">{service.subtitle}</p>
                </div>

                {/* Media Showcase Banner */}
                <div className="card-media">
                  <img
                    src={service.cover}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="card-media__badge">
                    Est. Timeline: <strong>{service.timeline}</strong>
                  </div>
                </div>

                <div className="card-body">
                  <p className="card-desc">{service.description}</p>
                  {service.id === "academic-support" && (
                    <p className="card-desc">
                      Students remain the authors and are responsible for following their institution's academic integrity requirements.
                    </p>
                  )}

                  {/* Deliverables Checklist */}
                  <div className="deliverables-block">
                    <h4 className="deliverables-title">Key Technical Deliverables:</h4>
                    <ul className="deliverables-list">
                      {service.deliverables.map((item, dIdx) => (
                        <li key={dIdx}>
                          <HiOutlineCheck className="chk" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="tech-block">
                    <span className="tech-label">Stack &amp; Frameworks:</span>
                    <div className="tech-chips">
                      {service.stack.map((stk, sIdx) => (
                        <span key={sIdx} className="stk-chip">
                          {stk}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="card-actions">
                    {service.page && (
                      <Link href={service.page} className="btn-outline">
                        View service details
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        setInquiryError("");
                        setSelectedService(service);
                      }}
                      className="btn-outline"
                    >
                      Inquire About This Service
                    </button>

                    <a href="mailto:aavienai@gmail.com" className="btn-fill">
                      <span>Start Project</span>
                      <HiArrowUpRight className="icon" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </main>
        </div>

        {/* Clean Capabilities Matrix Overview */}
        <div className="scroll-matrix">
          <div className="scroll-matrix__header">
            <span className="scroll-tag">[ CAPABILITY MATRIX ]</span>
            <h2>How We Partner With You</h2>
            <p>Direct communication, transparent milestones, and code delivered to production standards.</p>
          </div>

          <div className="scroll-matrix__grid">
            <div className="matrix-card">
              <span className="matrix-num">01</span>
              <h3>Technical Scoping</h3>
              <p>We review your exact technical objectives and provide a fixed-scope roadmap with clear deliverables.</p>
            </div>
            <div className="matrix-card">
              <span className="matrix-num">02</span>
              <h3>Dedicated Engineering</h3>
              <p>Direct collaboration with senior engineers and domain specialists throughout the development cycle.</p>
            </div>
            <div className="matrix-card">
              <span className="matrix-num">03</span>
              <h3>Quality &amp; Delivery</h3>
              <p>Rigorous code testing, Lighthouse optimization, and comprehensive documentation prior to launch.</p>
            </div>
          </div>
        </div>

        {/* Minimalist Editorial CTA */}
        <div className="scroll-cta">
          <div className="scroll-cta__left">
            <span className="scroll-tag">[ START A PROJECT ]</span>
            <h2 className="scroll-cta__title">
              Have a project or research paper in mind?
            </h2>
            <p className="scroll-cta__desc">
              Share your requirements, current workflow, and target timing so we can discuss the project scope and next steps.
            </p>
          </div>

          <div className="scroll-cta__right">
            <a href="mailto:aavienai@gmail.com" className="scroll-cta-btn">
              <span>TALK TO US</span>
              <HiOutlineArrowRight />
            </a>
          </div>
        </div>
      </div>

      {/* Inquiry Modal (Dynamically Loaded) */}
      {selectedService && (
        <ServiceInquiryModal
          selectedService={selectedService}
          onClose={() => setSelectedService(null)}
          inquirySubmitted={inquirySubmitted}
          formState={formState}
          setFormState={setFormState}
          handleInquirySubmit={handleInquirySubmit}
          inquiryError={inquiryError}
          isSubmitting={isSubmitting}
        />
      )}
    </section>
  );
};

export default Services;
