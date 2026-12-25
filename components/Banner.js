import React from "react";
import { motion } from "framer-motion";
import { HiOutlineArrowRight } from "react-icons/hi";

const Banner = () => {
  return (
    <section className="editorial-cta">
      <div className="editorial-cta__container">
        <div className="editorial-cta__card">
          {/* Top Meta Header Bar */}
          <div className="editorial-cta__meta">
            <span className="editorial-cta__index">[ 04 // INITIATE ]</span>
            <div className="editorial-cta__tag">
              <span className="editorial-cta__status-dot"></span>
              WE ARE LOOKING FORWARD TO STARTING A NEW PROJECT
            </div>
            <span className="editorial-cta__year">©2026</span>
          </div>

          {/* Center Main Content Area */}
          <div className="editorial-cta__body">
            <h2 className="editorial-cta__headline">
              Let&apos;s take your business <br />
              to the <span className="editorial-cta__highlight">next level!</span>
            </h2>

            <p className="editorial-cta__subtext">
              Partner with Avien AI to craft bespoke digital experiences, high-converting platforms, and scalable AI solutions built for real-world impact.
            </p>

            <div className="editorial-cta__actions">
              <motion.button
                type="button"
                className="editorial-cta__btn"
                onClick={() => window.location.assign("/agency#consultation-calendar")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>Request a Call-back</span>
                <HiOutlineArrowRight className="editorial-cta__btn-icon" />
              </motion.button>
            </div>
          </div>

          {/* Bottom Footer Details */}
          <div className="editorial-cta__footer">
            <span className="editorial-cta__footer-item">AVG RESPONSE: &lt; 2 HOURS</span>
            <span className="editorial-cta__footer-item">DIRECT &amp; SECURE CONNECT</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
