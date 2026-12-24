import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Banner from "@/components/Banner";
import Expertise from "@/components/Expertise";
import Testimonial from "@/components/Testimonial";
import { BlogCard } from "@/components/router";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import CinematicHero from "@/components/CinematicHero";
import ProcessSequence from "@/components/ProcessSequence";
import WhoWeAre from "@/components/WhoWeAre";
import LazySection from "@/components/common/LazySection";
import { EDTECH_META, EDTECH_TRACKS } from "@/lib/edtech-data";
import edtechStyles from "@/styles/EdTech.module.scss";

const ShowCase = dynamic(() => import("@/components/ShowCase"), { ssr: false });

const TECH_PARTNERS = [
  ["React", "Next.js"],
  ["TypeScript", "Node.js"],
  ["Python", "PyTorch"],
  ["LLM & AI", "LangChain"],
  ["Machine Learning", "n8n"],
  ["Supabase", "PostgreSQL"],
  ["AWS", "Docker"],
  ["OpenAI / RAG", "FastAPI"],
];

const Hero = ({ blogs = [] }) => {
  const [flippedCards, setFlippedCards] = useState({});

  // Automated sequential auto-flip loop across all cards
  useEffect(() => {
    let currentIndex = 0;
    let timer = null;

    const stepFlip = () => {
      if (currentIndex < TECH_PARTNERS.length) {
        const idx = currentIndex;
        setFlippedCards((prev) => ({
          ...prev,
          [idx]: !prev[idx],
        }));
        currentIndex++;
        // 1.5 second interval between each card flipping from first to last
        timer = setTimeout(stepFlip, 200);
      } else {
        // After the last card flips, wait 2 seconds before starting next cycle from first card
        timer = setTimeout(() => {
          currentIndex = 0;
          stepFlip();
        }, 2000);
      }
    };

    timer = setTimeout(stepFlip, 1500);

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {/* ✅ Hero Section with Scroll Sequence */}
      <CinematicHero />

      {/* ✅ Technologies Partner Grid Section */}
      <section className="section gr">
        <div className="spacer-xxl"></div>

        <div className="container">
          <div className="bottom-grid _1 grd">
            <p className="top-text">(Technologies)</p>
            <div className="circle-divider"></div>
            <p className="top-text">2024–26©</p>
            <div className="circle-divider"></div>
          </div>

          <div className="margin-50">
            <div className="partner-grid">
              {TECH_PARTNERS.map(([front, back], index) => {
                const isFlipped = Boolean(flippedCards[index]);
                return (
                  <div className="partner-card" key={index}>
                    <div className="card-container">
                      <div
                        className={`card-wrapper _0${index + 1} ${isFlipped ? "is-flipped" : ""}`}
                        onClick={() =>
                          setFlippedCards((prev) => ({
                            ...prev,
                            [index]: !prev[index],
                          }))
                        }
                      >
                        <div className="card-side">
                          <div className="front-logo">
                            <span>{front}</span>
                          </div>
                        </div>

                        <div className="card-side is-back">
                          <div className="back-logo">
                            <span>{back}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="spacer-xxl"></div>
      </section>

      {/* ✅ Our Work - Scroll Showcase Sequence */}
      <ProcessSequence />

      {/* ✅ Who We Are Section */}
      <WhoWeAre />

      {/* ✅ Services / Our Expertise Scroll Section */}
      <Expertise />

      <section className="inquiry-guide section gr">
        <div className="container">
          <p className="top-text">(A useful first conversation)</p>
          <h2>Start with the problem you need to solve</h2>
          <p className="inquiry-guide__intro">
            A few details help us understand whether your needs are a fit and what questions to cover next.
          </p>
          <div className="inquiry-guide__grid">
            <article>
              <h3>For a business software project</h3>
              <p>Describe the current workflow, teams and users, existing tools, and integrations you need.</p>
              <Link href="/custom-software">Custom CRM, ERP &amp; business software</Link>
            </article>
            <article>
              <h3>For postgraduate research support</h3>
              <p>Share your degree and research area, current stage, specific support needed, and target date.</p>
              <Link href="/research-support">Master’s &amp; PhD research support</Link>
            </article>
          </div>
        </div>
      </section>

      <section className={edtechStyles.homeSection} aria-labelledby="home-edtech-title">
        <div className="container">
          <div className={edtechStyles.homeHead}>
            <div>
              <p className={edtechStyles.eyebrow}>AVIEN AI EDTECH · {EDTECH_META.format.toUpperCase()}</p>
              <h2 id="home-edtech-title">Live AI &amp; Machine Learning training</h2>
              <p>{EDTECH_META.tagline}</p>
              <p className={edtechStyles.homeSubnote}>
                For students, developers, working professionals, colleges, and company teams. Start
                with ML &amp; DL then LLMs, or take RAG &amp; Agentic AI separately with Python
                basics.
              </p>
            </div>
            <div className={edtechStyles.heroActions}>
              <Link href="/edtech" className={edtechStyles.primaryBtn}>
                EdTech overview →
              </Link>
              <Link href="/edtech/training" className={edtechStyles.textLink}>
                College &amp; company training →
              </Link>
            </div>
          </div>

          <ol className={edtechStyles.trackList}>
            {EDTECH_TRACKS.map((track, idx) => (
              <li className={edtechStyles.trackRow} key={track.id}>
                <div className={edtechStyles.trackNum}>0{idx + 1}</div>
                <div className={edtechStyles.trackMain}>
                  <h3>
                    <Link href={track.href}>{track.title}</Link>
                  </h3>
                  <p>{track.overview}</p>
                </div>
                <div className={edtechStyles.trackSpecs}>
                  <div>
                    <span>Duration</span>
                    {track.duration} · {track.format}
                  </div>
                  <div>
                    <span>Tools</span>
                    {track.tools.join(", ")}
                  </div>
                  <div>
                    <span>Projects</span>
                    {track.projects.join(", ")}
                  </div>
                </div>
                <div className={edtechStyles.trackAction}>
                  <Link href={track.href} className={edtechStyles.textLink}>
                    View track →
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ✅ Banner Section */}
      <LazySection minHeight="250px">
        <motion.section
          className="banner-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Banner />
        </motion.section>
      </LazySection>

      {/* WHAT CLIENTS SAY ABOUT OUR WORK */}
      <Testimonial />

      {/* ✅ Selected Cases (ShowCase) */}
      <LazySection minHeight="500px">
        <motion.section
          className="showcase-section"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <ShowCase />
        </motion.section>
      </LazySection>

      {/* ✅ Blog / Latest News & Articles Section */}
      <LazySection minHeight="400px">
        <BlogCard blogs={blogs} />
      </LazySection>
    </>
  );
};

export default Hero;
