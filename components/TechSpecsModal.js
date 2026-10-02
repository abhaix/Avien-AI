import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiX } from "react-icons/hi";
import { HiArrowUpRight } from "react-icons/hi2";

const TechSpecsModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="specs-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="specs-modal-card"
          initial={{ scale: 0.94, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.94, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="specs-modal-close"
            onClick={onClose}
            aria-label="Close Specs Modal"
          >
            <HiX />
          </button>

          <div className="modal-hero-cover">
            <img
              src={project.cover}
              alt={project.title}
              className="modal-cover-img"
              loading="lazy"
              decoding="async"
            />
            <div className="modal-cover-gradient" />
            <div className="modal-hero-text">
              <span className="modal-sub">
                {project.category} // {project.year}
              </span>
              <h3 className="modal-name">{project.title}</h3>
              <span className="modal-client">{project.client}</span>
            </div>
          </div>

          <div className="modal-body-content">
            <div className="spec-desc-block">
              <h4 className="spec-label">SYSTEM ARCHITECTURE BRIEF</h4>
              <p className="spec-text">{project.description}</p>
            </div>

            <div className="spec-stats-row">
              <div className="stat-box">
                <span className="s-label">VERIFIED DOMAIN</span>
                <span className="s-val">{project.domain}</span>
              </div>
              <div className="stat-box">
                <span className="s-label">MEASURABLE IMPACT</span>
                <span className="s-val green">{project.impact}</span>
              </div>
              <div className="stat-box">
                <span className="s-label">VERTICAL</span>
                <span className="s-val">{project.category}</span>
              </div>
              <div className="stat-box">
                <span className="s-label">STATUS</span>
                <span className="s-val live">● Active Live Production</span>
              </div>
            </div>

            <div className="spec-desc-block">
              <h4 className="spec-label">ENGINEERING &amp; TECH STACK</h4>
              <div className="modal-tech-pills">
                {project.stack.map((item, idx) => (
                  <span key={idx} className="m-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="modal-footer-actions">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-launch-btn"
              >
                <span>LAUNCH PRODUCTION DEPLOYMENT</span>
                <HiArrowUpRight className="icon" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TechSpecsModal;
