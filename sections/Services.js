import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineArrowRight, HiOutlineCheck, HiX } from "react-icons/hi";
import { HiArrowUpRight } from "react-icons/hi2";

const SERVICES_LIST = [
  {
    id: "web-engineering",
    num: "01",
    tag: "ENGINEERING",
    title: "Web Architecture & Full-Stack Development",
    subtitle: "High-performance web applications, Next.js architecture, & bespoke UI design.",
    cover: "/images/e1.jpeg",
    description:
      "We design and build fast, responsive, and secure web applications tailored for modern brands. From complex web applications and SaaS dashboards to marketing portals, our engineering prioritizes speed, clean code, and intuitive user experiences.",
    deliverables: [
      "Custom Next.js & React Frontend Architecture",
      "Responsive & Accessible UI/UX Design",
      "API & Backend System Integrations",
      "Speed Optimization & Lighthouse 95+ Score",
      "Scalable Cloud Hosting & Infrastructure Setup",
    ],
    timeline: "2 - 4 Weeks",
    stack: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL"],
  },
  {
    id: "ai-automation",
    num: "02",
    tag: "ARTIFICIAL INTELLIGENCE",
    title: "AI Solutions & Autonomous Workflows",
    subtitle: "Custom generative AI pipelines, RAG document search, & automated agent workflows.",
    cover: "/images/llm.jpeg",
    description:
      "Empower your operations with custom AI models, intelligent document retrieval systems (RAG), and automated workflows. We help businesses integrate practical artificial intelligence to eliminate repetitive manual tasks and enhance decision-making.",
    deliverables: [
      "Custom LLM Integration & Fine-Tuning",
      "Retrieval-Augmented Generation (RAG) Systems",
      "Automated Business Workflow Agents",
      "Conversational Chat & Voice AI Interfaces",
      "Secure Data Protection & On-Prem Options",
    ],
    timeline: "2 - 5 Weeks",
    stack: ["Python", "PyTorch", "LangChain", "OpenAI API", "Pinecone", "FastAPI"],
  },
  {
    id: "academic-support",
    num: "03",
    tag: "RESEARCH & ACADEMIA",
    title: "Master's & PhD Academic Paper Consultation",
    subtitle: "Technical research paper support, algorithm implementation, & paper formatting.",
    cover: "/images/e5_academic.jpg",
    description:
      "Comprehensive technical assistance for Master's thesis and PhD research papers in AI, Machine Learning, Computer Science, and Data Science. We provide algorithm coding, experimental benchmark evaluation, dataset modeling, and publication formatting.",
    deliverables: [
      "Algorithm Design & Code Execution (Python / MATLAB)",
      "Experimental Benchmark Evaluation & Results Charting",
      "Methodology Formulation & Literature Review Support",
      "IEEE, Springer, & Elsevier LaTeX Formatting",
      "Thesis Defense Deck Preparation & Technical Review",
    ],
    timeline: "1 - 3 Weeks",
    stack: ["Python", "LaTeX", "MATLAB", "PyTorch", "Jupyter Notebooks", "IEEE Standard"],
  },
  {
    id: "digital-marketing",
    num: "04",
    tag: "GROWTH",
    title: "Digital Marketing & Performance Growth",
    subtitle: "Data-driven marketing campaigns, technical SEO, & conversion optimization.",
    cover: "/images/e2.jpeg",
    description:
      "Grow your brand visibility and user acquisition with structured digital marketing strategies. We combine search engine optimization, performance ad management, and conversion rate optimization to turn visitors into long-term clients.",
    deliverables: [
      "Technical & Content Search Engine Optimization (SEO)",
      "Targeted Ad Campaign Strategy & Management",
      "Social Media Growth & Content Funnels",
      "Conversion Rate Optimization (CRO)",
      "Analytics & Monthly Performance Attribution Reports",
    ],
    timeline: "Ongoing Retainer",
    stack: ["Google Analytics 4", "SEMrush", "Meta Ads", "Google Ads", "HubSpot"],
  },
  {
    id: "e-commerce",
    num: "05",
    tag: "COMMERCE",
    title: "E-Commerce Engineering & Digital Stores",
    subtitle: "Custom digital storefronts, subscription platforms, & payment gateway integration.",
    cover: "/images/e3.jpeg",
    description:
      "Build high-converting online stores with fast checkout flows, automated inventory tracking, and custom payment integrations. We engineer e-commerce solutions built to handle peak traffic without compromising speed.",
    deliverables: [
      "Custom Shopify & Headless E-Commerce Frontends",
      "Secure Payment Gateway & Subscription Setups",
      "Inventory, Shipping, & ERP Automation",
      "Mobile-First Optimized Checkout Flow",
      "Customer Account & Order Analytics",
    ],
    timeline: "3 - 5 Weeks",
    stack: ["Shopify Plus", "WooCommerce", "Next.js", "Stripe API", "Redis"],
  },
  {
    id: "branding-design",
    num: "06",
    tag: "CREATIVE & BRAND",
    title: "Branding & Visual Identity Systems",
    subtitle: "Distinctive brand identity, UI component systems, & visual design assets.",
    cover: "/images/e4.jpeg",
    description:
      "Establish a strong, cohesive visual presence. We design visual identity systems, modern UI component libraries, digital brand guidelines, and visual graphics that communicate clarity and trust.",
    deliverables: [
      "Brand Identity & Logo Design System",
      "Digital UI Component Libraries & Figma Kits",
      "Visual Assets & Social Media Graphics",
      "Typography & Color Palette Guidelines",
      "Brand Style Vault & Usage Guidelines",
    ],
    timeline: "2 - 3 Weeks",
    stack: ["Figma", "Illustrator", "After Effects", "Photoshop", "Spline"],
  },
];

