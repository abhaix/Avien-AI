import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const WhoWeAre = () => {
  return (
    <motion.section
      className="who-we-are"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="who-we-are__container">
        {/* Header Grid */}
        <div className="who-we-are__grid">
          {/* Left Tag */}
          <div className="who-we-are__left">
            <span className="who-we-are__pill">(Who we are)</span>
          </div>

          {/* Right Content Area */}
          <div className="who-we-are__right">
            <span className="who-we-are__brand">Avien AI™</span>
            <h2 className="who-we-are__headline">
              We build business software with <span>focus, clarity, and purpose.</span>
            </h2>
            <p className="who-we-are__description">
              Avien AI builds custom CRM, ERP, and business systems, and offers technical research support for master's and PhD students.
            </p>
            <nav className="who-we-are__service-links" aria-label="Priority services">
              <Link href="/custom-software">Custom CRM &amp; ERP software</Link>
              <Link href="/research-support">Master’s &amp; PhD research support</Link>
            </nav>
            <div className="who-we-are__dots" aria-hidden="true">
              <span>•</span>
              <span>•</span>
              <span>•</span>
            </div>
          </div>
        </div>
        {/* Bento Grid Showcase matching reference image */}
        <div className="who-we-are__bento">
          {/* Left Column (Top Team Card & Bottom Performance Card) */}
          <div className="who-we-are__bento-left">
            {/* Top Left Card: Team of Experts */}
            <div className="who-we-are__card who-we-are__card--team">
              <div className="who-we-are__card-top">
                <div className="who-we-are__stat-number">01</div>
                <div className="who-we-are__team-meta">
                  <span className="who-we-are__card-tag">(Business software)</span>
                  <span>CRM / ERP / Integrations</span>
                </div>
              </div>
              <p className="who-we-are__stat-label">
                Systems scoped around <br />
                your business workflows
              </p>
            </div>

            {/* Bottom Left Card: Performance & Pricing */}
            <div className="who-we-are__card who-we-are__card--performance">
              <div className="who-we-are__perf-header">
                <div className="who-we-are__brand-row">
                  <span className="who-we-are__brand-icon"></span>
                  <span className="who-we-are__brand-title">Avien AI™</span>
                </div>
                <span className="who-we-are__card-tag who-we-are__card-tag--dark">
                  (Project scoping)
                </span>
              </div>

              <div className="who-we-are__perf-body">
                <div className="who-we-are__perf-main">
                  <h3 className="who-we-are__perf-heading">
                    Clear requirements <br />
                    before implementation
                  </h3>
                  <Link href="/custom-software" className="who-we-are__btn">
                    Scope a software project
                  </Link>
                </div>

                <div className="who-we-are__perf-stats">
                  <p className="who-we-are__perf-text">
                    <strong>Requirements</strong>, <br />
                    workflows, integrations
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Collaboration Card */}
          <div className="who-we-are__card who-we-are__card--collab">
            <div className="who-we-are__collab-tag">(Live collaboration)</div>

            {/* Chat Mockup Window */}
            <div className="who-we-are__chat-box">
              <div className="who-we-are__chat-date">Today 17:01</div>

              <div className="who-we-are__chat-msg who-we-are__chat-msg--left">
                <img
                  src="/images/t1.webp"
                  alt="User Avatar"
                  loading="lazy"
                  decoding="async"
                  className="who-we-are__chat-avatar"
                />
                <div className="who-we-are__chat-bubble">Hey hey!</div>
              </div>

              <div className="who-we-are__chat-msg who-we-are__chat-msg--left who-we-are__chat-msg--indent">
                <div className="who-we-are__chat-bubble">Love the design</div>
              </div>

              <div className="who-we-are__chat-msg who-we-are__chat-msg--left who-we-are__chat-msg--indent">
                <div className="who-we-are__chat-bubble">Can we tweak the hero?</div>
              </div>

              <div className="who-we-are__chat-date" style={{ marginTop: "0.8rem" }}>
                Today 17:02
              </div>

              <div className="who-we-are__chat-msg who-we-are__chat-msg--right">
                <div className="who-we-are__chat-bubble who-we-are__chat-bubble--dark">
                  Sure
                </div>
                <span className="who-we-are__chat-avatar-right"></span>
              </div>

              <div className="who-we-are__chat-msg who-we-are__chat-msg--right">
                <div className="who-we-are__chat-bubble who-we-are__chat-bubble--dark">
                  We'll update it shortly
                </div>
              </div>

              <div className="who-we-are__chat-msg who-we-are__chat-msg--left" style={{ marginTop: "0.4rem" }}>
                <div className="who-we-are__chat-bubble">Perfect! Thank you.</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Three Dots Separator */}

      </div>
    </motion.section>
  );
};

export default WhoWeAre;
