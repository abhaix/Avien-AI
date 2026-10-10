import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiOutlineArrowRight, HiOutlineClock, HiOutlineTag } from "react-icons/hi";

const BlogCard = ({ blogs = [] }) => {
  if (!Array.isArray(blogs) || blogs.length === 0) {
    return (
      <div className="editorial-blog-empty">
        <p>No research insights or articles available at the moment.</p>
      </div>
    );
  }

  return (
    <section className="editorial-blog-section">
      <div className="editorial-blog-container">
        {/* Top Header Meta Bar */}
        <div className="editorial-blog-meta-bar">
          <div className="editorial-blog-pill">
            <span className="editorial-blog-dot" />
            <span>(AI Research &amp; Insights)</span>
          </div>
          <span className="editorial-blog-code">[ 06 // KNOWLEDGE BASE ]</span>
        </div>

        {/* Section Heading */}
        <div className="editorial-blog-header">
          <h2 className="editorial-blog-title">
            Latest news &amp; <span className="title-gradient">articles</span>
          </h2>
          <p className="editorial-blog-sub">
            Practical guides to choosing and building custom business software, CRM, and ERP systems.
          </p>
        </div>

        {/* Article Cards Grid */}
        <div className="editorial-blog-grid">
          {blogs.map((item, index) => {
            const category = item.category || item.catgeory || "Research";
            const coverImg = item.cover || "/images/llm.webp";
            const dateStr = item.date
              ? new Date(`${item.date}T00:00:00Z`).toLocaleDateString("en", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                  timeZone: "UTC",
                })
              : null;
            const snippet =
              item.description ||
              item.mainDescription1 ||
              item.description1 ||
              "Explore our latest engineering insights on building scalable AI infrastructure.";

            return (
              <motion.div
                key={item.id || index}
                className="editorial-blog-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
              >
                {/* Image Cover Box */}
                <div className="editorial-blog-img-box">
                  <img src={coverImg} alt={item.title} className="editorial-blog-img" />
                  <div className="editorial-blog-overlay" />
                  <span className="editorial-blog-badge">
                    <HiOutlineTag /> {category.toUpperCase()}
                  </span>
                </div>

                {/* Card Details Body */}
                <div className="editorial-blog-body">
                  <div className="editorial-blog-date">
                    <HiOutlineClock />
                    {dateStr && <><span>{dateStr}</span><span className="editorial-blog-sep">•</span></>}
                    <span>{item.readTime || "READ ARTICLE"}</span>
                  </div>

                  <h3 className="editorial-blog-card-title">
                    <Link href={`/blogs/${item.id}`}>{item.title}</Link>
                  </h3>

                  <p className="editorial-blog-snippet">
                    {snippet.length > 140 ? `${snippet.substring(0, 140)}...` : snippet}
                  </p>

                  <Link href={`/blogs/${item.id}`} className="editorial-blog-link">
                    <span>Read Article</span>
                    <HiOutlineArrowRight className="editorial-blog-arrow" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA View All Button */}
        <div className="editorial-blog-footer">
          <Link href="/blogs" className="editorial-blog-all-btn">
            <span>EXPLORE ALL INSIGHTS</span>
            <HiOutlineArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogCard;
