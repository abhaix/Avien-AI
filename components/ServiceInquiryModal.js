import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiX } from "react-icons/hi";
import { HiArrowUpRight } from "react-icons/hi2";

const ServiceInquiryModal = ({
  selectedService,
  onClose,
  inquirySubmitted,
  formState,
  setFormState,
  handleInquirySubmit,
}) => {
  if (!selectedService) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="scroll-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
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
            onClick={onClose}
            aria-label="Close"
          >
            <HiX />
          </button>

          {inquirySubmitted ? (
            <div className="inquiry-success">
              <h3>Inquiry Received</h3>
              <p>
                Thank you. We have received your request regarding{" "}
                <strong>{selectedService.title}</strong>. Our lead engineer will
                contact you shortly.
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
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>EMAIL ADDRESS</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>PHONE / WHATSAPP (OPTIONAL)</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState({ ...formState, phone: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>PROJECT NOTES / REQUIREMENTS</label>
                  <textarea
                    rows={4}
                    placeholder="Briefly describe your scope or timeline..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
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
    </AnimatePresence>
  );
};

export default ServiceInquiryModal;
