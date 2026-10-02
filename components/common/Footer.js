import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { TitleLogo } from "./Title";
import {
  AiFillInstagram,
  AiFillLinkedin,
  AiFillGithub,
} from "react-icons/ai";
import { BsFacebook } from "react-icons/bs";
import { HiArrowUpRight } from "react-icons/hi2";
import { HiPhone, HiMail, HiLocationMarker } from "react-icons/hi";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="cyber-footer">
      <div className="cyber-footer__container">
        {/* Top Call-to-Action Banner */}
        <div className="cyber-footer__cta-banner">
          <div className="cyber-footer__cta-left">
            <span className="cyber-footer__tag">(START A PROJECT)</span>
            <h2 className="cyber-footer__cta-title">
              Ready to engineer your <br />
              <span className="cta-highlight">unfair advantage?</span>
            </h2>
          </div>
          <div className="cyber-footer__cta-right">
            <a href="mailto:hello@avien.ai" className="cyber-footer__cta-btn">
              <span>GET IN TOUCH</span>
              <HiArrowUpRight className="cta-icon" />
            </a>
          </div>
        </div>

        {/* Main 4-Column Grid */}
        <div className="cyber-footer__grid">
          {/* Column 1: Brand Info & Contact */}
          <div className="cyber-footer__col cyber-footer__col--brand">
            <div className="cyber-footer__logo-wrap">
              <Link href="/" className="footer-logo-link">
                <img
                  src="/images/logo_symbol.png"
                  alt="Avien AI Logo"
                  className="footer-logo-icon"
                />
                <TitleLogo title="Avien" caption=" AI" className="logobg" />
              </Link>
            </div>
            <p className="cyber-footer__desc">
              Engineering next-generation AI agents, autonomous multi-agent swarms, and enterprise neural knowledge engines.
            </p>

            <div className="cyber-footer__contact-info">
              <a href="tel:+919106952894" className="cyber-footer__contact-item">
                <HiPhone className="item-icon" />
                <span>+91 9106952894</span>
              </a>
              <a href="mailto:hello@avien.ai" className="cyber-footer__contact-item">
                <HiMail className="item-icon" />
                <span>hello@avien.ai</span>
              </a>
              <div className="cyber-footer__contact-item">
                <HiLocationMarker className="item-icon" />
                <span>New York, USA • India</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="cyber-footer__col cyber-footer__col--company">
            <h4 className="cyber-footer__col-title">COMPANY</h4>
            <ul className="cyber-footer__links">
              <li><Link href="/agency">About Agency</Link></li>
              <li><Link href="/showcase">Showcase &amp; Cases</Link></li>
              <li><Link href="/blogs">Research &amp; Blog</Link></li>
              <li><Link href="/services">Services &amp; Stack</Link></li>
            </ul>
          </div>

          {/* Column 3: AI Services & Solutions */}
          <div className="cyber-footer__col cyber-footer__col--solutions">
            <h4 className="cyber-footer__col-title">SOLUTIONS</h4>
            <ul className="cyber-footer__links">
              <li><Link href="/services">Autonomous AI Swarms</Link></li>
              <li><Link href="/services">Enterprise RAG Engines</Link></li>
              <li><Link href="/services">LLM Quantization &amp; Edge</Link></li>
              <li><Link href="/services">Computer Vision Inspection</Link></li>
              <li><Link href="/services">Custom Web Development</Link></li>
              <li><Link href="/services">Cloud &amp; DevOps Scale</Link></li>
            </ul>
          </div>

          {/* Column 4: Connect & Live Status */}
          <div className="cyber-footer__col cyber-footer__col--connect">
            <h4 className="cyber-footer__col-title">CONNECT</h4>
            <div className="cyber-footer__socials">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="cyber-footer__social-link"
              >
                <BsFacebook />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="cyber-footer__social-link"
              >
                <AiFillGithub />
              </a>
              <a
                href="https://www.instagram.com/avien_ai_official"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="cyber-footer__social-link"
              >
                <AiFillInstagram />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="cyber-footer__social-link"
              >
                <AiFillLinkedin />
              </a>
            </div>

            {/* System Status Pill */}
            <div className="cyber-footer__status-badge">
              <span className="status-pulse" />
              <span>SYSTEMS: 100% OPERATIONAL</span>
            </div>
          </div>
        </div>

        {/* Large Watermark Typography */}
        <div className="cyber-footer__watermark-wrap">
          <h1 className="cyber-footer__watermark">AVIEN AI</h1>
          <button onClick={scrollToTop} className="cyber-footer__back-top" aria-label="Back to Top">
            <HiArrowUpRight className="top-arrow" />
            <span>TOP</span>
          </button>
        </div>

        {/* Bottom Legal Bar */}
        <div className="cyber-footer__legal-bar">
          <span className="cyber-footer__copy">
            © {new Date().getFullYear()} AVIEN AI. ALL RIGHTS RESERVED.
          </span>
          <div className="cyber-footer__legal-links">
            <Link href="/privacy">PRIVACY POLICY</Link>
            <span className="sep">•</span>
            <Link href="/terms">TERMS OF SERVICE</Link>
            <span className="sep">•</span>
            <Link href="/security">SECURITY</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
