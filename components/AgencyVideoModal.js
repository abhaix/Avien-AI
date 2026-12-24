import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiOutlinePlay } from "react-icons/hi";

// Set your hosted/local founder video path here (e.g. "/videos/founder-film.mp4")
export const FOUNDER_VIDEO_SRC = "";

const AgencyVideoModal = ({ isOpen, onClose, videoSrc = FOUNDER_VIDEO_SRC }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="video-modal-backdrop" onClick={onClose}>
        <motion.div
          className="video-modal-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Avien AI Founder Video"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="video-modal-close"
            aria-label="Close video"
          >
            <HiX />
          </button>
          <div className="video-wrapper">
            {videoSrc ? (
              <video
                src={videoSrc}
                controls
                autoPlay
                playsInline
                style={{ width: "100%", height: "100%", borderRadius: "12px" }}
              />
            ) : (
              <div className="video-placeholder-display">
                <HiOutlinePlay className="large-play-icon" />
                <h4>Avien AI Founder Film</h4>
                <p>Founder video path is not configured yet.</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AgencyVideoModal;
