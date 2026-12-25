import React, { useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { BOOKING_BASE_TIME_ZONE, BOOKING_TIME_SLOTS, BOOKING_TIMEZONES, formatAppointmentForTimeZone, formatLocalDate, formatSlotForTimeZone, isBookableDate } from "@/lib/booking-config";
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

const AgencyBookingModal = dynamic(
  () => import("@/components/AgencyBookingModal"),
  { ssr: false }
);

import AgencyVideoModal, { FOUNDER_VIDEO_SRC } from "@/components/AgencyVideoModal";

function getFirstBookableDate(from = new Date()) {
  const parts = new Intl.DateTimeFormat("en", { timeZone: BOOKING_BASE_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" })
    .formatToParts(from).reduce((value, part) => {
      if (part.type !== "literal") value[part.type] = Number(part.value);
      return value;
    }, {});
  const date = new Date(parts.year, parts.month - 1, parts.day + 1);
  while (date.getDay() === 0 || date.getDay() === 6) date.setDate(date.getDate() + 1);
  return date;
}

const Agency = () => {
  // Calendar state
  const [initialDate] = useState(() => getFirstBookableDate());
  const [currentYear, setCurrentYear] = useState(initialDate.getFullYear());
  const [currentMonthIndex, setCurrentMonthIndex] = useState(initialDate.getMonth());
  const [selectedDay, setSelectedDay] = useState(initialDate.getDate());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("02:00 PM");
  const [selectedTimezone, setSelectedTimezone] = useState(BOOKING_TIMEZONES[0]);
  const [showTimezoneDropdown, setShowTimezoneDropdown] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // Booking form state
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingNote, setBookingNote] = useState("");
  const [isBooked, setIsBooked] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [availabilityLoading, setAvailabilityLoading] = useState(true);
  const [availabilityError, setAvailabilityError] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);

  // Live clocks state (Vadodara, India — IST)
  const [liveIstTime, setLiveIstTime] = useState("");

  useEffect(() => {
    let active = true;
    const month = `${currentYear}-${String(currentMonthIndex + 1).padStart(2, "0")}`;
    setAvailabilityLoading(true);
    setAvailabilityError("");
    fetch(`/api/bookings?month=${month}`)
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Could not check availability.");
        return result;
      })
      .then((result) => { if (active) setBookedSlots(result.booked || []); })
      .catch((error) => { if (active) { setBookedSlots([]); setAvailabilityError(error.message); } })
      .finally(() => { if (active) setAvailabilityLoading(false); });
    return () => { active = false; };
  }, [currentYear, currentMonthIndex]);

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const ist = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(now);
        setLiveIstTime(ist);
      } catch (e) {
        setLiveIstTime("IST");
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
    setSelectedDay(null);
    if (currentMonthIndex === 0) {
      setCurrentMonthIndex(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonthIndex(currentMonthIndex - 1);
    }
  };

  const handleNextMonth = () => {
    setSelectedDay(null);
    if (currentMonthIndex === 11) {
      setCurrentMonthIndex(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonthIndex(currentMonthIndex + 1);
    }
  };

  const isSlotBooked = (day, slot) => bookedSlots.includes(`${formatLocalDate(currentYear, currentMonthIndex, day)}|${slot}`);
  const selectedDate = selectedDay ? formatLocalDate(currentYear, currentMonthIndex, selectedDay) : "";
  const isDayBookable = (day) => isBookableDate(formatLocalDate(currentYear, currentMonthIndex, day))
    && !BOOKING_TIME_SLOTS.every((slot) => isSlotBooked(day, slot));

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!bookingName.trim() || !bookingEmail.trim() || !selectedDay) return;
    setIsSubmittingBooking(true);
    setBookingError("");
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: bookingName,
          email: bookingEmail,
          phone: bookingPhone,
          note: bookingNote,
          date: formatLocalDate(currentYear, currentMonthIndex, selectedDay),
          timeSlot: selectedTimeSlot,
          timeZone: selectedTimezone.timeZone,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We could not save your consultation request.");
      setBookedSlots((slots) => [...slots, `${formatLocalDate(currentYear, currentMonthIndex, selectedDay)}|${selectedTimeSlot}`]);
      setIsBooked(true);
      setTimeout(() => {
        setShowBookingModal(false);
      }, 2500);
    } catch (error) {
      setBookingError(error.message);
      if (error.message.toLowerCase().includes("just taken")) {
        setBookedSlots((slots) => [...slots, `${formatLocalDate(currentYear, currentMonthIndex, selectedDay)}|${selectedTimeSlot}`]);
      }
    } finally {
      setIsSubmittingBooking(false);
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
                    src="/images/t1.webp"
                    alt="Alexander Black"
                    className="avatar-img avatar-1"
                    decoding="async"
                  />
                  <img
                    src="/images/t2.webp"
                    alt="Anna Kovalenko"
                    className="avatar-img avatar-2"
                    decoding="async"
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
                Use the conversation to explain your business software or research support needs, ask questions, and discuss possible next steps.
              </p>

              {/* Action Button: Send Email */}
              <div className="consultation-action-row">
                <a
                  href="mailto:aavienai@gmail.com?subject=Discovery%20Consultation%20Inquiry"
                  className="send-email-cta-btn"
                >
                  <span>SEND US AN EMAIL</span>
                  <span className="circular-arrow-icon">
                    <HiOutlineArrowRight />
                  </span>
                </a>
              </div>

              {/* Video Testimonial Preview Card (hidden until FOUNDER_VIDEO_SRC is set) */}
              {FOUNDER_VIDEO_SRC && (
                <div className="consultation-video-preview">
                  <button
                    type="button"
                    className="video-thumb-card"
                    onClick={() => setIsVideoModalOpen(true)}
                    aria-label="Open founder video"
                  >
                    <img
                      src="/images/testimonial_curtain.webp"
                      alt="Avien AI Enterprise CRM and ERP executive presentation"
                      className="video-poster-img"
                    />
                    <div className="video-scrim-overlay" />
                    <span className="video-play-badge">
                      <HiOutlinePlay className="play-icon" />
                      <span>Watch Founder Film</span>
                    </span>
                  </button>
                </div>
              )}
            </motion.div>

            {/* RIGHT COLUMN: INTERACTIVE PORCELAIN CALENDAR BOOKING WIDGET */}
            <motion.div
              className="consultation-right-col"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="porcelain-calendar-desk" id="consultation-calendar">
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
                    const isAvailable = !availabilityLoading && !availabilityError && isDayBookable(dayNum);

                    return (
                      <button
                        key={dayNum}
                        type="button"
                        disabled={!isAvailable}
                        onClick={() => {
                          setSelectedDay(dayNum);
                          setIsBooked(false);
                          setBookingError("");
                        }}
                        className={`date-cell ${isSelected ? "selected" : ""} ${isAvailable ? "available" : "standard unavailable"
                          }`}
                        aria-label={`${MONTH_NAMES[currentMonthIndex]} ${dayNum}${isAvailable ? ", available" : ", unavailable"}`}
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
                    {BOOKING_TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        disabled={!selectedDay || !isDayBookable(selectedDay) || isSlotBooked(selectedDay, slot) || availabilityLoading || Boolean(availabilityError)}
                        onClick={() => {
                          setSelectedTimeSlot(slot);
                          setBookingError("");
                          setShowBookingModal(true);
                        }}
                        className={`slot-pill ${selectedTimeSlot === slot ? "active" : ""
                          }`}
                      >
                        {formatSlotForTimeZone(selectedDate, slot, selectedTimezone.timeZone)}
                      </button>
                    ))}
                  </div>
                </div>
                {availabilityError && <p className="calendar-availability-message" role="status">Availability is temporarily unavailable. Please email aavienai@gmail.com.</p>}
                {!availabilityError && <p className="calendar-availability-message" role="status">{availabilityLoading ? "Checking live availability…" : "Appointments use India Standard Time and are converted to your selected time zone."}</p>}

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
                        {BOOKING_TIMEZONES.map((tz) => (
                          <button
                            key={tz.city}
                            onClick={() => {
                              setSelectedTimezone(tz);
                              setShowTimezoneDropdown(false);
                            }}
                            className={`tz-option ${selectedTimezone.city === tz.city ? "active" : ""
                              }`}
                          >
                            <span>{tz.label}</span>
                            <span className="tz-city-badge">
                              {tz.city} ({new Intl.DateTimeFormat("en", { timeZone: tz.timeZone, timeZoneName: "short" }).formatToParts(new Date()).find((part) => part.type === "timeZoneName")?.value})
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
              <span>Vadodara, India (IST) {liveIstTime && <strong>{liveIstTime}</strong>}</span>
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
            <span className="manifesto-code">[ 01 // FOUNDING BLUEPRINT • EST. 2024 ]</span>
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
                AvienAI (also referred to as Avien AI) was founded in <strong>2024</strong> on a simple conviction: technology companies waste millions of dollars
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
              <span className="metric-num">2024</span>
              <span className="metric-label">Founded • Vadodara, India</span>
            </div>
            <div className="metric-separator" />

            <div className="metric-box">
              <span className="metric-num">₹1.5Cr+</span>
              <span className="metric-label">Client Valuation Supported</span>
            </div>
            {/* <div className="metric-separator" />

            <div className="metric-box">
              <span className="metric-num">99.98%</span>
              <span className="metric-label">Model Pipeline Reliability</span>
            </div> */}
            <div className="metric-separator" />

            <div className="metric-box">
              <span className="metric-num">14+</span>
              <span className="metric-label">Flagship Projects</span>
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
            {/* Leader 1: Abhay patel */}
            <div className="leader-open-item">
              <div className="leader-image-frame">
                <img
                  src="/images/abhay.avienai.webp"
                  alt="Abhay Patel"
                  className="leader-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="leader-name">Abhay Patel</h3>
              <span className="leader-role">Founder &amp; Principal Architect</span>
              <p className="leader-bio">
                Ex-distributed systems engineer specializing in high-throughput LLM deployment and low-latency inference pipelines.
              </p>
            </div>

            {/* Leader 2: sunny patel*/}
            <div className="leader-open-item">
              <div className="leader-image-frame">
                <img
                  src="/images/sunny.avienai.webp"
                  alt="Sunny Patel"
                  className="leader-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="leader-name">Sunny Patel</h3>
              <span className="leader-role">Managing Partner &amp; Operations</span>
              <p className="leader-bio">
                Directs client sprint delivery, transparent scope auditing, and institutional partner allocations.
              </p>
            </div>

            {/* Leader 3: Het parmar */}
            <div className="leader-open-item">
              <div className="leader-image-frame">
                <img
                  src="/images/het.avienai.webp"
                  alt="Het Parmar"
                  className="leader-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="leader-name">Het Parmar</h3>
              <span className="leader-role">Creative Director &amp; Spatial UI</span>
              <p className="leader-bio">
                Pioneering high-trust interface architecture, kinetic typography, and luxury brand design systems.
              </p>
            </div>

            {/* Leader 4: Richard Greenwood */}
            {/* <div className="leader-open-item">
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
            </div> */}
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
              <a href="mailto:aavienai@gmail.com" className="colophon-inquiry-link">
                <span>Detailed Project Inquiry</span>
                <HiOutlineArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          6. DYNAMIC LAZY-LOADED BOOKING CONFIRMATION MODAL
          ================================================================= */}
      <AgencyBookingModal
        showBookingModal={showBookingModal}
        setShowBookingModal={setShowBookingModal}
        isBooked={isBooked}
        setIsBooked={setIsBooked}
        bookingName={bookingName}
        setBookingName={setBookingName}
        bookingEmail={bookingEmail}
        setBookingEmail={setBookingEmail}
        bookingPhone={bookingPhone}
        setBookingPhone={setBookingPhone}
        bookingNote={bookingNote}
        setBookingNote={setBookingNote}
        handleConfirmBooking={handleConfirmBooking}
        currentMonthName={MONTH_NAMES[currentMonthIndex]}
        selectedDay={selectedDay}
        currentYear={currentYear}
        selectedTimeSlot={selectedTimeSlot}
        selectedTimeLabel={formatSlotForTimeZone(selectedDate, selectedTimeSlot, selectedTimezone.timeZone)}
        selectedAppointmentLabel={formatAppointmentForTimeZone(selectedDate, selectedTimeSlot, selectedTimezone.timeZone)}
        timezoneCity={selectedTimezone.city}
        timezoneLabel={selectedTimezone.label}
        isSubmitting={isSubmittingBooking}
        bookingError={bookingError}
      />

      {/* =================================================================
          7. DYNAMIC LAZY-LOADED VIDEO TESTIMONIAL MODAL
          ================================================================= */}
      <AgencyVideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />
    </div>
  );
};

export default Agency;
