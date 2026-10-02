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
  bookingNote,
  setBookingNote,
  handleConfirmBooking,
  currentMonthName,
  selectedDay,
  currentYear,
  selectedTimeSlot,
  timezoneCity,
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
              <h3 className="success-modal-title">Consultation Reserved!</h3>
              <p className="success-modal-desc">
                You are scheduled for a direct 30-minute discovery call with Alexander Black on{" "}
                <strong>
                  {currentMonthName} {selectedDay}, {currentYear} at {selectedTimeSlot} ({timezoneCity})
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
                    {currentMonthName} {selectedDay}, {currentYear}
                  </strong>{" "}
                  at <strong>{selectedTimeSlot}</strong> ({timezoneCity})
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
    </AnimatePresence>
  );
};

export default AgencyBookingModal;
