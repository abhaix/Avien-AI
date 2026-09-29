const fs = require('fs');

const scssToAppend = `
/* ==========================================================================
   Bespoke Editorial Blog & Perspectives Page (.blog-editorial-universe)
   "Our views on marketing, design & technology"
   Crafted with White Shade Glow Aura, Kinetic Layout & High-Signal Editorial Cards
   ========================================================================== */

.blog-editorial-universe {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-color: #030509;
  color: #f8fafc;
  overflow: visible;
  padding: 5rem 0 6rem;

  /* Ambient White Shade Glow Aura (Inspired by Who We Are section) */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    max-width: 1300px;
    height: 480px;
    background: radial-gradient(ellipse at 50% 0%, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.02) 45%, rgba(3, 5, 9, 0) 75%);
    pointer-events: none;
    z-index: 1;
  }

  /* Fine Ambient Grid Pattern */
  .blog-ambient-grid {
    position: fixed;
    inset: 0;
    background-image: 
      linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
    background-size: 72px 72px;
    mask-image: radial-gradient(circle at 50% 30%, black 40%, transparent 80%);
    pointer-events: none;
    z-index: 0;
  }

  .container {
    max-width: 1300px;
    margin: 0 auto;
    padding: 0 2.5rem;

    @media (max-width: 768px) {
      padding: 0 1.25rem;
    }
  }

  /* --------------------------------------------------------------------------
     1. HERO BILLBOARD
     -------------------------------------------------------------------------- */
  .blog-hero-section {
    position: relative;
    z-index: 2;
    padding: 2.5rem 0 3.5rem;

    .blog-hero-content {
      max-width: 900px;
      margin: 0 auto;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .blog-pill-wrap {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
      justify-content: center;

      .blog-frosted-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        padding: 0.4rem 1.1rem;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.18);
        border-radius: 30px;
        font-family: "Poppins", sans-serif;
        font-size: 0.82rem;
        font-weight: 600;
        letter-spacing: 0.05em;
        color: #ffffff;
        backdrop-filter: blur(10px);
        box-shadow: 0 4px 20px rgba(255, 255, 255, 0.05);

        .blog-pulse-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: #38bdf8;
          box-shadow: 0 0 10px #38bdf8;
          animation: pulseDot 2s infinite ease-in-out;
        }
      }

      .blog-eyebrow-code {
        font-family: monospace;
        font-size: 0.78rem;
        letter-spacing: 0.12em;
        color: rgba(255, 255, 255, 0.45);
      }
    }

    .blog-hero-title {
      font-family: "Poppins", sans-serif;
      font-size: clamp(2.5rem, 5.2vw, 4.4rem);
      font-weight: 800;
      line-height: 1.1;
      letter-spacing: -0.035em;
      color: #ffffff;
      margin: 0 0 1.25rem;

      .blog-title-monochrome {
        display: inline-block;
        background: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0.38) 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
    }

    .blog-hero-sub {
      font-family: "Poppins", sans-serif;
      font-size: clamp(1rem, 1.35vw, 1.15rem);
      line-height: 1.7;
      color: #94a3b8;
      max-width: 740px;
      margin: 0 auto 2.25rem;
    }

    .blog-metrics-strip {
      display: inline-flex;
      align-items: center;
      gap: 1.5rem;
      padding: 0.65rem 1.6rem;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 50px;
      backdrop-filter: blur(10px);

      @media (max-width: 600px) {
        flex-direction: column;
        gap: 0.5rem;
        border-radius: 16px;
      }

      .metric-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;

        .metric-val {
          font-family: "Poppins", sans-serif;
          font-weight: 700;
          font-size: 0.88rem;
          color: #ffffff;
        }

        .metric-lbl {
          font-family: "Poppins", sans-serif;
          font-size: 0.78rem;
          color: #64748b;
        }
      }

      .metric-divider {
        color: rgba(255, 255, 255, 0.15);
        font-family: monospace;

        @media (max-width: 600px) {
          display: none;
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     2. STICKY CONTROLS & CATEGORY FILTER BAR
     -------------------------------------------------------------------------- */
  .blog-controls-nav {
    position: sticky;
    top: 75px;
    z-index: 100;
    background: rgba(3, 5, 9, 0.94);
    backdrop-filter: blur(16px);
    border-top: 1px solid rgba(255, 255, 255, 0.06);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    padding: 0.85rem 0;
    margin-bottom: 3.5rem;

    .blog-controls-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
      flex-wrap: wrap;

      @media (max-width: 850px) {
        flex-direction: column;
        align-items: stretch;
        gap: 1rem;
      }
    }

    .blog-category-pills {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      overflow-x: auto;
      padding: 0.2rem 0;
      scrollbar-width: none;
      &::-webkit-scrollbar {
        display: none;
      }

      .blog-cat-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.5rem 1.15rem;
        border-radius: 50px;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.09);
        color: #94a3b8;
        font-family: "Poppins", sans-serif;
        font-size: 0.82rem;
        font-weight: 500;
        cursor: pointer;
        white-space: nowrap;
        transition: all 0.2s ease;

        .cat-text {
          color: inherit;
        }

        .cat-bubble {
          font-size: 0.72rem;
          color: #64748b;
        }

        &:hover {
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.25);
          background: rgba(255, 255, 255, 0.08);

          .cat-bubble {
            color: #94a3b8;
          }
        }

        &.active {
          background: #ffffff;
          color: #030509;
          border-color: #ffffff;
          font-weight: 700;
          box-shadow: 0 4px 18px rgba(255, 255, 255, 0.2);

          .cat-bubble {
            color: #475569;
            font-weight: 700;
          }
        }
      }
    }

    .blog-search-wrap {
      position: relative;
      display: flex;
      align-items: center;
      min-width: 290px;

      @media (max-width: 850px) {
        width: 100%;
      }

      .search-icon {
        position: absolute;
        left: 1rem;
        color: #64748b;
        font-size: 1.1rem;
        pointer-events: none;
      }

      .blog-search-input {
        width: 100%;
        padding: 0.55rem 2.2rem 0.55rem 2.6rem;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 50px;
        color: #ffffff;
        font-family: "Poppins", sans-serif;
        font-size: 0.82rem;
        outline: none;
        transition: all 0.2s ease;

        &::placeholder {
          color: #64748b;
        }

        &:focus {
          border-color: rgba(255, 255, 255, 0.3);
          background: rgba(255, 255, 255, 0.07);
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.05);
        }
      }

      .search-clear-btn {
        position: absolute;
        right: 0.75rem;
        background: transparent;
        border: none;
        color: #94a3b8;
        font-size: 1rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        padding: 0.2rem;
        &:hover {
          color: #ffffff;
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     3. FEATURED LEAD EDITORIAL STORY (SPOTLIGHT EXHIBIT)
     -------------------------------------------------------------------------- */
  .blog-editorial-body {
    position: relative;
    z-index: 2;

    .blog-spotlight-card {
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      gap: 3rem;
      background: #080c14;
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 28px;
      padding: 2.2rem;
      margin-bottom: 4.5rem;
      box-shadow: 0 25px 70px rgba(0, 0, 0, 0.75);
      position: relative;
      overflow: hidden;
      transition: transform 0.3s ease, border-color 0.3s ease;

      /* Internal white glow */
      &::before {
        content: "";
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 80%;
        height: 250px;
        background: radial-gradient(ellipse at 50% 0%, rgba(255, 255, 255, 0.08) 0%, transparent 70%);
        pointer-events: none;
        z-index: 1;
      }

      &:hover {
        border-color: rgba(255, 255, 255, 0.26);
      }

      @media (max-width: 992px) {
        grid-template-columns: 1fr;
        gap: 2rem;
        padding: 1.75rem;
      }

      .spotlight-media-pane {
        position: relative;
        border-radius: 20px;
        overflow: hidden;
        min-height: 380px;
        background: #04060a;

        @media (max-width: 992px) {
          min-height: 280px;
        }

        .spotlight-cover-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .spotlight-media-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(4, 6, 10, 0.1) 0%, rgba(4, 6, 10, 0.75) 100%);
        }

        .spotlight-tag-badge {
          position: absolute;
          top: 1.25rem;
          left: 1.25rem;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.35rem 0.85rem;
          background: rgba(3, 5, 9, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 50px;
          backdrop-filter: blur(10px);
          font-family: monospace;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #ffffff;
        }

        .spotlight-category-chip {
          position: absolute;
          bottom: 1.25rem;
          left: 1.25rem;
          padding: 0.35rem 0.85rem;
          background: rgba(255, 255, 255, 0.95);
          color: #030509;
          font-family: "Poppins", sans-serif;
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          border-radius: 6px;
        }
      }

      &:hover .spotlight-cover-img {
        transform: scale(1.04);
      }

      .spotlight-info-pane {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 0.5rem 0;

        .spotlight-meta-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 1.25rem;

          .meta-time-row {
            display: flex;
            align-items: center;
            gap: 1.2rem;

            .meta-capsule {
              display: flex;
              align-items: center;
              gap: 0.4rem;
              font-family: "Poppins", sans-serif;
              font-size: 0.78rem;
              color: #94a3b8;

              .icon {
                font-size: 0.95rem;
                color: #64748b;
              }
            }
          }

          .spotlight-author-tag {
            font-family: monospace;
            font-size: 0.75rem;
            color: #38bdf8;
            letter-spacing: 0.05em;
          }
        }

        .spotlight-title {
          font-family: "Poppins", sans-serif;
          font-size: clamp(1.6rem, 2.5vw, 2.3rem);
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: -0.025em;
          margin: 0 0 1rem;

          a {
            color: #ffffff;
            text-decoration: none;
            transition: color 0.2s ease;
            &:hover {
              color: #cbd5e1;
            }
          }
        }

        .spotlight-excerpt {
          font-family: "Poppins", sans-serif;
          font-size: 0.98rem;
          line-height: 1.68;
          color: #94a3b8;
          margin-bottom: 1.5rem;
        }

        .spotlight-tags-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-bottom: 1.75rem;

          .spotlight-tag {
            font-family: monospace;
            font-size: 0.72rem;
            color: #cbd5e1;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 0.2rem 0.6rem;
            border-radius: 4px;
          }
        }

        .spotlight-action-row {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding-top: 1.2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.08);

          @media (max-width: 500px) {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.8rem;
          }

          .spotlight-read-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.65rem;
            padding: 0.8rem 1.6rem;
            border-radius: 8px;
            background: #ffffff;
            color: #030509;
            font-family: "Poppins", sans-serif;
            font-size: 0.84rem;
            font-weight: 700;
            letter-spacing: 0.04em;
            text-decoration: none;
            transition: all 0.25s ease;

            .arrow-icon {
              font-size: 1rem;
              transition: transform 0.2s ease;
            }

            &:hover {
              background: #f1f5f9;
              box-shadow: 0 4px 20px rgba(255, 255, 255, 0.3);
              .arrow-icon {
                transform: translateX(4px);
              }
            }
          }

          .spotlight-verified-note {
            font-family: "Poppins", sans-serif;
            font-size: 0.74rem;
            color: #64748b;
          }
        }
      }
    }

    /* --------------------------------------------------------------------------
       4. CURATED GRID SECTION
       -------------------------------------------------------------------------- */
    .blog-curated-grid-wrap {
      margin-bottom: 5.5rem;

      .grid-header-meta {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        padding-bottom: 1.25rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        margin-bottom: 2.5rem;

        .grid-section-heading {
          font-family: "Poppins", sans-serif;
          font-size: clamp(1.4rem, 2.2vw, 1.85rem);
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin: 0;
        }

        .grid-count-note {
          font-family: monospace;
          font-size: 0.8rem;
          color: #64748b;
        }
      }

      .blog-curated-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
        gap: 2rem;

        @media (max-width: 450px) {
          grid-template-columns: 1fr;
        }
      }

      .blog-editorial-card {
        background: #080c14;
        border: 1px solid rgba(255, 255, 255, 0.09);
        border-radius: 20px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;

        &:hover {
          border-color: rgba(255, 255, 255, 0.24);
          box-shadow: 0 16px 45px rgba(0, 0, 0, 0.65), 0 0 25px rgba(255, 255, 255, 0.03);

          .card-cover-image {
            transform: scale(1.05);
          }

          .card-arrow {
            transform: translateX(4px);
          }
        }

        .card-media-box {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: #04060a;

          .card-cover-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          }

          .card-media-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(3, 5, 9, 0.05) 0%, rgba(3, 5, 9, 0.6) 100%);
          }

          .card-category-pill {
            position: absolute;
            bottom: 0.85rem;
            left: 0.85rem;
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            padding: 0.28rem 0.75rem;
            border-radius: 4px;
            background: rgba(3, 5, 9, 0.85);
            border: 1px solid rgba(255, 255, 255, 0.16);
            backdrop-filter: blur(8px);
            font-family: "Poppins", sans-serif;
            font-size: 0.68rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            color: #ffffff;

            .tag-icon {
              font-size: 0.75rem;
              color: #38bdf8;
            }
          }
        }

        .card-content-body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;

          .card-meta-row {
            display: flex;
            align-items: center;
            gap: 0.55rem;
            margin-bottom: 0.85rem;
            font-family: "Poppins", sans-serif;
            font-size: 0.74rem;
            color: #64748b;

            .card-date-badge,
            .card-read-time {
              display: inline-flex;
              align-items: center;
              gap: 0.3rem;

              .icon {
                font-size: 0.85rem;
              }
            }

            .card-dot-sep {
              color: rgba(255, 255, 255, 0.2);
            }
          }

          .card-editorial-title {
            font-family: "Poppins", sans-serif;
            font-size: 1.15rem;
            font-weight: 700;
            line-height: 1.35;
            letter-spacing: -0.02em;
            margin: 0 0 0.75rem;

            a {
              color: #ffffff;
              text-decoration: none;
              transition: color 0.2s ease;
              &:hover {
                color: #cbd5e1;
              }
            }
          }

          .card-editorial-snippet {
            font-family: "Poppins", sans-serif;
            font-size: 0.86rem;
            line-height: 1.6;
            color: #94a3b8;
            margin-bottom: 1.25rem;
            flex-grow: 1;
          }

          .card-tags-list {
            display: flex;
            align-items: center;
            gap: 0.4rem;
            flex-wrap: wrap;
            margin-bottom: 1.25rem;

            .card-micro-tag {
              font-family: monospace;
              font-size: 0.68rem;
              color: #94a3b8;
              background: rgba(255, 255, 255, 0.03);
              border: 1px solid rgba(255, 255, 255, 0.08);
              padding: 0.15rem 0.5rem;
              border-radius: 4px;
            }
          }

          .card-footer-action {
            padding-top: 1rem;
            border-top: 1px solid rgba(255, 255, 255, 0.06);

            .card-read-link {
              display: inline-flex;
              align-items: center;
              gap: 0.45rem;
              font-family: "Poppins", sans-serif;
              font-size: 0.78rem;
              font-weight: 700;
              letter-spacing: 0.04em;
              color: #ffffff;
              text-decoration: none;
              transition: color 0.2s ease;

              .card-arrow {
                font-size: 0.95rem;
                transition: transform 0.2s ease;
              }

              &:hover {
                color: #38bdf8;
              }
            }
          }
        }
      }
    }

    /* --------------------------------------------------------------------------
       5. EMPTY STATE BOX
       -------------------------------------------------------------------------- */
    .blog-empty-state-box {
      text-align: center;
      padding: 5rem 2rem;
      background: rgba(255, 255, 255, 0.02);
      border: 1px dashed rgba(255, 255, 255, 0.12);
      border-radius: 20px;
      margin-bottom: 4rem;

      .empty-icon {
        font-size: 2.5rem;
        color: #64748b;
        margin-bottom: 1rem;
      }

      .empty-title {
        font-family: "Poppins", sans-serif;
        font-size: 1.4rem;
        font-weight: 700;
        color: #ffffff;
        margin-bottom: 0.5rem;
      }

      .empty-desc {
        font-family: "Poppins", sans-serif;
        font-size: 0.92rem;
        color: #94a3b8;
        max-width: 480px;
        margin: 0 auto 1.5rem;
      }

      .empty-reset-btn {
        padding: 0.65rem 1.4rem;
        background: #ffffff;
        color: #030509;
        font-family: "Poppins", sans-serif;
        font-size: 0.82rem;
        font-weight: 700;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        transition: background 0.2s ease;
        &:hover {
          background: #e2e8f0;
        }
      }
    }

    /* --------------------------------------------------------------------------
       6. EDITORIAL NEWSLETTER BANNER
       -------------------------------------------------------------------------- */
    .blog-newsletter-banner {
      position: relative;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 28px;
      padding: 3.5rem;
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 3.5rem;
      align-items: center;
      overflow: hidden;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.15);

      @media (max-width: 900px) {
        grid-template-columns: 1fr;
        padding: 2.5rem 1.75rem;
        gap: 2rem;
      }

      .newsletter-glow-orb {
        position: absolute;
        top: -60px;
        right: -60px;
        width: 320px;
        height: 320px;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.06) 0%, transparent 70%);
        pointer-events: none;
      }

      .newsletter-text-col {
        position: relative;
        z-index: 2;

        .newsletter-pill-tag {
          display: inline-block;
          font-family: "Poppins", sans-serif;
          font-size: 0.76rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          color: #ffffff;
          padding: 0.3rem 0.8rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 30px;
          margin-bottom: 1.25rem;
        }

        .newsletter-headline {
          font-family: "Poppins", sans-serif;
          font-size: clamp(1.6rem, 2.5vw, 2.2rem);
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -0.025em;
          color: #ffffff;
          margin: 0 0 1rem;
        }

        .newsletter-subtext {
          font-family: "Poppins", sans-serif;
          font-size: 0.94rem;
          line-height: 1.65;
          color: #94a3b8;
          margin-bottom: 1.5rem;
        }

        .newsletter-subscriber-metric {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: "Poppins", sans-serif;
          font-size: 0.78rem;
          color: #64748b;

          .sparkle-icon {
            color: #38bdf8;
            font-size: 0.95rem;
          }
        }
      }

      .newsletter-form-col {
        position: relative;
        z-index: 2;

        .newsletter-form-wrap {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;

          .input-with-button {
            display: flex;
            align-items: center;
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(255, 255, 255, 0.16);
            border-radius: 10px;
            padding: 0.4rem;
            transition: all 0.2s ease;

            @media (max-width: 500px) {
              flex-direction: column;
              background: transparent;
              border: none;
              padding: 0;
              gap: 0.65rem;
            }

            &:focus-within {
              border-color: rgba(255, 255, 255, 0.35);
              box-shadow: 0 0 25px rgba(255, 255, 255, 0.06);
            }

            .newsletter-email-input {
              flex-grow: 1;
              padding: 0.75rem 1rem;
              background: transparent;
              border: none;
              outline: none;
              color: #ffffff;
              font-family: "Poppins", sans-serif;
              font-size: 0.85rem;

              @media (max-width: 500px) {
                width: 100%;
                background: rgba(255, 255, 255, 0.04);
                border: 1px solid rgba(255, 255, 255, 0.16);
                border-radius: 8px;
              }

              &::placeholder {
                color: #64748b;
              }
            }

            .newsletter-submit-btn {
              display: inline-flex;
              align-items: center;
              gap: 0.5rem;
              padding: 0.75rem 1.4rem;
              background: #ffffff;
              color: #030509;
              font-family: "Poppins", sans-serif;
              font-size: 0.82rem;
              font-weight: 700;
              border: none;
              border-radius: 6px;
              cursor: pointer;
              white-space: nowrap;
              transition: all 0.2s ease;

              @media (max-width: 500px) {
                width: 100%;
                justify-content: center;
              }

              &:hover {
                background: #e2e8f0;
                box-shadow: 0 4px 18px rgba(255, 255, 255, 0.25);
              }
            }
          }

          .newsletter-privacy-note {
            font-family: "Poppins", sans-serif;
            font-size: 0.72rem;
            color: #64748b;
          }
        }

        .newsletter-success-box {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.25rem 1.5rem;
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.25);
          border-radius: 12px;

          .success-icon-wrap {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            background: #10b981;
            color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            flex-shrink: 0;
          }

          .success-title {
            font-family: "Poppins", sans-serif;
            font-size: 0.95rem;
            font-weight: 700;
            color: #ffffff;
            margin: 0 0 0.25rem;
          }

          .success-sub {
            font-family: "Poppins", sans-serif;
            font-size: 0.8rem;
            color: #94a3b8;
            margin: 0;
          }
        }
      }
    }
  }
}
`;

const globalPath = 'styles/global.scss';
let content = fs.readFileSync(globalPath, 'utf8');

// Check if already appended
if (content.includes('.blog-editorial-universe')) {
  console.log('Replacing existing .blog-editorial-universe styles...');
  const marker = '/* ==========================================================================\r\n   Bespoke Editorial Blog & Perspectives Page';
  let idx = content.indexOf(marker);
  if (idx === -1) {
    const altMarker = '/* ==========================================================================\n   Bespoke Editorial Blog & Perspectives Page';
    idx = content.indexOf(altMarker);
  }
  if (idx !== -1) {
    content = content.substring(0, idx);
  }
}

content = content.trimEnd() + '\n' + scssToAppend;
fs.writeFileSync(globalPath, content, 'utf8');
console.log('Successfully updated styles/global.scss with bespoke blog editorial styles!');
