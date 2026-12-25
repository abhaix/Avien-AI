const fs = require('fs');

const refScss = `
/* ==========================================================================
   Bespoke Editorial Blog & Perspectives Page (.ref-blog-universe)
   "Our views on marketing, design & technology"
   Crafted following user reference layout:
   - Popular Articles (1 Lead + 3 Side Rows)
   - All Articles (Centered Heading + 3-Column Image & Headline Grid)
   - ZERO BOX CONTAINERS!
   ========================================================================== */

.ref-blog-universe {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-color: #030509;
  color: #f8fafc;
  overflow: visible;
  padding: 5rem 0 7rem;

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
  .ref-ambient-grid {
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
    max-width: 1320px;
    margin: 0 auto;
    padding: 0 2.5rem;

    @media (max-width: 768px) {
      padding: 0 1.25rem;
    }
  }

  /* --------------------------------------------------------------------------
     1. HERO HEADER
     -------------------------------------------------------------------------- */
  .ref-hero-header {
    position: relative;
    z-index: 2;
    padding: 2.5rem 0 3.5rem;

    .ref-hero-content {
      max-width: 900px;
      margin: 0 auto;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .ref-pill-row {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
      justify-content: center;

      .ref-frosted-pill {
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

        .ref-pulse-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: #38bdf8;
          box-shadow: 0 0 10px #38bdf8;
          animation: pulseDot 2s infinite ease-in-out;
        }
      }

      .ref-code-tag {
        font-family: monospace;
        font-size: 0.78rem;
        letter-spacing: 0.12em;
        color: rgba(255, 255, 255, 0.45);
      }
    }

    .ref-main-title {
      font-family: "Poppins", sans-serif;
      font-size: clamp(2.5rem, 5.2vw, 4.4rem);
      font-weight: 800;
      line-height: 1.1;
      letter-spacing: -0.035em;
      color: #ffffff;
      margin: 0 0 1.25rem;

      .ref-title-gradient {
        display: inline-block;
        background: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0.38) 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
    }

    .ref-main-sub {
      font-family: "Poppins", sans-serif;
      font-size: clamp(1rem, 1.35vw, 1.15rem);
      line-height: 1.7;
      color: #94a3b8;
      max-width: 740px;
      margin: 0 auto;
    }
  }

  /* --------------------------------------------------------------------------
     2. POPULAR ARTICLES SECTION (EXACT MATCH FOR REFERENCE IMAGE 1)
     -------------------------------------------------------------------------- */
  .ref-popular-section {
    position: relative;
    z-index: 2;
    padding-bottom: 4rem;

    .ref-section-heading-row {
      margin-bottom: 2rem;

      .ref-section-heading {
        font-family: "Poppins", sans-serif;
        font-size: clamp(2rem, 3.2vw, 2.75rem);
        font-weight: 800;
        letter-spacing: -0.03em;
        color: #ffffff;
        margin: 0;
      }
    }

    .ref-popular-grid {
      display: grid;
      grid-template-columns: 1.25fr 1fr;
      gap: 3.5rem;
      align-items: start;

      @media (max-width: 992px) {
        grid-template-columns: 1fr;
        gap: 3rem;
      }
    }

    /* Left Big Featured Article */
    .popular-lead-col {
      .popular-lead-link {
        display: flex;
        flex-direction: column;
        text-decoration: none;

        .lead-image-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          border-radius: 16px;
          overflow: hidden;
          background: #04060a;
          margin-bottom: 1.35rem;

          .lead-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          }

          .media-hover-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(3, 5, 9, 0) 0%, rgba(3, 5, 9, 0.45) 100%);
            transition: background 0.3s ease;
          }

          .lead-category-chip {
            position: absolute;
            bottom: 1rem;
            left: 1rem;
            padding: 0.3rem 0.75rem;
            background: rgba(3, 5, 9, 0.85);
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: #ffffff;
            font-family: "Poppins", sans-serif;
            font-size: 0.68rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            border-radius: 4px;
            backdrop-filter: blur(8px);
          }
        }

        &:hover {
          .lead-img {
            transform: scale(1.03);
          }
          .lead-title {
            color: #ffffff;
          }
        }

        .lead-title {
          font-family: "Poppins", sans-serif;
          font-size: clamp(1.4rem, 2.1vw, 1.85rem);
          font-weight: 700;
          line-height: 1.25;
          letter-spacing: -0.025em;
          color: #f1f5f9;
          margin: 0 0 0.85rem;
          transition: color 0.2s ease;
        }

        .lead-excerpt {
          font-family: "Poppins", sans-serif;
          font-size: 0.96rem;
          line-height: 1.62;
          color: #94a3b8;
          margin: 0 0 1.25rem;
        }

        .lead-author-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 0.5rem;

          .author-meta-left {
            display: flex;
            align-items: center;
            gap: 0.65rem;

            .author-avatar {
              width: 32px;
              height: 32px;
              border-radius: 50%;
              object-fit: cover;
              border: 1px solid rgba(255, 255, 255, 0.2);
            }

            .author-name {
              font-family: "Poppins", sans-serif;
              font-size: 0.86rem;
              font-weight: 600;
              color: #cbd5e1;
            }
          }

          .read-time {
            font-family: "Poppins", sans-serif;
            font-size: 0.82rem;
            color: #64748b;
          }
        }
      }
    }

    /* Right Stacked 3 Rows */
    .popular-side-col {
      display: flex;
      flex-direction: column;
      gap: 2.2rem;

      .popular-side-row {
        display: grid;
        grid-template-columns: 210px 1fr;
        gap: 1.5rem;
        align-items: center;
        text-decoration: none;

        @media (max-width: 550px) {
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        .side-thumb-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          border-radius: 12px;
          overflow: hidden;
          background: #04060a;

          .side-thumb-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          }

          .media-hover-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(3, 5, 9, 0) 0%, rgba(3, 5, 9, 0.35) 100%);
          }
        }

        &:hover {
          .side-thumb-img {
            transform: scale(1.05);
          }
          .side-title {
            color: #ffffff;
          }
        }

        .side-content {
          display: flex;
          flex-direction: column;
          justify-content: center;

          .side-title {
            font-family: "Poppins", sans-serif;
            font-size: clamp(1.05rem, 1.35vw, 1.22rem);
            font-weight: 700;
            line-height: 1.32;
            letter-spacing: -0.02em;
            color: #f1f5f9;
            margin: 0 0 0.85rem;
            transition: color 0.2s ease;
          }

          .side-author-row {
            display: flex;
            align-items: center;
            justify-content: space-between;

            .author-meta-left {
              display: flex;
              align-items: center;
              gap: 0.55rem;

              .author-avatar-sm {
                width: 26px;
                height: 26px;
                border-radius: 50%;
                object-fit: cover;
                border: 1px solid rgba(255, 255, 255, 0.2);
              }

              .author-name {
                font-family: "Poppins", sans-serif;
                font-size: 0.82rem;
                font-weight: 600;
                color: #cbd5e1;
              }
            }

            .read-time {
              font-family: "Poppins", sans-serif;
              font-size: 0.8rem;
              color: #64748b;
            }
          }
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     3. FILTER & SEARCH CONTROLS
     -------------------------------------------------------------------------- */
  .ref-filter-nav {
    position: sticky;
    top: 75px;
    z-index: 100;
    background: rgba(3, 5, 9, 0.94);
    backdrop-filter: blur(16px);
    border-top: 1px solid rgba(255, 255, 255, 0.06);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    padding: 0.85rem 0;
    margin: 1rem 0 4.5rem;

    .filter-inner-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
      flex-wrap: wrap;

      @media (max-width: 850px) {
        flex-direction: column;
        align-items: stretch;
      }
    }

    .filter-pills-row {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      overflow-x: auto;
      scrollbar-width: none;
      &::-webkit-scrollbar {
        display: none;
      }

      .filter-pill-btn {
        display: inline-flex;
        align-items: center;
        padding: 0.45rem 1.15rem;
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

        &:hover {
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.25);
          background: rgba(255, 255, 255, 0.08);
        }

        &.active {
          background: #ffffff;
          color: #030509;
          border-color: #ffffff;
          font-weight: 700;
          box-shadow: 0 4px 18px rgba(255, 255, 255, 0.2);
        }
      }
    }

    .filter-search-box {
      position: relative;
      display: flex;
      align-items: center;
      min-width: 270px;

      @media (max-width: 850px) {
        width: 100%;
      }

      .search-ico {
        position: absolute;
        left: 0.95rem;
        color: #64748b;
        font-size: 1rem;
        pointer-events: none;
      }

      .filter-search-input {
        width: 100%;
        padding: 0.5rem 2.2rem 0.5rem 2.4rem;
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
        &:hover {
          color: #ffffff;
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     4. ALL ARTICLES SECTION (EXACT MATCH FOR REFERENCE IMAGE 2)
     -------------------------------------------------------------------------- */
  .ref-all-articles-section {
    position: relative;
    z-index: 2;

    .ref-centered-heading {
      text-align: center;
      margin-bottom: 3.5rem;

      .all-articles-title {
        font-family: "Poppins", sans-serif;
        font-size: clamp(2rem, 3.2vw, 2.75rem);
        font-weight: 800;
        letter-spacing: -0.03em;
        color: #ffffff;
        margin: 0;
      }
    }

    .ref-three-col-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 3.5rem 2.5rem;

      @media (max-width: 992px) {
        grid-template-columns: repeat(2, 1fr);
        gap: 2.8rem 2rem;
      }

      @media (max-width: 600px) {
        grid-template-columns: 1fr;
        gap: 2.5rem;
      }

      .grid-article-item {
        /* ZERO BOX CONTAINER! */
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
        padding: 0 !important;

        .grid-article-link {
          display: flex;
          flex-direction: column;
          text-decoration: none;

          .grid-media-frame {
            position: relative;
            width: 100%;
            aspect-ratio: 16 / 10;
            border-radius: 14px;
            overflow: hidden;
            background: #04060a;
            margin-bottom: 1.1rem;

            .grid-img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              display: block;
              transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
            }

            .media-hover-overlay {
              position: absolute;
              inset: 0;
              background: linear-gradient(180deg, rgba(3, 5, 9, 0) 0%, rgba(3, 5, 9, 0.4) 100%);
            }

            .grid-cat-tag {
              position: absolute;
              bottom: 0.85rem;
              left: 0.85rem;
              padding: 0.25rem 0.65rem;
              border-radius: 4px;
              background: rgba(3, 5, 9, 0.85);
              border: 1px solid rgba(255, 255, 255, 0.16);
              color: #ffffff;
              font-family: "Poppins", sans-serif;
              font-size: 0.66rem;
              font-weight: 700;
              letter-spacing: 0.08em;
              backdrop-filter: blur(8px);
            }
          }

          &:hover {
            .grid-img {
              transform: scale(1.04);
            }
            .grid-title {
              color: #ffffff;
            }
          }

          .grid-title {
            font-family: "Poppins", sans-serif;
            font-size: clamp(1.1rem, 1.35vw, 1.25rem);
            font-weight: 700;
            line-height: 1.35;
            letter-spacing: -0.02em;
            color: #f1f5f9;
            margin: 0 0 0.85rem;
            transition: color 0.2s ease;
          }

          .grid-author-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding-top: 0.2rem;

            .author-meta-left {
              display: flex;
              align-items: center;
              gap: 0.55rem;

              .author-avatar-sm {
                width: 26px;
                height: 26px;
                border-radius: 50%;
                object-fit: cover;
                border: 1px solid rgba(255, 255, 255, 0.2);
              }

              .author-name {
                font-family: "Poppins", sans-serif;
                font-size: 0.82rem;
                font-weight: 600;
                color: #cbd5e1;
              }
            }

            .read-time {
              font-family: "Poppins", sans-serif;
              font-size: 0.78rem;
              color: #64748b;
            }
          }
        }
      }
    }

    .ref-empty-box {
      text-align: center;
      padding: 4rem 1.5rem;
      color: #94a3b8;

      .ref-reset-btn {
        margin-top: 1rem;
        padding: 0.55rem 1.25rem;
        border-radius: 6px;
        background: #ffffff;
        color: #030509;
        font-weight: 700;
        font-size: 0.82rem;
        border: none;
        cursor: pointer;
      }
    }
  }
}
`;

const globalPath = 'styles/global.scss';
let content = fs.readFileSync(globalPath, 'utf8');

const marker = '/* ==========================================================================\r\n   Bespoke Editorial Blog & Perspectives Page';
let idx = content.indexOf(marker);
if (idx === -1) {
  const altMarker = '/* ==========================================================================\n   Bespoke Editorial Blog & Perspectives Page';
  idx = content.indexOf(altMarker);
}

if (idx !== -1) {
  content = content.substring(0, idx);
}

content = content.trimEnd() + '\n' + refScss;
fs.writeFileSync(globalPath, content, 'utf8');
console.log('Successfully updated styles/global.scss with EXACT REFERENCE blog layout!');
