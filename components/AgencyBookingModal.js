import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiOutlineSparkles, HiOutlineCalendar, HiOutlineCheck, HiOutlineArrowRight } from "react-icons/hi";

const AgencyBookingModal = ({
  showBookingModal,
  setShowBookingModal,
  isBooked,
  setIsBooked,
  bookingName,
  setBookingName,
  bookingEmail,
  setBookingEmail,
  bookingPhone,
  setBookingPhone,
  bookingNote,
  setBookingNote,
  handleConfirmBooking,
  currentMonthName,
  selectedDay,
  currentYear,
  selectedTimeSlot,
  selectedTimeLabel,
  selectedAppointmentLabel,
  timezoneCity,
  timezoneLabel,
  isSubmitting,
  bookingError,
}) => {
  if (!showBookingModal) return null;

  return (
    <AnimatePresence>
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
              <h3 className="success-modal-title">Request received</h3>
              <p className="success-modal-desc">
                Your consultation request has been saved. Our team will contact you to confirm the call on{" "}
                <strong>
                  {selectedAppointmentLabel || `${currentMonthName} ${selectedDay}, ${currentYear} at ${selectedTimeLabel || selectedTimeSlot}`} ({timezoneLabel || timezoneCity})
                </strong>
                . This is a request, not a confirmed calendar invitation.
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
                  <HiOutlineSparkles /> CONSULTATION REQUEST
                </span>
                <h3 className="modal-main-title">Request a consultation</h3>
                <p className="modal-slot-display">
                  <HiOutlineCalendar className="icon" />{" "}
                  <strong>
                    {selectedAppointmentLabel || `${currentMonthName} ${selectedDay}, ${currentYear}`}
                  </strong>{" "}
                  {!selectedAppointmentLabel && <>at <strong>{selectedTimeLabel || selectedTimeSlot}</strong> </>}({timezoneLabel || timezoneCity})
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
                  <label>Phone / WhatsApp number *</label>
                  <input
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    value={bookingPhone}
                    onChange={(e) => setBookingPhone(e.target.value)}
                    placeholder="e.g. +1 555 123 4567"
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

                {bookingError && <p className="booking-form-error" role="alert">{bookingError}</p>}

                <button type="submit" className="confirm-booking-btn" disabled={isSubmitting}>
                  <span>{isSubmitting ? "Saving your request…" : "Request this consultation"}</span>
                  {!isSubmitting && <HiOutlineArrowRight />}
                </button>
                <span className="privacy-reassurance">
                  Our team will use these details to follow up on your consultation request.
                </span>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AgencyBookingModal;
