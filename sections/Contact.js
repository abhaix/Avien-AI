import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineArrowRight,
  HiOutlineCheck,
} from "react-icons/hi";
import { BsWhatsapp } from "react-icons/bs";

const Contact = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Custom CRM, ERP & Business Software",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // Live IST (Indian Standard Time) Status Calculation
  const [istTime, setIstTime] = useState("");
  const [isOpenNow, setIsOpenNow] = useState(true);

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const istFormatter = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
          weekday: "short",
        });
        setIstTime(istFormatter.format(now));

        // Determine if currently within Mon - Sat 9:00 - 19:00 IST
        const istParts = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour12: false,
          hour: "numeric",
          weekday: "short",
        }).formatToParts(now);

        const weekdayPart = istParts.find((p) => p.type === "weekday")?.value;
        const hourPart = parseInt(istParts.find((p) => p.type === "hour")?.value || "12", 10);

        const isWeekday = weekdayPart !== "Sun";
        const isWorkingHour = hourPart >= 9 && hourPart < 19;
        setIsOpenNow(isWeekday && isWorkingHour);
      } catch {
        setIstTime("Mon - Sat 9:00 - 19:00 IST");
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setSubmitError("Please fill in your name, email, and message.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/sendMail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          projectDetails: `Service Interest: ${formState.service}\nPhone: ${formState.phone || "Not provided"}\nMessage: ${formState.message}`,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to send inquiry via automated service. Please email us directly.");
      }

      setSubmitSuccess(true);
      setFormState({
        name: "",
        email: "",
        phone: "",
        service: "Custom CRM, ERP & Business Software",
        message: "",
      });
      setTimeout(() => setSubmitSuccess(false), 6000);
    } catch (err) {
      setSubmitError(
        err.message || "Unable to send inquiry automatically. Please email us directly at aavienai@gmail.com or message us on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="avien-contact">
      <div className="avien-contact__glow" aria-hidden="true" />
      <div className="avien-contact__wrap">
        <section className="avien-contact__hero">
          <motion.div className="avien-contact__intro" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <p className="avien-contact__eyebrow"><span /> CONTACT / VADODARA, INDIA</p>
            <h1>Have a project in mind?<br /><span>Let&apos;s talk.</span></h1>
            <p className="avien-contact__lead">Whether you need custom CRM &amp; ERP software, AI-driven automation, or technical research support for your Master&apos;s or PhD, connect directly with our engineering team.</p>
            <a className="avien-contact__calendar-link" href="/agency#consultation-calendar"><span>Choose a time for a call</span><HiOutlineArrowRight aria-hidden="true" /></a>
          </motion.div>
          <motion.aside className="avien-contact__direct" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.1 }} aria-label="Direct contact details">
            <p className="avien-contact__direct-label">DIRECT CONTACT</p>
            <a className="avien-contact__phone" href="tel:+916353279323">+91 63532 79323</a>
            <a className="avien-contact__email" href="mailto:aavienai@gmail.com">aavienai@gmail.com</a>
            <div className="avien-contact__hours"><span className={`avien-contact__status ${isOpenNow ? "is-open" : ""}`} /><div><strong>{isOpenNow ? "Available now" : "Currently offline"}</strong><span>Mon–Sat, 9:00–19:00 IST · Current time: {istTime}</span></div></div>
            <a className="avien-contact__whatsapp" href="https://wa.me/916353279323?text=Hello%20Avien%20AI%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer"><BsWhatsapp aria-hidden="true" /> Message us on WhatsApp</a>
          </motion.aside>
        </section>

        <section className="avien-contact__inquiry" aria-labelledby="contact-inquiry-title">
          <motion.div className="avien-contact__form-intro" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55 }}>
            <p className="avien-contact__eyebrow">PROJECT INQUIRY</p>
            <h2 id="contact-inquiry-title">Give us the<br /><span>useful details.</span></h2>
            <p>Tell us what you are building, the workflow you want to improve, or where you are in your research. We’ll review your note and respond directly.</p>
            <div className="avien-contact__reply-note"><span>01</span><p>RFPs, technical briefs, and early-stage ideas are all welcome. NDAs are available before project kickoff.</p></div>
          </motion.div>
          <motion.div className="avien-contact__form-wrap" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, delay: 0.08 }}>
            {submitSuccess && <div className="avien-contact__alert is-success" role="status"><HiOutlineCheck aria-hidden="true" /> Your inquiry has been sent. We’ll be in touch shortly.</div>}
            {submitError && <div className="avien-contact__alert is-error" role="alert">{submitError}</div>}
            <form onSubmit={handleSubmit} className="avien-contact__form">
              <div className="avien-contact__field-row">
                <label className="avien-contact__field">Your name <span>*</span><input type="text" name="name" autoComplete="name" value={formState.name} onChange={handleFormChange} placeholder="Name" required /></label>
                <label className="avien-contact__field">Email address <span>*</span><input type="email" name="email" autoComplete="email" value={formState.email} onChange={handleFormChange} placeholder="you@company.com" required /></label>
              </div>
              <div className="avien-contact__field-row">
                <label className="avien-contact__field">Phone / WhatsApp<input type="tel" name="phone" autoComplete="tel" value={formState.phone} onChange={handleFormChange} placeholder="+91 98765 43210" /></label>
                <label className="avien-contact__field">I’m contacting about<select name="service" value={formState.service} onChange={handleFormChange}>
                  <option value="Custom CRM, ERP & Business Software">Custom CRM, ERP &amp; Business Software</option>
                  <option value="Master's & PhD Technical Research Support">Master&apos;s &amp; PhD Research Support</option>
                  <option value="AI Solutions & Workflow Automation">AI Solutions &amp; Workflow Automation</option>
                  <option value="Web Architecture & Full-Stack Development">Web Application Development</option>
                  <option value="E-Commerce Engineering">E-Commerce Engineering</option>
                  <option value="General Inquiry / Partnership">General inquiry / partnership</option>
                </select></label>
              </div>
              <label className="avien-contact__field">A little about the project <span>*</span><textarea name="message" value={formState.message} onChange={handleFormChange} placeholder="What are you looking to build, solve, or research?" required /></label>
              <div className="avien-contact__form-submit"><p>We’ll only use these details to respond to your inquiry.</p><button type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send inquiry"}<HiOutlineArrowRight aria-hidden="true" /></button></div>
            </form>
          </motion.div>
        </section>

        <section className="avien-contact__location" aria-labelledby="contact-location-title">
          <div className="avien-contact__location-copy">
            <p className="avien-contact__eyebrow">OUR OFFICE</p>
            <h2 id="contact-location-title">Vadodara,<br /><span>Gujarat.</span></h2>
            <p>In-person client sessions are available by prior appointment. We serve businesses across India and work with clients worldwide.</p>
            <address>Radha Residency, Tower 3, I/403,<br />Air Force Area, Vadodara,<br />Gujarat 390014, India</address>
            <a href="https://www.google.com/maps/search/?api=1&query=Radha+Residency+Vadodara+Gujarat+390014" target="_blank" rel="noopener noreferrer">Get directions <HiOutlineArrowRight aria-hidden="true" /></a>
          </div>
          <div className="avien-contact__map"><iframe title="Avien AI office in Vadodara, Gujarat" src="https://maps.google.com/maps?q=Radha%20Residency%2C%20Air%20Force%20Area%2C%20Vadodara%2C%20Gujarat%20390014&t=&z=14&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        </section>
      </div>
    </main>
  );
};

export default Contact;
