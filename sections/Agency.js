import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineCalendar,
  HiOutlineClock,
  HiOutlineGlobeAlt,
  HiOutlineArrowRight,
  HiOutlinePlay,
  HiOutlineCheck,
  HiOutlineMail,
  HiX,
  HiChevronLeft,
  HiChevronRight,
  HiOutlineSparkles,
} from "react-icons/hi";

// Time slots available for discovery call
const AVAILABLE_TIME_SLOTS = [
  "10:00 AM",
  "11:30 AM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
];

// Timezones supported
const TIMEZONES = [
  { label: "India Standard Time (IST)", city: "Mumbai", offset: "+05:30" },
  { label: "Pacific Standard Time (PST)", city: "San Francisco", offset: "-08:00" },
  { label: "Eastern Standard Time (EST)", city: "New York", offset: "-05:00" },
  { label: "Central European Time (CET)", city: "Paris", offset: "+01:00" },
  { label: "Greenwich Mean Time (GMT)", city: "London", offset: "+00:00" },
];

const Agency = () => {
  // Calendar state
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonthIndex, setCurrentMonthIndex] = useState(8); // September (0-indexed)
  const [selectedDay, setSelectedDay] = useState(29);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("02:00 PM");
  const [selectedTimezone, setSelectedTimezone] = useState(TIMEZONES[0]);
  const [showTimezoneDropdown, setShowTimezoneDropdown] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // Booking form state
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingNote, setBookingNote] = useState("");
  const [isBooked, setIsBooked] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);

  // Live clocks state
  const [liveParisTime, setLiveParisTime] = useState("09:01 AM");

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const paris = new Intl.DateTimeFormat("en-US", {
          timeZone: "Europe/Paris",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(now);
        setLiveParisTime(paris);
      } catch (e) {
        // Fallback
        setLiveParisTime("09:01 AM");
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const MONTH_NAMES = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  // Calendar calculations for September 2026 (or active month)
  const daysInMonth = new Date(currentYear, currentMonthIndex + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonthIndex, 1).getDay(); // 0 is Sunday
  // Convert so Monday is 0: Sunday becomes 6, Mon-Sat becomes day-1
  const startDayOffset = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;

  const handlePrevMonth = () => {
    if (currentMonthIndex === 0) {
      setCurrentMonthIndex(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonthIndex(currentMonthIndex - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonthIndex === 11) {
      setCurrentMonthIndex(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonthIndex(currentMonthIndex + 1);
    }
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (bookingName.trim() && bookingEmail.trim()) {
      setIsBooked(true);
      setTimeout(() => {
        setShowBookingModal(false);
      }, 2500);
    }
  };

  return (
    <div className="about-agency-universe">
      {/* Dynamic Ambient Background Grid */}
      <div className="agency-ambient-grid" />

      {/* =================================================================
          1. HERO SECTION: "LET'S TALK" WITH FOUNDER CONSULTATION & CALENDAR
             Inspired by Reference Image (Left: Founders, Headline, Scope, Video
             Right: Interactive Porcelain Calendar Desk & Timezone)
          ================================================================= */}
      <section className="agency-hero-consultation">
        <div className="container">
          {/* Top Floating Badge */}
          <div className="hero-top-badge-row">
            <span className="floating-call-pill">
              <span className="pulse-cyan" />
              BOOK A CALL NOW
            </span>
          </div>

          <div className="consultation-split-grid">
            {/* LEFT COLUMN: FOUNDER INTRODUCTION & SCOPE */}
            <motion.div
              className="consultation-left-col"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Founder Avatars Row */}
              <div className="founder-presence-row">
                <div className="founder-stacked-avatars">
                  <img
                    src="/images/t1.jpg"
                    alt="Alexander Black"
                    className="avatar-img avatar-1"
                  />
                  <img
                    src="/images/t2.jpg"
                    alt="Anna Kovalenko"
                    className="avatar-img avatar-2"
                  />
                </div>
                <span className="founder-presence-note">
                  Alexander or Anna, never a sales rep.
                </span>
              </div>

              {/* Monumental Headline */}
              <h1 className="consultation-headline">Let&apos;s talk.</h1>

              {/* Clear Value Description */}
              <p className="consultation-description">
                A free 30-minute call with a co-founder. You leave with an actionable
                architectural plan, technical scope, timeline, price, whatever you decide next.
              </p>

              {/* Action Button: Send Email */}
              <div className="consultation-action-row">
                <a
                  href="mailto:contact@avienai.com?subject=Discovery%20Consultation%20Inquiry"
                  className="send-email-cta-btn"
                >
                  <span>SEND US AN EMAIL</span>
                  <span className="circular-arrow-icon">
                    <HiOutlineArrowRight />
                  </span>
                </a>
              </div>

              {/* Video Testimonial Preview Card */}
              <div className="consultation-video-preview">
                <div
                  className="video-thumb-card"
                  onClick={() => setIsVideoModalOpen(true)}
                  role="button"
                  tabIndex={0}
                >
                  <img
                    src="/images/testimonial_curtain.jpg"
                    alt="Founder studio film"
                    className="video-poster-img"
                  />
                  <div className="video-scrim-overlay" />
                  <button className="video-play-badge">
                    <HiOutlinePlay className="play-icon" />
                    <span>View Testimonials 2:19</span>
                  </button>
                </div>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: INTERACTIVE PORCELAIN CALENDAR BOOKING WIDGET */}
            <motion.div
              className="consultation-right-col"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="porcelain-calendar-desk">
                {/* Desk Header */}
                <h3 className="desk-title">Select a Day</h3>

                {/* Month / Year Navigator */}
                <div className="month-navigator">
                  <button
                    onClick={handlePrevMonth}
                    className="month-nav-btn"
                    aria-label="Previous month"
                  >
                    <HiChevronLeft />
                  </button>
                  <span className="month-label">
                    {MONTH_NAMES[currentMonthIndex]} {currentYear}
                  </span>
                  <button
                    onClick={handleNextMonth}
                    className="month-nav-btn"
                    aria-label="Next month"
                  >
                    <HiChevronRight />
                  </button>
                </div>

                {/* Day of Week Headers */}
                <div className="calendar-weekdays-row">
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                  <span>Sun</span>
                </div>

                {/* Dates Matrix */}
                <div className="calendar-dates-matrix">
                  {/* Empty offset days */}
                  {Array.from({ length: startDayOffset }).map((_, i) => (
                    <span key={`empty-${i}`} className="date-cell date-empty" />
                  ))}

                  {/* Month days */}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const dayNum = i + 1;
                    const isSelected = selectedDay === dayNum;
                    const isAvailable = dayNum >= 28 && dayNum <= 30; // Active demo dates matching reference

                    return (
                      <button
                        key={dayNum}
                        onClick={() => {
                          setSelectedDay(dayNum);
                          setShowBookingModal(true);
                        }}
                        className={`date-cell ${isSelected ? "selected" : ""} ${
                          isAvailable ? "available" : "standard"
                        }`}
                      >
                        <span className="day-number">{dayNum}</span>
                        {isSelected && <span className="selection-dot" />}
                      </button>
                    );
                  })}
                </div>

                {/* Available Time Slots Quick Bar */}
                <div className="calendar-slots-row">
                  <span className="slots-label">
                    <HiOutlineClock className="icon" /> Available Slots:
                  </span>
                  <div className="slots-pills">
                    {AVAILABLE_TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => {
                          setSelectedTimeSlot(slot);
                          setShowBookingModal(true);
                        }}
                        className={`slot-pill ${
                          selectedTimeSlot === slot ? "active" : ""
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Timezone Selector Footer */}
                <div className="calendar-timezone-footer">
                  <span className="tz-label">Time zone</span>
                  <div className="tz-selector-wrap">
                    <button
                      onClick={() =>
                        setShowTimezoneDropdown(!showTimezoneDropdown)
                      }
                      className="tz-selector-btn"
                    >
                      <HiOutlineGlobeAlt className="globe-icon" />
                      <span>{selectedTimezone.label}</span>
                      <span className="dropdown-arrow">▼</span>
                    </button>

                    {showTimezoneDropdown && (
                      <div className="tz-dropdown-menu">
                        {TIMEZONES.map((tz) => (
                          <button
                            key={tz.city}
                            onClick={() => {
                              setSelectedTimezone(tz);
                              setShowTimezoneDropdown(false);
                            }}
                            className={`tz-option ${
                              selectedTimezone.city === tz.city ? "active" : ""
                            }`}
                          >
                            <span>{tz.label}</span>
                            <span className="tz-city-badge">
                              {tz.city} ({tz.offset})
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Live Studio Time Bar */}
          <div className="hero-live-clock-bar">
            <div className="live-clock-pill">
              <span className="clock-pulse" />
              <span>Paris, France <strong>{liveParisTime}</strong></span>
              <span className="sep">•</span>
              <span>San Francisco <strong>08:30 PM</strong></span>
              <span className="sep">•</span>
              <span>Direct Studio Availability</span>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. THE AVIEN AI STORY & FOUNDING PHILOSOPHY (NO BOX CONTAINERS)
          ================================================================= */}
      <section className="agency-manifesto-section">
        <div className="container">
          <div className="manifesto-header-row">
            <span className="manifesto-pill-tag">(Who We Are &amp; Why We Exist)</span>
            <span className="manifesto-code">[ 01 // FOUNDING BLUEPRINT ]</span>
          </div>

          <div className="manifesto-split-layout">
            <div className="manifesto-title-col">
              <h2 className="manifesto-monumental-title">
                We build intelligent products with{" "}
                <span className="title-gradient">focus, rigor, and intention.</span>
              </h2>
            </div>

            <div className="manifesto-text-col">
              <p className="manifesto-lead-p">
                Avien AI was founded on a simple conviction: technology companies waste millions of dollars
                navigating bloated agency hierarchies, junior account managers, and disconnected design templates.
              </p>
              <p className="manifesto-body-p">
                We eliminated every layer of non-essential bureaucracy. At Avien AI, every client works directly
                with senior architects, creative directors, and systems engineers who write the code, train the models,
                and craft the spatial design systems from the ground up.
              </p>
            </div>
          </div>

          {/* Three Open Foundational Tenets (Zero Card Containers) */}
          <div className="manifesto-tenets-grid">
            <div className="tenet-entry">
              <span className="tenet-index">01</span>
              <h3 className="tenet-heading">Zero Abstraction</h3>
              <p className="tenet-description">
                You never speak to a sales representative. Every discovery conversation and sprint review is led by
                the actual partners and engineering leads building your digital flagship.
              </p>
            </div>

            <div className="tenet-entry">
              <span className="tenet-index">02</span>
              <h3 className="tenet-heading">Deterministic Rigor</h3>
              <p className="tenet-description">
                We engineer scalable, high-throughput AI pipelines with 99.98% reliability. No gimmicks or brittle API wrappers—only verified enterprise architecture.
              </p>
            </div>

            <div className="tenet-entry">
              <span className="tenet-index">03</span>
              <h3 className="tenet-heading">Spatial Distinction</h3>
              <p className="tenet-description">
                We design with restraint, typography, and negative space. Digital flagships that command institutional
                respect and convert high-value capital without visual noise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. VERIFIED TRACK RECORD & METRICS (OPEN STRIP)
          ================================================================= */}
      <section className="agency-metrics-strip">
        <div className="container">
          <div className="metrics-open-row">
            <div className="metric-box">
              <span className="metric-num">$180M+</span>
              <span className="metric-label">Client Valuation Supported</span>
            </div>
            <div className="metric-separator" />

            <div className="metric-box">
              <span className="metric-num">99.98%</span>
              <span className="metric-label">Model Pipeline Reliability</span>
            </div>
            <div className="metric-separator" />

            <div className="metric-box">
              <span className="metric-num">14+</span>
              <span className="metric-label">Global Flagships Deployed</span>
            </div>
            <div className="metric-separator" />

            <div className="metric-box">
              <span className="metric-num">&lt;45ms</span>
              <span className="metric-label">Average Edge API Latency</span>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. THE CORE LEADERSHIP (OPEN PORTRAITS, NO BOX CONTAINERS)
          ================================================================= */}
      <section className="agency-leadership-section">
        <div className="container">
          <div className="leadership-header-row">
            <div>
              <span className="leadership-pill">(The Core Team)</span>
              <h2 className="leadership-heading">Led by engineers &amp; designers.</h2>
            </div>
            <span className="leadership-code">[ 02 // COLLECTIVE ]</span>
          </div>

          <div className="leadership-open-grid">
            {/* Leader 1: Alexander Black */}
            <div className="leader-open-item">
              <div className="leader-image-frame">
                <img
                  src="/images/t1.jpg"
                  alt="Alexander Black"
                  className="leader-img"
                />
              </div>
              <h3 className="leader-name">Alexander Black</h3>
              <span className="leader-role">Founder &amp; Principal Architect</span>
              <p className="leader-bio">
                Ex-distributed systems engineer specializing in high-throughput LLM deployment and low-latency inference pipelines.
              </p>
            </div>

            {/* Leader 2: Anna Kovalenko */}
            <div className="leader-open-item">
              <div className="leader-image-frame">
                <img
                  src="/images/t2.jpg"
                  alt="Anna Kovalenko"
                  className="leader-img"
                />
              </div>
              <h3 className="leader-name">Anna Kovalenko</h3>
              <span className="leader-role">Managing Partner &amp; Operations</span>
              <p className="leader-bio">
                Directs client sprint delivery, transparent scope auditing, and institutional partner allocations.
              </p>
            </div>

            {/* Leader 3: Tiffany White */}
            <div className="leader-open-item">
              <div className="leader-image-frame">
                <img
                  src="/images/t3.jpg"
                  alt="Tiffany White"
                  className="leader-img"
                />
              </div>
              <h3 className="leader-name">Tiffany White</h3>
              <span className="leader-role">Creative Director &amp; Spatial UI</span>
              <p className="leader-bio">
                Pioneering high-trust interface architecture, kinetic typography, and luxury brand design systems.
              </p>
            </div>

            {/* Leader 4: Richard Greenwood */}
            <div className="leader-open-item">
              <div className="leader-image-frame">
                <img
                  src="/images/t4.jpg"
                  alt="Richard Greenwood"
                  className="leader-img"
                />
              </div>
              <h3 className="leader-name">Richard Greenwood</h3>
              <span className="leader-role">Lead AI Systems Engineer</span>
              <p className="leader-bio">
                Architects agent swarm orchestrations, local quantized model backends, and fault-tolerant cloud infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          5. DIRECT OUTREACH COLOPHON (OPEN FINAL CALLOUT)
          ================================================================= */}
      <section className="agency-colophon-section">
        <div className="container">
          <div className="colophon-inner-row">
            <div>
              <span className="colophon-tag">(Ready to begin?)</span>
              <h2 className="colophon-headline">
                Let&apos;s build your next digital flagship.
              </h2>
              <p className="colophon-sub">
                Reserve 30 minutes on our calendar above, or send our partners a direct technical brief.
              </p>
            </div>

            <div className="colophon-actions">
              <button
                onClick={() => {
                  window.scrollTo({ top: 100, behavior: "smooth" });
                }}
                className="colophon-book-btn"
              >
                <span>Select a Day Above</span>
                <HiOutlineCalendar />
              </button>
              <a href="mailto:hello@avien.ai" className="colophon-inquiry-link">
                <span>Detailed Project Inquiry</span>
                <HiOutlineArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          6. INTERACTIVE BOOKING CONFIRMATION MODAL
          ================================================================= */}
      <AnimatePresence>
        {showBookingModal && (
          <div className="booking-modal-backdrop">
            <motion.div
              className="booking-modal-dialog"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <button
                onClick={() => setShowBookingModal(false)}
                className="modal-close-btn"
                aria-label="Close booking modal"
              >
                <HiX />
              </button>

              {isBooked ? (
                <div className="booking-success-view">
                  <div className="success-icon-circ">
                    <HiOutlineCheck />
                  </div>
                  <h3 className="success-modal-title">Consultation Reserved!</h3>
                  <p className="success-modal-desc">
                    You are scheduled for a direct 30-minute discovery call with Alexander Black on{" "}
                    <strong>
                      {MONTH_NAMES[currentMonthIndex]} {selectedDay}, {currentYear} at {selectedTimeSlot} (
                      {selectedTimezone.city})
                    </strong>
                    . A calendar invite has been sent to your email.
                  </p>
                  <button
                    onClick={() => {
                      setIsBooked(false);
                      setShowBookingModal(false);
                    }}
                    className="success-dismiss-btn"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <div className="booking-form-view">
                  <div className="modal-header-meta">
                    <span className="modal-eyebrow">
                      <HiOutlineSparkles /> 30-Minute Founder Consultation
                    </span>
                    <h3 className="modal-main-title">Confirm Your Session</h3>
                    <p className="modal-slot-display">
                      <HiOutlineCalendar className="icon" />{" "}
                      <strong>
                        {MONTH_NAMES[currentMonthIndex]} {selectedDay}, {currentYear}
                      </strong>{" "}
                      at <strong>{selectedTimeSlot}</strong> ({selectedTimezone.city})
                    </p>
                  </div>

                  <form onSubmit={handleConfirmBooking} className="booking-form">
                    <div className="form-group">
                      <label>Your Name *</label>
                      <input
                        type="text"
                        required
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        placeholder="e.g. Arthur Hayes"
                        className="modal-input"
                      />
                    </div>

                    <div className="form-group">
                      <label>Work Email *</label>
                      <input
                        type="email"
                        required
                        value={bookingEmail}
                        onChange={(e) => setBookingEmail(e.target.value)}
                        placeholder="arthur@company.com"
                        className="modal-input"
                      />
                    </div>

                    <div className="form-group">
                      <label>Project Vision / Tech Stack (Optional)</label>
                      <textarea
                        rows={3}
                        value={bookingNote}
                        onChange={(e) => setBookingNote(e.target.value)}
                        placeholder="Briefly describe what you are looking to build or scale..."
                        className="modal-textarea"
                      />
                    </div>

                    <button type="submit" className="confirm-booking-btn">
                      <span>Reserve Consultation with Alexander</span>
                      <HiOutlineArrowRight />
                    </button>
                    <span className="privacy-reassurance">
                      Strict NDA compliance. No sales reps, guaranteed.
                    </span>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =================================================================
          7. VIDEO TESTIMONIAL MODAL
          ================================================================= */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <div className="video-modal-backdrop" onClick={() => setIsVideoModalOpen(false)}>
            <motion.div
              className="video-modal-dialog"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="video-modal-close"
                aria-label="Close video"
              >
                <HiX />
              </button>
              <div className="video-wrapper">
                <div className="video-placeholder-display">
                  <HiOutlinePlay className="large-play-icon" />
                  <h4>Avien AI Founder Film // 2026</h4>
                  <p>
                    A brief look into how we partner directly with founders to build intelligent, high-impact products.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Agency;
