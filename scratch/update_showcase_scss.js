const fs = require('fs');

const showcaseScss = `/* ==========================================================================
   Bespoke Editorial Showcase & Case Studies (.bespoke-showcase-section)
   ========================================================================== */
.bespoke-showcase-section {
  position: relative;
  background-color: #05070c;
  color: #f8fafc;
  padding: 8rem 0 5rem;
  min-height: 100vh;
  overflow: hidden;

  /* Ambient Matrix Effects */
  .showcase-bg-grid {
    position: absolute;
    inset: 0;
    background-image: linear-gradient(
        to right,
        rgba(255, 255, 255, 0.03) 1px,
        transparent 1px
      ),
      linear-gradient(
        to bottom,
        rgba(255, 255, 255, 0.03) 1px,
        transparent 1px
      );
    background-size: 60px 60px;
    mask-image: radial-gradient(circle at 50% 20%, black 40%, transparent 80%);
    pointer-events: none;
    z-index: 1;
  }

  .showcase-bg-radial {
    position: absolute;
    top: 5%;
    left: 50%;
    transform: translateX(-50%);
    width: 900px;
    height: 500px;
    background: radial-gradient(
      ellipse at center,
      rgba(56, 189, 248, 0.12) 0%,
      rgba(139, 92, 246, 0.06) 45%,
      rgba(5, 7, 12, 0) 75%
    );
    filter: blur(60px);
    pointer-events: none;
    z-index: 1;
  }

  .showcase-main-container {
    max-width: 1360px;
    margin: 0 auto;
    padding: 0 2rem;
    position: relative;
    z-index: 10;
  }

  /* --------------------------------------------------------------------------
     1. HERO HEADER AREA
     -------------------------------------------------------------------------- */
  .showcase-hero-area {
    text-align: center;
    max-width: 880px;
    margin: 0 auto 3.5rem;

    .hero-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      padding: 0.45rem 1.1rem;
      border-radius: 50px;
      background: rgba(56, 189, 248, 0.06);
      border: 1px solid rgba(56, 189, 248, 0.22);
      margin-bottom: 1.5rem;

      .live-dot-pulse {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background-color: #38bdf8;
        box-shadow: 0 0 10px #38bdf8;
        animation: pulseDot 2s infinite ease-in-out;
      }

      .eyebrow-text {
        font-family: monospace;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: #7dd3fc;
      }
    }

    .hero-title {
      font-size: clamp(2.4rem, 4.8vw, 3.8rem);
      font-weight: 800;
      line-height: 1.15;
      letter-spacing: -0.03em;
      color: #ffffff;
      margin: 0 0 1.25rem;

      .gradient-highlight {
        background: linear-gradient(135deg, #38bdf8 0%, #818cf8 50%, #c084fc 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
    }

    .hero-subtext {
      font-size: clamp(1rem, 1.6vw, 1.12rem);
      color: #94a3b8;
      line-height: 1.65;
      max-width: 680px;
      margin: 0 auto 2.5rem;
    }

    /* Stats Strip */
    .showcase-stats-strip {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 1.75rem;
      padding: 1rem 2rem;
      background: rgba(15, 23, 42, 0.55);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 100px;
      backdrop-filter: blur(16px);

      @media (max-width: 768px) {
        border-radius: 20px;
        gap: 1rem;
        padding: 1.2rem;
      }

      .stat-capsule {
        display: flex;
        align-items: center;
        gap: 0.65rem;

        .stat-number {
          font-family: monospace;
          font-size: 1.25rem;
          font-weight: 800;
          color: #38bdf8;
          letter-spacing: -0.02em;
        }

        .stat-label {
          font-size: 0.8rem;
          color: #cbd5e1;
          font-weight: 500;
          white-space: nowrap;
        }
      }

      .stat-divider {
        width: 1px;
        height: 20px;
        background: rgba(255, 255, 255, 0.12);

        @media (max-width: 768px) {
          display: none;
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     2. INTERACTIVE CONTROLS: FILTERS & VIEW TOGGLE
     -------------------------------------------------------------------------- */
  .showcase-controls-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1.25rem;
    margin-bottom: 3rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);

    @media (max-width: 900px) {
      flex-direction: column;
      align-items: flex-start;
    }

    .controls-filters {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.6rem;

      .filter-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.55rem;
        padding: 0.55rem 1.15rem;
        border-radius: 100px;
        background: rgba(15, 23, 42, 0.6);
        border: 1px solid rgba(255, 255, 255, 0.08);
        color: #94a3b8;
        font-size: 0.82rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.25s ease;

        .pill-count {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 19px;
          height: 19px;
          padding: 0 5px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.07);
          font-family: monospace;
          font-size: 0.7rem;
          color: #94a3b8;
          transition: all 0.25s ease;
        }

        &:hover {
          color: #f8fafc;
          border-color: rgba(255, 255, 255, 0.2);
          background: rgba(30, 41, 59, 0.6);

          .pill-count {
            background: rgba(255, 255, 255, 0.15);
            color: #ffffff;
          }
        }

        &.active {
          background: #ffffff;
          border-color: #ffffff;
          color: #06070a;

          .pill-count {
            background: #06070a;
            color: #ffffff;
          }
        }
      }
    }

    .controls-view-toggle {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      padding: 0.3rem;
      border-radius: 100px;
      background: rgba(15, 23, 42, 0.7);
      border: 1px solid rgba(255, 255, 255, 0.08);

      .toggle-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.45rem 0.95rem;
        border-radius: 100px;
        background: transparent;
        border: none;
        color: #94a3b8;
        font-size: 0.8rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.25s ease;

        .icon {
          font-size: 1rem;
        }

        &:hover {
          color: #ffffff;
        }

        &.active {
          background: rgba(56, 189, 248, 0.15);
          color: #38bdf8;
          border: 1px solid rgba(56, 189, 248, 0.3);
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     3. EDITORIAL GRID PRESENTATION
     -------------------------------------------------------------------------- */
  .showcase-editorial-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 2.5rem;
    margin-bottom: 4rem;

    @media (max-width: 960px) {
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    .project-editorial-card {
      position: relative;
      background: rgba(13, 19, 32, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 20px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
        border-color 0.4s ease, box-shadow 0.4s ease;

      &:hover {
        transform: translateY(-6px);
        border-color: rgba(56, 189, 248, 0.35);
        box-shadow: 0 20px 50px -10px rgba(0, 0, 0, 0.6),
          0 0 35px -5px rgba(56, 189, 248, 0.15);

        .card-media-screen {
          .media-screenshot {
            transform: scale(1.04);
          }

          .media-hover-overlay {
            opacity: 1;
          }
        }

        .heading-link {
          color: #38bdf8;
        }
      }

      /* Browser Chrome Bar */
      .card-browser-chrome {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.75rem 1.15rem;
        background: rgba(10, 14, 23, 0.95);
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);

        .chrome-controls {
          display: flex;
          align-items: center;
          gap: 0.4rem;

          .chrome-dot {
            width: 9px;
            height: 9px;
            border-radius: 50%;

            &.red {
              background: #ef4444;
            }
            &.yellow {
              background: #f59e0b;
            }
            &.green {
              background: #10b981;
            }
          }
        }

        .chrome-url-bar {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.25rem 0.85rem;
          border-radius: 50px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.06);
          color: #94a3b8;
          font-family: monospace;
          font-size: 0.72rem;
          text-decoration: none;
          max-width: 260px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          transition: all 0.2s ease;

          .url-icon {
            font-size: 0.85rem;
            color: #64748b;
          }

          &:hover {
            color: #38bdf8;
            border-color: rgba(56, 189, 248, 0.3);
          }
        }

        .chrome-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-family: monospace;
          font-size: 0.68rem;
          font-weight: 700;
          color: #10b981;
          letter-spacing: 0.06em;

          .badge-pulse {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background-color: #10b981;
            box-shadow: 0 0 8px #10b981;
          }
        }
      }

      /* Media Screen Area */
      .card-media-screen {
        position: relative;
        width: 100%;
        height: 290px;
        background: #020408;
        overflow: hidden;

        @media (max-width: 600px) {
          height: 220px;
        }

        .media-link-wrapper {
          display: block;
          width: 100%;
          height: 100%;
          position: relative;
          text-decoration: none;
        }

        .media-screenshot {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .media-hover-overlay {
          position: absolute;
          inset: 0;
          background: rgba(5, 7, 12, 0.55);
          backdrop-filter: blur(2px);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;

          .overlay-launch-chip {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.65rem 1.3rem;
            border-radius: 50px;
            background: #ffffff;
            color: #06070a;
            font-size: 0.8rem;
            font-weight: 800;
            letter-spacing: 0.06em;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
            transform: translateY(6px);
            transition: transform 0.3s ease;

            .icon {
              font-size: 1rem;
            }
          }
        }

        .media-category-tag {
          position: absolute;
          top: 0.85rem;
          right: 0.85rem;
          padding: 0.35rem 0.85rem;
          border-radius: 6px;
          background: rgba(10, 14, 23, 0.85);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          font-family: monospace;
          font-size: 0.7rem;
          font-weight: 600;
          color: #cbd5e1;
          letter-spacing: 0.05em;
          z-index: 2;
        }
      }

      /* Editorial Info Content */
      .card-info-content {
        padding: 2rem;
        display: flex;
        flex-direction: column;
        flex-grow: 1;

        @media (max-width: 600px) {
          padding: 1.5rem;
        }

        .info-meta-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.6rem;

          .client-name {
            font-size: 0.8rem;
            font-weight: 700;
            color: #64748b;
            letter-spacing: 0.08em;
            text-transform: uppercase;
          }

          .serial-num {
            font-family: monospace;
            font-size: 0.8rem;
            font-weight: 700;
            color: #475569;
          }
        }

        .project-heading {
          font-size: 1.55rem;
          font-weight: 800;
          line-height: 1.25;
          margin: 0 0 0.5rem;

          .heading-link {
            color: #ffffff;
            text-decoration: none;
            transition: color 0.25s ease;
          }
        }

        .project-tagline {
          font-size: 0.92rem;
          font-weight: 600;
          color: #38bdf8;
          margin: 0 0 0.85rem;
          line-height: 1.4;
        }

        .project-description {
          font-size: 0.9rem;
          color: #94a3b8;
          line-height: 1.6;
          margin: 0 0 1.25rem;
        }

        /* Key Impact Box */
        .project-impact-box {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.65rem 0.95rem;
          border-radius: 8px;
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.2);
          margin-bottom: 1.25rem;

          .impact-icon {
            font-size: 1rem;
            color: #10b981;
            flex-shrink: 0;
          }

          .impact-label {
            font-family: monospace;
            font-size: 0.7rem;
            font-weight: 700;
            color: #6ee7b7;
            letter-spacing: 0.05em;
          }

          .impact-value {
            font-size: 0.84rem;
            font-weight: 700;
            color: #f0fdf4;
          }
        }

        /* Tech Stack */
        .project-tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
          margin-bottom: 1.75rem;

          .tech-badge {
            display: inline-block;
            padding: 0.3rem 0.75rem;
            border-radius: 4px;
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(255, 255, 255, 0.07);
            font-family: monospace;
            font-size: 0.72rem;
            font-weight: 600;
            color: #cbd5e1;
            letter-spacing: 0.02em;
          }
        }

        /* Action Row */
        .card-action-row {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          margin-top: auto;
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.06);

          @media (max-width: 480px) {
            flex-direction: column;
            width: 100%;
          }

          .btn-launch-production {
            flex: 1;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.55rem;
            padding: 0.85rem 1.4rem;
            border-radius: 8px;
            background: #ffffff;
            color: #06070a;
            font-size: 0.82rem;
            font-weight: 800;
            letter-spacing: 0.06em;
            text-decoration: none;
            transition: all 0.25s ease;

            @media (max-width: 480px) {
              width: 100%;
            }

            .btn-icon {
              font-size: 0.95rem;
              transition: transform 0.2s ease;
            }

            &:hover {
              background: #38bdf8;
              box-shadow: 0 8px 24px rgba(56, 189, 248, 0.35);

              .btn-icon {
                transform: translate(2px, -2px);
              }
            }
          }

          .btn-quick-specs {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.45rem;
            padding: 0.85rem 1.2rem;
            border-radius: 8px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            color: #cbd5e1;
            font-size: 0.78rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            cursor: pointer;
            transition: all 0.25s ease;

            @media (max-width: 480px) {
              width: 100%;
            }

            .btn-icon {
              font-size: 0.95rem;
            }

            &:hover {
              background: rgba(255, 255, 255, 0.1);
              color: #ffffff;
              border-color: rgba(255, 255, 255, 0.2);
            }
          }
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     4. ARCHIVE INDEX TABLE VIEW
     -------------------------------------------------------------------------- */
  .showcase-index-table-wrap {
    background: rgba(13, 19, 32, 0.6);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 16px;
    overflow-x: auto;
    margin-bottom: 4rem;

    .showcase-index-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      min-width: 900px;

      th {
        padding: 1.1rem 1.4rem;
        background: rgba(10, 14, 23, 0.9);
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        font-family: monospace;
        font-size: 0.72rem;
        font-weight: 700;
        color: #64748b;
        letter-spacing: 0.1em;
      }

      td {
        padding: 1.25rem 1.4rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.04);
        vertical-align: middle;
      }

      .index-table-row {
        transition: background 0.2s ease;

        &:hover {
          background: rgba(56, 189, 248, 0.03);

          .proj-title {
            color: #38bdf8;
          }
        }

        .serial-mono {
          font-family: monospace;
          font-size: 0.8rem;
          color: #475569;
          font-weight: 700;
        }

        .proj-cell {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;

          .proj-title {
            font-size: 1rem;
            font-weight: 700;
            color: #ffffff;
            transition: color 0.2s ease;
          }

          .proj-client {
            font-size: 0.78rem;
            color: #64748b;
          }
        }

        .vertical-tag {
          font-family: monospace;
          font-size: 0.75rem;
          color: #94a3b8;
        }

        .impact-text {
          font-size: 0.82rem;
          font-weight: 600;
          color: #34d399;
        }

        .stack-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;

          .mini-tag {
            padding: 0.2rem 0.5rem;
            border-radius: 4px;
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(255, 255, 255, 0.06);
            font-family: monospace;
            font-size: 0.7rem;
            color: #94a3b8;
          }
        }

        .action-cell-btns {
          display: flex;
          align-items: center;
          gap: 0.5rem;

          .table-live-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            padding: 0.45rem 0.85rem;
            border-radius: 6px;
            background: #ffffff;
            color: #06070a;
            font-size: 0.72rem;
            font-weight: 800;
            text-decoration: none;
            letter-spacing: 0.04em;
            transition: all 0.2s ease;

            &:hover {
              background: #38bdf8;
            }
          }

          .table-specs-btn {
            padding: 0.45rem 0.75rem;
            border-radius: 6px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            color: #cbd5e1;
            font-size: 0.72rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;

            &:hover {
              background: rgba(255, 255, 255, 0.12);
              color: #ffffff;
            }
          }
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     5. BOTTOM STUDIO ASSURANCE BANNER
     -------------------------------------------------------------------------- */
  .showcase-assurance-banner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    padding: 2.2rem 2.8rem;
    border-radius: 16px;
    background: rgba(13, 19, 32, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.08);

    @media (max-width: 820px) {
      flex-direction: column;
      align-items: flex-start;
      padding: 1.8rem;
    }

    .assurance-left {
      max-width: 680px;

      .assurance-code {
        display: inline-block;
        font-family: monospace;
        font-size: 0.75rem;
        font-weight: 700;
        color: #38bdf8;
        letter-spacing: 0.1em;
        margin-bottom: 0.4rem;
      }

      .assurance-text {
        font-size: 0.92rem;
        color: #94a3b8;
        line-height: 1.6;
        margin: 0;
      }
    }

    .assurance-right {
      .assurance-consult-link {
        display: inline-flex;
        align-items: center;
        gap: 0.55rem;
        padding: 0.95rem 1.8rem;
        border-radius: 50px;
        background: rgba(56, 189, 248, 0.1);
        border: 1px solid rgba(56, 189, 248, 0.35);
        color: #38bdf8;
        font-size: 0.8rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-decoration: none;
        white-space: nowrap;
        transition: all 0.3s ease;

        .icon {
          font-size: 1rem;
        }

        &:hover {
          background: #38bdf8;
          color: #06070a;
          box-shadow: 0 8px 30px rgba(56, 189, 248, 0.4);
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     6. ARCHITECTURE QUICK SPECS MODAL
     -------------------------------------------------------------------------- */
  .specs-modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(3, 5, 9, 0.8);
    backdrop-filter: blur(14px);
    z-index: 99999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
  }

  .specs-modal-content {
    position: relative;
    width: 100%;
    max-width: 680px;
    background: #0a0e17;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.8),
      0 0 50px rgba(56, 189, 248, 0.15);

    .specs-modal-close {
      position: absolute;
      top: 1rem;
      right: 1rem;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.65);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: #cbd5e1;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.2rem;
      cursor: pointer;
      z-index: 10;
      transition: all 0.2s ease;

      &:hover {
        background: #ef4444;
        color: #ffffff;
        border-color: #ef4444;
      }
    }

    .specs-modal-hero {
      position: relative;
      height: 240px;
      overflow: hidden;

      .modal-cover-preview {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: top center;
      }

      .modal-hero-gradient {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          to bottom,
          rgba(10, 14, 23, 0.2) 0%,
          rgba(10, 14, 23, 0.95) 100%
        );
      }

      .modal-hero-info {
        position: absolute;
        bottom: 1.25rem;
        left: 1.5rem;
        right: 1.5rem;

        .modal-category {
          font-family: monospace;
          font-size: 0.72rem;
          font-weight: 700;
          color: #38bdf8;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .modal-title {
          font-size: 1.75rem;
          font-weight: 800;
          color: #ffffff;
          margin: 0.25rem 0 0.2rem;
        }

        .modal-client {
          font-size: 0.85rem;
          color: #94a3b8;
        }
      }
    }

    .specs-modal-body {
      padding: 1.75rem;

      .specs-section {
        margin-bottom: 1.5rem;

        .specs-section-title {
          font-family: monospace;
          font-size: 0.72rem;
          font-weight: 700;
          color: #64748b;
          letter-spacing: 0.1em;
          margin: 0 0 0.6rem;
        }

        .specs-section-desc {
          font-size: 0.9rem;
          color: #cbd5e1;
          line-height: 1.6;
          margin: 0;
        }
      }

      .specs-grid-stats {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem;
        margin-bottom: 1.5rem;
        padding: 1rem;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.06);

        @media (max-width: 500px) {
          grid-template-columns: 1fr;
        }

        .spec-stat-item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;

          .spec-stat-label {
            font-family: monospace;
            font-size: 0.68rem;
            color: #64748b;
            font-weight: 700;
          }

          .spec-stat-value {
            font-size: 0.86rem;
            color: #ffffff;
            font-weight: 600;

            &.highlight {
              color: #38bdf8;
            }

            &.live {
              color: #10b981;
            }
          }
        }
      }

      .modal-tech-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;

        .modal-pill {
          padding: 0.35rem 0.75rem;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          font-family: monospace;
          font-size: 0.74rem;
          color: #cbd5e1;
        }
      }

      .specs-modal-actions {
        margin-top: 1.75rem;
        padding-top: 1.25rem;
        border-top: 1px solid rgba(255, 255, 255, 0.08);

        .modal-launch-btn {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          padding: 0.95rem;
          border-radius: 10px;
          background: #ffffff;
          color: #06070a;
          font-weight: 800;
          font-size: 0.85rem;
          letter-spacing: 0.06em;
          text-decoration: none;
          transition: all 0.25s ease;

          .icon {
            font-size: 1.1rem;
          }

          &:hover {
            background: #38bdf8;
            box-shadow: 0 10px 30px rgba(56, 189, 248, 0.4);
          }
        }
      }
    }
  }
}
`;

let content = fs.readFileSync('styles/global.scss', 'utf8');
const marker = '/* ==========================================================================\r\n   Interactive Horizontal Cinema Reel Showcase';

const idx = content.indexOf(marker);
if (idx === -1) {
  console.error('Marker not found!');
  process.exit(1);
}

// Slice off everything from marker and append new SCSS
const updatedContent = content.substring(0, idx) + showcaseScss;
fs.writeFileSync('styles/global.scss', updatedContent, 'utf8');
console.log('Successfully updated styles/global.scss!');
