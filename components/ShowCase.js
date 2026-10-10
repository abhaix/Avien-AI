"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiPhone, HiX } from "react-icons/hi";

const CHIP_IMAGES = [
  "/images/cyber_chip_1.webp",
  "/images/cyber_chip_2.webp",
  "/images/cyber_chip_3.webp",
  "/images/cyber_chip_4.webp",
];

export default function ShowCase() {
  const [showModal, setShowModal] = useState(false);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [currentTime, setCurrentTime] = useState("");

  // Live Time Tracker
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  // 120fps Natural Physics 2D Bouncing Engine with Constant Rotation Speed
  useEffect(() => {
    const targetEl = document.querySelector(".impact-content-box") || document.querySelector(".impact-statement-section");
    if (!targetEl) return;

    let animId;
    let posX = (Math.random() - 0.5) * 120;
    let posY = (Math.random() - 0.5) * 80;

    // Physics velocities (pixels per frame)
    let vx = 3.2;
    let vy = 2.4;
    let currentChipIdx = 0;
    let squashTimer = 0;

    // Rotation physics dynamics (STRICTLY CONSTANT SPEED)
    let currentRotation = 0;
    const CONSTANT_SPIN_SPEED = 0.6; // Fixed, steady rotation speed in degrees per frame

    // Hard maximum bounce bounds (in px)
    const MAX_BOUNCE_WIDTH = 600;  // Max horizontal distance from center (px)
    const MAX_BOUNCE_HEIGHT = 150; // Max vertical distance from center (px)

    const updatePhysics = () => {
      const bounds = targetEl.getBoundingClientRect();
      const halfW = Math.min(MAX_BOUNCE_WIDTH, Math.max(120, bounds.width / 2 - 80));
      const halfH = Math.min(MAX_BOUNCE_HEIGHT, Math.max(80, bounds.height / 2 - 60));

      let hitBounce = false;

      // Horizontal Wall Impact
      posX += vx;
      if (posX >= halfW) {
        posX = halfW;
        vx = -Math.abs(vx);
        hitBounce = true;
      } else if (posX <= -halfW) {
        posX = -halfW;
        vx = Math.abs(vx);
        hitBounce = true;
      }

      // Vertical Floor / Ceiling Impact
      posY += vy;
      if (posY >= halfH) {
        posY = halfH;
        vy = -Math.abs(vy);
        hitBounce = true;
      } else if (posY <= -halfH) {
        posY = -halfH;
        vy = Math.abs(vy);
        hitBounce = true;
      }

      // Trigger Chip Image Swap & Elastic Impact Squash
      if (hitBounce) {
        currentChipIdx = (currentChipIdx + 1) % CHIP_IMAGES.length;
        squashTimer = 8; // 8 frames elastic recoil
      }

      let scaleX = 1;
      let scaleY = 1;
      if (squashTimer > 0) {
        squashTimer--;
        scaleX = 1.18;
        scaleY = 0.84;
      }

      // Strictly constant rotation update (no speed change on bounce)
      currentRotation += CONSTANT_SPIN_SPEED;

      // Direct 120fps hardware-accelerated DOM transform writes
      const chipContainer = document.getElementById("natural-bouncing-chip");
      if (chipContainer) {
        chipContainer.style.transform = `translate3d(${posX.toFixed(2)}px, ${posY.toFixed(2)}px, 0px) rotate(${currentRotation.toFixed(1)}deg) scale(${scaleX}, ${scaleY})`;
      }

      const chipImg = document.getElementById("natural-bouncing-chip-img");
      if (chipImg && hitBounce) {
        chipImg.src = CHIP_IMAGES[currentChipIdx];
      }

      animId = requestAnimationFrame(updatePhysics);
    };

    animId = requestAnimationFrame(updatePhysics);

    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const cleanPhone = phone.replace(/\D/g, "");
    if (!cleanPhone.match(/^\d{10,15}$/)) {
      setMessage("❌ Please enter a valid phone number (10-15 digits)");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/savePhoneNumber", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: cleanPhone }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to submit");
      }

      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", "generate_lead", {
          form_name: "showcase_callback_request",
          lead_type: "callback",
        });
      }

      setMessage("✅ We have received your request! Calling you back shortly.");
      setPhone("");
      setTimeout(() => {
        setShowModal(false);
        setMessage("");
      }, 3000);
    } catch (err) {
      setMessage(`❌ ${err.message || "Failed to submit request."}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="impact-statement-section">
      {/* Full-Section 2D Natural Physics Bouncing Chip Canvas */}
      <div className="impact-full-bouncing-layer">
        <div id="natural-bouncing-chip" className="impact-floating-asset">
          <img
            id="natural-bouncing-chip-img"
            src={CHIP_IMAGES[0]}
            alt="Avien AI Natural Bouncing Cyber Chip"
            className="impact-keychain-img transparent-chip-blend"
          />
        </div>
      </div>

      <div className="impact-statement-container">
        {/* Top Header Meta Bar */}
        <div className="impact-meta-bar">
          <div className="impact-pill-tag">
            <span className="impact-tag-dot" />
            <span>(AI Engineering &amp; Innovation)</span>
          </div>
        </div>

        {/* Right Vertical Guide Line */}
        <div className="impact-right-guide">
          <div className="impact-right-line" />
          <div className="impact-right-dot" />
        </div>

        {/* Main Center Headline Canvas */}
        <motion.div
          className="impact-content-box"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
        >
          {/* Headline Line 1 */}
          <h2 className="impact-headline impact-headline--gray">
            We don't just build software.
          </h2>

          {/* Headline Line 2 */}
          <h2 className="impact-headline impact-headline--white">
            We engineer
          </h2>

          {/* Headline Line 3 */}
          <h2 className="impact-headline impact-headline--gradient">
            unfair advantages.
          </h2>

          {/* Subtitle statement */}
          <p className="impact-subtext">
            From autonomous multi-agent swarms to enterprise RAG knowledge engines, we construct ultra-scalable AI infrastructure designed to dominate markets.
          </p>

          {/* Call Action Button */}
          <div className="impact-cta-wrapper">
            <motion.button
              className="impact-book-btn"
              onClick={() => window.location.assign("/agency#consultation-calendar")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>SCHEDULE AI STRATEGY CALL</span>
              <span className="impact-phone-icon">
                <HiPhone />
              </span>
            </motion.button>
          </div>
        </motion.div>

        {/* Bottom Metadata */}
        <div className="impact-bottom-meta">
          <div className="impact-status-indicator">
            <span className="impact-live-pulse" />
            <span>SYSTEM STATUS: OPERATIONAL</span>
          </div>
          <span className="impact-location">New York, USA {currentTime || "8:28 AM"}</span>
        </div>
      </div>

      {/* Modal Callback Popup */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="editorial-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setShowModal(false);
              setMessage("");
              setPhone("");
            }}
          >
            <motion.div
              className="editorial-modal__card"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="editorial-modal__close"
                onClick={() => {
                  setShowModal(false);
                  setMessage("");
                  setPhone("");
                }}
              >
                <HiX />
              </button>

              <div className="editorial-modal__header">
                <div className="editorial-modal__icon-box">
                  <HiPhone />
                </div>
                <h3 className="editorial-modal__title">Schedule AI Strategy Call</h3>
                <p className="editorial-modal__sub">
                  Enter your phone number below and an Avien AI Solutions Architect will contact you within 2 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="editorial-modal__form">
                <div className="editorial-modal__field">
                  <label className="editorial-modal__label">PHONE NUMBER</label>
                  <input
                    type="tel"
                    className="editorial-modal__input"
                    placeholder="Enter phone number (+1 234 567 8900)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/[^\d+]/g, ""))}
                    required
                    disabled={loading}
                  />
                </div>

                <motion.button
                  className="editorial-modal__submit"
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? "Submitting..." : "Schedule Strategy Call"}
                </motion.button>
              </form>

              {message && (
                <div
                  className={`editorial-modal__msg ${message.includes("✅") ? "is-success" : "is-error"
                    }`}
                >
                  {message}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
