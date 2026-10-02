import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiOutlinePlay } from "react-icons/hi";

const AgencyVideoModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="video-modal-backdrop" onClick={onClose}>
        <motion.div
          className="video-modal-dialog"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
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
    </AnimatePresence>
  );
};

export default AgencyVideoModal;
