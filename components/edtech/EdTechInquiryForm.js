import { useEffect, useState } from "react";
import { HiOutlineArrowRight, HiOutlineCheck } from "react-icons/hi";
import { BsWhatsapp } from "react-icons/bs";
import { EDTECH_INQUIRY_OPTIONS, EDTECH_META } from "@/lib/edtech-data";

export default function EdTechInquiryForm({
  defaultInterest = EDTECH_INQUIRY_OPTIONS[0],
  eyebrow = "EDTECH INQUIRY",
  headingLine1 = "Ask about a track",
  headingLine2 = "or custom workshop.",
  introText = "Share which track or workshop topic you are interested in. We will follow up with schedule details, fees, and next steps.",
}) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    interest: defaultInterest,
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    setFormState((prev) => ({ ...prev, interest: defaultInterest }));
  }, [defaultInterest]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMsg = formState.message.trim();

    if (trimmedName.length < 2 || !trimmedEmail || trimmedMsg.length < 5) {
      setSubmitError("Please enter your name, a valid email address, and your inquiry details.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");
    setSubmitSuccess(false);

    try {
      const response = await fetch("/api/sendMail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: formState.phone.trim(),
          organization: formState.organization.trim(),
          projectDetails: `Vertical: EdTech\nProgram / Interest: ${formState.interest}\n\nMessage:\n${trimmedMsg}`,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          data.message || "Unable to send inquiry right now. Please email or message us directly."
        );
      }

      setSubmitSuccess(true);
      setFormState({
        name: "",
        email: "",
        phone: "",
        organization: "",
        interest: defaultInterest,
        message: "",
      });
    } catch (err) {
      setSubmitError(
        err.message ||
          "Unable to send inquiry right now. Please email aavienai@gmail.com or message us on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="edtech-inquiry"
      className="seo-landing__section edtech-inquiry-section"
      aria-labelledby="edtech-inquiry-title"
    >
      <div className="avien-contact__inquiry edtech-inquiry-grid">
        <div className="avien-contact__form-intro">
          <p className="avien-contact__eyebrow">{eyebrow}</p>
          <h2 id="edtech-inquiry-title">
            {headingLine1}
            <br />
            <span>{headingLine2}</span>
          </h2>
          <p>{introText}</p>
          <div className="edtech-direct-links">
            <a href={EDTECH_META.phoneHref}>{EDTECH_META.phone}</a>
            <a href="mailto:aavienai@gmail.com">aavienai@gmail.com</a>
            <a href="mailto:patelabhay6980@gmail.com">patelabhay6980@gmail.com</a>
            <a
              className="avien-contact__whatsapp"
              href={EDTECH_META.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <BsWhatsapp aria-hidden="true" /> Message on WhatsApp
            </a>
          </div>
        </div>

        <div className="avien-contact__form-wrap">
          {submitSuccess && (
            <div className="avien-contact__alert is-success" role="status">
              <HiOutlineCheck aria-hidden="true" /> Your EdTech inquiry has been sent. We will reply
              shortly.
            </div>
          )}
          {submitError && (
            <div className="avien-contact__alert is-error" role="alert">
              {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="avien-contact__form">
            <div className="avien-contact__field-row">
              <label className="avien-contact__field">
                Your name <span>*</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={formState.name}
                  onChange={handleFormChange}
                  placeholder="Name"
                  required
                />
              </label>
              <label className="avien-contact__field">
                Email address <span>*</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={formState.email}
                  onChange={handleFormChange}
                  placeholder="you@example.com"
                  required
                />
              </label>
            </div>

            <div className="avien-contact__field-row">
              <label className="avien-contact__field">
                Phone / WhatsApp
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  value={formState.phone}
                  onChange={handleFormChange}
                  placeholder="+91 98765 43210"
                />
              </label>
              <label className="avien-contact__field">
                College / Company
                <input
                  type="text"
                  name="organization"
                  autoComplete="organization"
                  value={formState.organization}
                  onChange={handleFormChange}
                  placeholder="Optional"
                />
              </label>
            </div>

            <label className="avien-contact__field">
              Program or workshop
              <select name="interest" value={formState.interest} onChange={handleFormChange}>
                {EDTECH_INQUIRY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <label className="avien-contact__field">
              Questions or workshop requirements <span>*</span>
              <textarea
                name="message"
                value={formState.message}
                onChange={handleFormChange}
                placeholder="Tell us your background, preferred track, or workshop goals for your college or team."
                required
              />
            </label>

            <div className="avien-contact__form-submit">
              <p>We’ll only use these details to respond to your inquiry.</p>
              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending…" : "Send inquiry"}
                <HiOutlineArrowRight aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
