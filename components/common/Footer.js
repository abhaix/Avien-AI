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
import { HiPhone, HiMail } from "react-icons/hi";

const Footer = () => {
  const scrollToTop = () => {
    if (typeof window !== "undefined" && window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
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
            <a href="mailto:aavienai@gmail.com" className="cyber-footer__cta-btn">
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
                  src="/images/logo_symbol.webp"
                  alt="Avien AI Logo"
                  width="59"
                  height="36"
                  className="footer-logo-icon"
                />
                <TitleLogo title="Avien" caption=" AI" className="logobg" />
              </Link>
            </div>
            <p className="cyber-footer__desc">
              Custom CRM, ERP, and business software for companies, alongside technical research support for master's and PhD students.
            </p>

            <div className="cyber-footer__contact-info">
              <a href="tel:+916353279323" className="cyber-footer__contact-item">
                <HiPhone className="item-icon" />
                <span>+91 6353279323</span>
              </a>
              <a href="mailto:aavienai@gmail.com" className="cyber-footer__contact-item">
                <HiMail className="item-icon" />
                <span>aavienai@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="cyber-footer__col cyber-footer__col--company">
            <h4 className="cyber-footer__col-title">COMPANY</h4>
            <ul className="cyber-footer__links">
              <li><Link href="/agency">About Agency</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/showcase">Showcase &amp; Cases</Link></li>
              <li><Link href="/blogs">Research &amp; Blog</Link></li>
              <li><Link href="/services">Services &amp; Stack</Link></li>
            </ul>
          </div>

          {/* Column 3: AI Services & Solutions */}
          <div className="cyber-footer__col cyber-footer__col--solutions">
            <h4 className="cyber-footer__col-title">SOLUTIONS</h4>
            <ul className="cyber-footer__links">
              <li><Link href="/custom-software">Custom CRM &amp; ERP software</Link></li>
              <li><Link href="/research-support">Master&apos;s &amp; PhD research support</Link></li>
              <li><Link href="/services#ai-automation">AI automation</Link></li>
              <li><Link href="/services#web-engineering">Web application development</Link></li>
              <li><Link href="/services#e-commerce">E-commerce engineering</Link></li>
            </ul>
            <h4 className="cyber-footer__col-title" style={{ marginTop: "22px" }}>EDTECH</h4>
            <ul className="cyber-footer__links">
              <li><Link href="/edtech">EdTech Overview</Link></li>
              <li><Link href="/edtech/machine-learning-deep-learning">ML &amp; Deep Learning</Link></li>
              <li><Link href="/edtech/building-fine-tuning-llms">Building &amp; Fine-Tuning LLMs</Link></li>
              <li><Link href="/edtech/rag-agentic-ai">RAG &amp; Agentic AI</Link></li>
              <li><Link href="/edtech/training">College &amp; Company Training</Link></li>
            </ul>
          </div>

          {/* Column 4: Connect & Live Status */}
          <div className="cyber-footer__col cyber-footer__col--connect">
            <h4 className="cyber-footer__col-title">CONNECT</h4>
            <div className="cyber-footer__socials">
              {/* <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="cyber-footer__social-link"
              >
                <BsFacebook />
              </a> */}
              <a
                href="https://github.com/Avien-ai"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="cyber-footer__social-link"
              >
                <AiFillGithub />
              </a>
              <a
                href="https://www.instagram.com/avien_ai"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="cyber-footer__social-link"
              >
                <AiFillInstagram />
              </a>
              <a
                href="https://linkedin.com/company/avien-ai/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="cyber-footer__social-link"
              >
                <AiFillLinkedin />
              </a>
            </div>
          </div>
        </div>

        {/* Large Watermark Typography */}
        <div className="cyber-footer__watermark-wrap">
          <p className="cyber-footer__watermark">AVIEN AI</p>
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