const CAPABILITY_METRICS = [
  { label: "Execution Standard", val: "Production Ready" },
  { label: "Avg. Sprint Timeline", val: "2 - 4 Weeks" },
  { label: "Supported Stacks", val: "Next.js, Python, LLMs" },
  { label: "Client Retainers", val: "Full Support & Maintenance" },
];

const Services = () => {
  const [activeId, setActiveId] = useState(SERVICES_LIST[0].id);
  const [selectedService, setSelectedService] = useState(null);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", phone: "", message: "" });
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
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setInquirySubmitted(true);
    setTimeout(() => {
      setInquirySubmitted(false);
      setSelectedService(null);
      setFormState({ name: "", email: "", phone: "", message: "" });
    }, 2600);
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
            Engineering Intelligent Products <br />
            <span className="muted-text">&amp; Digital Systems.</span>
          </h1>

          <p className="scroll-header__lead">
            We partner with ambitious teams and academic researchers to design high-performance web applications, custom AI systems, growth engines, and research paper solutions.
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
                <a href="mailto:hello@avien.ai" className="sidebar-contact-btn">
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
                  <img src={service.cover} alt={service.title} />
                  <div className="card-media__badge">
                    Est. Timeline: <strong>{service.timeline}</strong>
                  </div>
                </div>

                <div className="card-body">
                  <p className="card-desc">{service.description}</p>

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
                    <button
                      onClick={() => setSelectedService(service)}
                      className="btn-outline"
                    >
                      Inquire About This Service
                    </button>

                    <a href="mailto:hello@avien.ai" className="btn-fill">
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
              Reach out to discuss your technical requirements and receive a clear project estimate within 24 hours.
            </p>
          </div>

          <div className="scroll-cta__right">
            <a href="mailto:hello@avien.ai" className="scroll-cta-btn">
              <span>TALK TO US</span>
              <HiOutlineArrowRight />
            </a>
          </div>
        </div>
      </div>

      {/* Inquiry Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            className="scroll-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              className="scroll-modal-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="scroll-modal-close"
                onClick={() => setSelectedService(null)}
                aria-label="Close"
              >
                <HiX />
              </button>

              {inquirySubmitted ? (
                <div className="inquiry-success">
                  <h3>Inquiry Received</h3>
                  <p>
                    Thank you. We have received your request regarding <strong>{selectedService.title}</strong>. Our lead engineer will contact you shortly.
                  </p>
                </div>
              ) : (
                <div className="inquiry-modal-content">
                  <div className="modal-header-block">
                    <span className="modal-tag">[{selectedService.tag}]</span>
                    <h2>{selectedService.title}</h2>
                    <p>{selectedService.subtitle}</p>
                  </div>

                  <form onSubmit={handleInquirySubmit} className="scroll-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label>YOUR NAME</label>
                        <input
                          type="text"
                          required
                          placeholder="Jane Doe"
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>EMAIL ADDRESS</label>
                        <input
                          type="email"
                          required
                          placeholder="jane@example.com"
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>PHONE / WHATSAPP (OPTIONAL)</label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label>PROJECT NOTES / REQUIREMENTS</label>
                      <textarea
                        rows={4}
                        placeholder="Briefly describe your scope or timeline..."
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      />
                    </div>

                    <button type="submit" className="scroll-submit-btn">
                      <span>Submit Inquiry</span>
                      <HiArrowUpRight />
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Services;
