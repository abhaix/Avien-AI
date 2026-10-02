import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiOutlineSearch, HiX } from "react-icons/hi";
import { fetchWithCache } from "@/lib/apiCache";

// Categories configured for the editorial journal
const CATEGORIES = [
  { slug: "All", label: "All articles" },
  { slug: "Design", label: "Design" },
  { slug: "Technology", label: "Technology" },
  { slug: "Marketing", label: "Marketing" },
];

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchWithCache("/api/blogs")
      .then((data) => {
        setBlogs(Array.isArray(data) ? data : []);
      })
      .catch((error) => console.error("Error fetching blogs:", error));
  }, []);

  // Filtered blogs based on active category & search query
  const filteredBlogs = useMemo(() => {
    return blogs.filter((item) => {
      const cat = (item.category || item.catgeory || "Technology").toLowerCase();
      
      const matchesCategory =
        activeCategory === "All" ||
        (activeCategory === "Technology" && cat.includes("tech")) ||
        (activeCategory === "Design" && cat.includes("design")) ||
        (activeCategory === "Marketing" && (cat.includes("market") || cat.includes("growth")));

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        (item.title && item.title.toLowerCase().includes(q)) ||
        (item.mainDescription1 && item.mainDescription1.toLowerCase().includes(q)) ||
        (item.author && item.author.toLowerCase().includes(q)) ||
        (item.category && item.category.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [blogs, activeCategory, searchQuery]);

  // Lead popular article (Item 0) and side popular articles (Items 1, 2, 3)
  const popularLead = blogs.length > 0 ? blogs[0] : null;
  const popularSide = blogs.length > 1 ? blogs.slice(1, 4) : [];

  // All articles list for the lower 3-column grid
  const allArticlesList = filteredBlogs;

  return (
    <div className="ref-blog-universe">
      {/* Background Ambient Grid Texture */}
      <div className="ref-ambient-grid" />

      {/* =================================================================
          1. HEADER BILLBOARD WITH AMBIENT WHITE SHADE GLOW
          ================================================================= */}
      <section className="ref-hero-header">
        <div className="container">
          <motion.div
            className="ref-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="ref-pill-row">
              <span className="ref-frosted-pill">
                <span className="ref-pulse-dot" />
                (Journal &amp; Perspectives)
              </span>
              <span className="ref-code-tag">[ AVIEN AI ARCHIVE // 2026 ]</span>
            </div>

            <h1 className="ref-main-title">
              Our views on marketing,{" "}
              <span className="ref-title-gradient">design &amp; technology.</span>
            </h1>

            <p className="ref-main-sub">
              Rigorous analysis, architectural blueprints, and strategic perspectives on building
              high-growth intelligent platforms, luxury design systems, and resilient engineering.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =================================================================
          2. POPULAR ARTICLES SECTION (EXACT MATCH FOR REFERENCE IMAGE 1)
             Left: 1 Big Featured Story (Image + Title + Excerpt + Author/Time)
             Right: 3 Horizontal Stories (Image + Title + Author/Time)
          ================================================================= */}
      {popularLead && (
        <section className="ref-popular-section">
          <div className="container">
            <div className="ref-section-heading-row">
              <h2 className="ref-section-heading">Popular articles</h2>
            </div>

            <div className="ref-popular-grid">
              {/* Left Column: Big Lead Article */}
              <div className="popular-lead-col">
                <Link href={`/blogs/${popularLead.id}`} className="popular-lead-link">
                  <div className="lead-image-frame">
                    <img
                      src={popularLead.cover || "/images/llm.webp"}
                      alt={popularLead.title}
                      className="lead-img"
                    />
                    <div className="media-hover-overlay" />
                    <span className="lead-category-chip">
                      {(popularLead.category || "Design").toUpperCase()}
                    </span>
                  </div>

                  <h3 className="lead-title">{popularLead.title}</h3>

                  <p className="lead-excerpt">
                    {popularLead.mainDescription1 ||
                      popularLead.description1 ||
                      "You just raised. The balance sheet looks healthy for the first time, and design is finally an investment you can afford. Then comes the question that splits founding teams..."}
                  </p>

                  <div className="lead-author-row">
                    <div className="author-meta-left">
                      <img
                        src={popularLead.authorAvatar || "/images/t1.jpg"}
                        alt={popularLead.author || "Alexander B."}
                        className="author-avatar"
                      />
                      <span className="author-name">
                        {popularLead.author || "Alexander Black"}
                      </span>
                    </div>
                    <span className="read-time">
                      {popularLead.readTime || "Read time 5 min"}
                    </span>
                  </div>
                </Link>
              </div>

              {/* Right Column: 3 Horizontal Stacked Stories */}
              <div className="popular-side-col">
                {popularSide.map((item, idx) => (
                  <Link
                    key={item.id || idx}
                    href={`/blogs/${item.id}`}
                    className="popular-side-row"
                  >
                    <div className="side-thumb-frame">
                      <img
                        src={item.cover || "/images/b1.webp"}
                        alt={item.title}
                        className="side-thumb-img"
                      />
                      <div className="media-hover-overlay" />
                    </div>

                    <div className="side-content">
                      <h4 className="side-title">{item.title}</h4>

                      <div className="side-author-row">
                        <div className="author-meta-left">
                          <img
                            src={item.authorAvatar || `/images/t${idx + 2}.jpg`}
                            alt={item.author || "Arthur H."}
                            className="author-avatar-sm"
                          />
                          <span className="author-name">
                            {item.author || "Arthur H."}
                          </span>
                        </div>
                        <span className="read-time">
                          {item.readTime || "Read time 6 min"}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =================================================================
          3. CATEGORY FILTER & SEARCH CONTROLS
          ================================================================= */}
      <nav className="ref-filter-nav">
        <div className="container">
          <div className="filter-inner-bar">
            {/* Filter Pills */}
            <div className="filter-pills-row">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    onClick={() => setActiveCategory(cat.slug)}
                    className={`filter-pill-btn ${isActive ? "active" : ""}`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Quick Search */}
            <div className="filter-search-box">
              <HiOutlineSearch className="search-ico" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="filter-search-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="search-clear-btn"
                  title="Clear search"
                >
                  <HiX />
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* =================================================================
          4. ALL ARTICLES SECTION (EXACT MATCH FOR REFERENCE IMAGE 2)
             Centered "All articles" title + 3-Column Grid
             16:9 Image + Title + Author Row (Zero Card Container Boxes!)
          ================================================================= */}
      <section className="ref-all-articles-section">
        <div className="container">
          <div className="ref-centered-heading">
            <h2 className="all-articles-title">All articles</h2>
          </div>

          {allArticlesList.length > 0 ? (
            <div className="ref-three-col-grid">
              {allArticlesList.map((item, index) => (
                <article key={item.id || index} className="grid-article-item">
                  <Link href={`/blogs/${item.id}`} className="grid-article-link">
                    {/* 16:9 Media Frame */}
                    <div className="grid-media-frame">
                      <img
                        src={item.cover || "/images/llm.webp"}
                        alt={item.title}
                        className="grid-img"
                      />
                      <div className="media-hover-overlay" />
                      <span className="grid-cat-tag">
                        {(item.category || "Design").toUpperCase()}
                      </span>
                    </div>

                    {/* Headline Directly Below Image */}
                    <h3 className="grid-title">{item.title}</h3>

                    {/* Author & Read Time Directly Below Headline */}
                    <div className="grid-author-row">
                      <div className="author-meta-left">
                        <img
                          src={item.authorAvatar || `/images/t${(index % 4) + 1}.jpg`}
                          alt={item.author || "Arthur H."}
                          className="author-avatar-sm"
                        />
                        <span className="author-name">
                          {item.author || "Alexander Black"}
                        </span>
                      </div>
                      <span className="read-time">
                        {item.readTime || "Read time 6 min"}
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="ref-empty-box">
              <p>No articles found matching &ldquo;{searchQuery}&rdquo;.</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="ref-reset-btn"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;
