import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineArrowRight, HiPhone, HiX } from "react-icons/hi";

const Banner = () => {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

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
        throw new Error(errorData.error || "Failed to save number");
      }

      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", "generate_lead", {
          form_name: "homepage_callback_request",
          lead_type: "callback",
        });
      }

      setMessage("✅ Thank you! We've received your number and will call you back shortly.");
      setPhone("");
      setTimeout(() => {
        setShowPopup(false);
        setMessage("");
      }, 3500);
    } catch (error) {
      setMessage(`❌ ${error.message || "Failed to submit. Please try again."}`);
    } finally {
      setLoading(false);
    }
  };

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
              Let's take your business <br />
              to the <span className="editorial-cta__highlight">next level!</span>
            </h2>

            <p className="editorial-cta__subtext">
              Partner with Avien AI to craft bespoke digital experiences, high-converting platforms, and scalable AI solutions built for real-world impact.
            </p>

            <div className="editorial-cta__actions">
              <motion.button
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
            <span className="editorial-cta__footer-item">DIRECT & SECURE CONNECT</span>
          </div>
        </div>
      </div>

      {/* Bespoke Modal Popup for Request a Call-back */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            className="editorial-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => {
              setShowPopup(false);
              setMessage("");
              setPhone("");
            }}
          >
            <motion.div
              className="editorial-modal__card"
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="editorial-modal__close"
                onClick={() => {
                  setShowPopup(false);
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
                <h3 className="editorial-modal__title">Request a Call-back</h3>
                <p className="editorial-modal__sub">
                  Leave your phone number below and our team will get back to you within 2 business hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="editorial-modal__form">
                <div className="editorial-modal__field">
                  <label className="editorial-modal__label">PHONE NUMBER</label>
                  <input
                    type="tel"
                    className="editorial-modal__input"
                    placeholder="Enter phone number (e.g. +1 234 567 8900)"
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
                  {loading ? "Submitting..." : "Submit Request"}
                </motion.button>
              </form>

              {message && (
                <motion.div
                  className={`editorial-modal__msg ${
                    message.includes("✅") ? "is-success" : "is-error"
                  }`}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {message}
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Banner;
