const fs = require('fs');

const scssContent = `/* ==========================================================================
   Hybrid Kinetic Showcase & Layered Editorial Portfolio (.kinetic-mix-showcase)
   ========================================================================== */
.kinetic-mix-showcase {
  position: relative;
  background-color: #05070c;
  color: #f8fafc;
  padding: 7.5rem 0 5rem;
  min-height: 100vh;
  overflow: hidden;

  /* Ambient Matrix Effects */
  .kinetic-bg-grid {
    position: absolute;
    inset: 0;
    background-image: linear-gradient(
        to right,
        rgba(255, 255, 255, 0.025) 1px,
        transparent 1px
      ),
      linear-gradient(
        to bottom,
        rgba(255, 255, 255, 0.025) 1px,
        transparent 1px
      );
    background-size: 64px 64px;
    mask-image: radial-gradient(circle at 50% 30%, black 45%, transparent 85%);
    pointer-events: none;
    z-index: 1;
  }

  .kinetic-ambient-aura {
    position: absolute;
    top: 10%;
    left: 50%;
    transform: translateX(-50%);
    width: 1000px;
    height: 700px;
    filter: blur(80px);
    pointer-events: none;
    z-index: 1;
    transition: background 0.8s ease;
  }

  .kinetic-container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 2rem;
    position: relative;
    z-index: 10;
  }

  /* --------------------------------------------------------------------------
     1. HERO HEADER AREA
     -------------------------------------------------------------------------- */
  .kinetic-hero-header {
    text-align: center;
    max-width: 840px;
    margin: 0 auto 3rem;

    .hero-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      padding: 0.45rem 1.15rem;
      border-radius: 50px;
      background: rgba(56, 189, 248, 0.06);
      border: 1px solid rgba(56, 189, 248, 0.22);
      margin-bottom: 1.25rem;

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

    .hero-headline {
      font-size: clamp(2.4rem, 4.6vw, 3.8rem);
      font-weight: 800;
      line-height: 1.15;
      letter-spacing: -0.03em;
      color: #ffffff;
      margin: 0 0 1.2rem;

      .hero-gradient-text {
        background: linear-gradient(135deg, #38bdf8 0%, #818cf8 50%, #c084fc 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
    }

    .hero-tagline {
      font-size: clamp(0.98rem, 1.5vw, 1.1rem);
      color: #94a3b8;
      line-height: 1.65;
      max-width: 680px;
      margin: 0 auto;
    }
  }

  /* --------------------------------------------------------------------------
     2. THE KINETIC TYPOGRAPHY & 3D FLOATING STAGE
     -------------------------------------------------------------------------- */
  .kinetic-stage-wrap {
    background: rgba(10, 14, 23, 0.75);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 24px;
    padding: 2rem 2.5rem;
    margin-bottom: 6rem;
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6),
      inset 0 1px 0 rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);

    @media (max-width: 768px) {
      padding: 1.5rem;
    }

    /* HUD Bar */
    .kinetic-stage-hud {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 1.5rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      margin-bottom: 2rem;

      @media (max-width: 768px) {
        flex-direction: column;
        gap: 0.75rem;
        align-items: flex-start;
      }

      .hud-left {
        .hud-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-family: monospace;
          font-size: 0.72rem;
          font-weight: 700;
          color: #94a3b8;
          letter-spacing: 0.08em;

          .hud-live-indicator {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #10b981;
            box-shadow: 0 0 8px #10b981;
          }
        }
      }

      .hud-center {
        .hud-counter {
          font-family: monospace;
          font-size: 0.92rem;
          color: #64748b;

          .active-num {
            font-size: 1.25rem;
            color: #ffffff;
            font-weight: 800;
          }

          .sep {
            margin: 0 0.35rem;
            color: #475569;
          }

          .total-num {
            color: #64748b;
          }
        }
      }

      .hud-right {
        .hud-hint {
          font-family: monospace;
          font-size: 0.7rem;
          color: #64748b;
          letter-spacing: 0.08em;
        }
      }
    }

    /* Split Stage Body */
    .kinetic-stage-body {
      display: grid;
      grid-template-columns: 380px 1fr;
      gap: 3.5rem;
      align-items: center;
      min-height: 580px;

      @media (max-width: 1080px) {
        grid-template-columns: 320px 1fr;
        gap: 2rem;
      }

      @media (max-width: 900px) {
        grid-template-columns: 1fr;
        gap: 3rem;
      }
    }

    /* Left: Kinetic Typography Ticker */
    .kinetic-ticker-col {
      display: flex;
      flex-direction: column;
      height: 520px;
      position: relative;

      .ticker-controls {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 1rem;

        .ticker-nav-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #cbd5e1;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.2s ease;

          &:hover {
            background: #38bdf8;
            color: #06070a;
            border-color: #38bdf8;
            box-shadow: 0 0 15px rgba(56, 189, 248, 0.4);
          }
        }
      }

      .ticker-stream {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
        overflow-y: auto;
        padding-right: 0.5rem;
        height: 100%;
        mask-image: linear-gradient(
          to bottom,
          transparent 0%,
          black 15%,
          black 85%,
          transparent 100%
        );

        /* Custom subtle scrollbar */
        &::-webkit-scrollbar {
          width: 4px;
        }
        &::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.15);
          border-radius: 4px;
        }

        .ticker-item {
          cursor: pointer;
          user-select: none;
          padding: 0.4rem 0;
          transition: color 0.3s ease;

          .item-label-wrap {
            display: flex;
            align-items: baseline;
            gap: 0.85rem;

            .active-dot {
              width: 8px;
              height: 8px;
              border-radius: 50%;
              box-shadow: 0 0 10px currentColor;
              flex-shrink: 0;
            }

            .item-num {
              font-family: monospace;
              font-size: 0.82rem;
              font-weight: 700;
              color: #64748b;
            }

            .item-title {
              font-size: clamp(2rem, 3.2vw, 2.75rem);
              font-weight: 800;
              line-height: 1.1;
              letter-spacing: -0.03em;
              white-space: nowrap;
            }
          }

          &.is-active {
            .item-label-wrap {
              .item-num {
                color: #38bdf8;
              }
              .item-title {
                color: #ffffff;
                text-shadow: 0 0 30px rgba(255, 255, 255, 0.25);
              }
            }
          }

          &:hover:not(.is-active) {
            .item-label-wrap .item-title {
              color: rgba(255, 255, 255, 0.7);
            }
          }
        }
      }
    }

    /* Right: Floating 3D Showcase Stage */
    .kinetic-visual-col {
      position: relative;
      width: 100%;

      .floating-showcase-stage {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 2rem;

        /* Layer 1: Floating Tilted Device Card */
        .floating-device-card {
          position: relative;
          width: 100%;
          border-radius: 18px;
          background: #080c14;
          border: 1px solid rgba(255, 255, 255, 0.14);
          overflow: hidden;
          box-shadow: 0 35px 80px rgba(0, 0, 0, 0.8),
            0 0 50px rgba(0, 0, 0, 0.5);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 0.4s ease;

          &:hover {
            transform: perspective(1000px) rotateY(-2deg) rotateX(2deg) scale(1.02) !important;
            box-shadow: 0 45px 100px rgba(0, 0, 0, 0.9),
              0 0 40px rgba(56, 189, 248, 0.25);

            .device-media-screen .screen-img {
              transform: scale(1.04);
            }

            .device-media-screen .screen-hover-badge {
              opacity: 1;
            }
          }

          .device-chrome-bar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0.75rem 1.25rem;
            background: rgba(6, 9, 15, 0.95);
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);

            .chrome-dots {
              display: flex;
              align-items: center;
              gap: 0.4rem;

              .dot {
                width: 9px;
                height: 9px;
                border-radius: 50%;

                &.red { background: #ef4444; }
                &.yellow { background: #f59e0b; }
                &.green { background: #10b981; }
              }
            }

            .chrome-domain {
              display: inline-flex;
              align-items: center;
              gap: 0.4rem;
              padding: 0.2rem 0.8rem;
              border-radius: 50px;
              background: rgba(255, 255, 255, 0.04);
              border: 1px solid rgba(255, 255, 255, 0.06);
              font-family: monospace;
              font-size: 0.72rem;
              color: #94a3b8;
              text-decoration: none;
              transition: color 0.2s ease;

              .globe-icon {
                font-size: 0.85rem;
                color: #64748b;
              }

              &:hover {
                color: #38bdf8;
              }
            }

            .chrome-live-tag {
              display: inline-flex;
              align-items: center;
              gap: 0.35rem;
              font-family: monospace;
              font-size: 0.68rem;
              font-weight: 700;
              color: #10b981;

              .pulse-dot {
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background-color: #10b981;
                box-shadow: 0 0 6px #10b981;
              }
            }
          }

          .device-media-screen {
            position: relative;
            width: 100%;
            height: 320px;
            background: #020408;
            overflow: hidden;

            @media (max-width: 600px) {
              height: 220px;
            }

            .screen-link-wrap {
              display: block;
              width: 100%;
              height: 100%;
              position: relative;
              text-decoration: none;
            }

            .screen-img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              object-position: top center;
              transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
            }

            .screen-hover-badge {
              position: absolute;
              inset: 0;
              background: rgba(5, 7, 12, 0.55);
              backdrop-filter: blur(2px);
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 0.5rem;
              opacity: 0;
              transition: opacity 0.3s ease;
              color: #ffffff;
              font-weight: 800;
              font-size: 0.85rem;
              letter-spacing: 0.08em;

              .icon {
                font-size: 1.1rem;
              }
            }
          }
        }

        /* Layer 2: Floating 3D Cyber Token / Keychain Badge */
        .floating-cyber-token {
          position: absolute;
          top: -24px;
          right: -24px;
          z-index: 15;
          pointer-events: none;

          @media (max-width: 600px) {
            top: -12px;
            right: -12px;
          }

          .token-inner-frame {
            display: flex;
            align-items: center;
            gap: 0.6rem;
            padding: 0.5rem 1rem 0.5rem 0.6rem;
            border-radius: 50px;
            background: rgba(10, 14, 23, 0.95);
            border: 1px solid rgba(255, 255, 255, 0.15);
            backdrop-filter: blur(12px);

            .token-chip-graphic {
              width: 32px;
              height: 32px;
              object-fit: contain;
              filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.5));
            }

            .token-code-tag {
              font-family: monospace;
              font-size: 0.68rem;
              font-weight: 800;
              color: #f8fafc;
              letter-spacing: 0.1em;
            }
          }
        }

        /* Layer 3: Metadata Grid */
        .stage-metadata-panel {
          background: rgba(15, 23, 42, 0.55);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 1.6rem 2rem;

          @media (max-width: 600px) {
            padding: 1.25rem;
          }

          .meta-info-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 1.5rem;
            padding-bottom: 1.25rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            margin-bottom: 1.25rem;

            @media (max-width: 650px) {
              grid-template-columns: repeat(2, 1fr);
              gap: 1rem;
            }

            .meta-col {
              display: flex;
              flex-direction: column;
              gap: 0.35rem;

              .meta-label {
                font-family: monospace;
                font-size: 0.68rem;
                font-weight: 700;
                color: #64748b;
                letter-spacing: 0.1em;
              }

              .meta-val {
                font-size: 0.92rem;
                color: #ffffff;
                font-weight: 700;

                &.impact-highlight {
                  color: #34d399;
                }

                &.stack-text {
                  font-family: monospace;
                  font-size: 0.78rem;
                  color: #94a3b8;
                  font-weight: 600;
                }
              }
            }
          }

          .stage-brief-desc {
            font-size: 0.88rem;
            color: #94a3b8;
            line-height: 1.6;
            margin: 0 0 1.5rem;
          }

          .stage-actions-row {
            display: flex;
            align-items: center;
            gap: 1rem;

            @media (max-width: 500px) {
              flex-direction: column;
              width: 100%;
            }

            .btn-launch-live {
              flex: 1;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 0.55rem;
              padding: 0.85rem 1.4rem;
              border-radius: 8px;
              font-size: 0.82rem;
              font-weight: 800;
              letter-spacing: 0.06em;
              text-decoration: none;
              transition: all 0.25s ease;

              @media (max-width: 500px) {
                width: 100%;
              }

              .icon {
                font-size: 1rem;
              }

              &:hover {
                background: #38bdf8 !important;
                box-shadow: 0 8px 24px rgba(56, 189, 248, 0.4);
              }
            }

            .btn-open-specs {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 0.5rem;
              padding: 0.85rem 1.4rem;
              border-radius: 8px;
              background: rgba(255, 255, 255, 0.05);
              border: 1px solid rgba(255, 255, 255, 0.12);
              color: #cbd5e1;
              font-size: 0.8rem;
              font-weight: 700;
              letter-spacing: 0.06em;
              cursor: pointer;
              transition: all 0.25s ease;

              @media (max-width: 500px) {
                width: 100%;
              }

              .icon {
                font-size: 1rem;
              }

              &:hover {
                background: rgba(255, 255, 255, 0.1);
                color: #ffffff;
                border-color: rgba(255, 255, 255, 0.25);
              }
            }
          }
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     3. LAYERED EDITORIAL PORTFOLIO GALLERY (FROM USER INSPIRATION 5)
     -------------------------------------------------------------------------- */
  .layered-portfolio-section {
    margin-bottom: 5rem;

    .section-head-bar {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1.5rem;
      margin-bottom: 2.5rem;
      padding-bottom: 1.5rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);

      @media (max-width: 900px) {
        flex-direction: column;
        align-items: flex-start;
      }

      .head-title-wrap {
        .head-tag {
          display: inline-block;
          font-family: monospace;
          font-size: 0.72rem;
          font-weight: 700;
          color: #38bdf8;
          letter-spacing: 0.1em;
          margin-bottom: 0.4rem;
        }

        .head-title {
          font-size: clamp(1.8rem, 3.2vw, 2.4rem);
          font-weight: 800;
          color: #ffffff;
          margin: 0;
          letter-spacing: -0.02em;
        }
      }

      .category-filter-pills {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.55rem;

        .filter-tab {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1.1rem;
          border-radius: 100px;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #94a3b8;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;

          .filter-count {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 18px;
            height: 18px;
            padding: 0 4px;
            border-radius: 9px;
            background: rgba(255, 255, 255, 0.08);
            font-family: monospace;
            font-size: 0.68rem;
            color: #94a3b8;
          }

          &:hover {
            color: #ffffff;
            border-color: rgba(255, 255, 255, 0.2);
            background: rgba(30, 41, 59, 0.6);
          }

          &.active {
            background: #ffffff;
            border-color: #ffffff;
            color: #06070a;

            .filter-count {
              background: #06070a;
              color: #ffffff;
            }
          }
        }
      }
    }

    /* Layered Cards Grid */
    .layered-cards-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 2.5rem;

      @media (max-width: 900px) {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .layered-project-card {
        background: rgba(13, 19, 32, 0.65);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 22px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
          border-color 0.4s ease, box-shadow 0.4s ease;

        &:hover {
          transform: translateY(-6px);
          border-color: rgba(56, 189, 248, 0.35);
          box-shadow: 0 25px 60px -10px rgba(0, 0, 0, 0.7),
            0 0 30px rgba(56, 189, 248, 0.12);

          .card-media-banner .project-cover-photo {
            transform: scale(1.05);
          }

          .card-media-banner .card-hover-launch-pill {
            opacity: 1;
            transform: translateY(0);
          }

          .card-project-title a {
            color: #38bdf8;
          }
        }

        .card-media-banner {
          position: relative;
          width: 100%;
          height: 270px;
          background: #020408;
          overflow: hidden;

          .media-anchor {
            display: block;
            width: 100%;
            height: 100%;
            position: relative;
          }

          .project-cover-photo {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: top center;
            transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          }

          .card-glass-sheen {
            position: absolute;
            inset: 0;
            background: linear-gradient(
              to bottom,
              rgba(5, 7, 12, 0.05) 0%,
              rgba(5, 7, 12, 0.65) 100%
            );
          }

          .card-hover-launch-pill {
            position: absolute;
            inset: 0;
            background: rgba(5, 7, 12, 0.45);
            backdrop-filter: blur(2px);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            color: #ffffff;
            font-size: 0.8rem;
            font-weight: 800;
            letter-spacing: 0.06em;
            opacity: 0;
            transform: translateY(6px);
            transition: all 0.3s ease;

            .icon {
              font-size: 1rem;
            }
          }

          .card-sector-badge {
            position: absolute;
            top: 0.85rem;
            right: 0.85rem;
            padding: 0.35rem 0.85rem;
            border-radius: 6px;
            background: rgba(10, 14, 23, 0.85);
            backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            font-family: monospace;
            font-size: 0.68rem;
            font-weight: 700;
            color: #cbd5e1;
            letter-spacing: 0.06em;
            z-index: 2;
          }
        }

        .card-editorial-body {
          padding: 1.8rem 2rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;

          .body-top-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 0.5rem;

            .client-subtitle {
              font-size: 0.78rem;
              font-weight: 700;
              color: #64748b;
              letter-spacing: 0.08em;
              text-transform: uppercase;
            }

            .index-counter {
              font-family: monospace;
              font-size: 0.8rem;
              font-weight: 700;
              color: #475569;
            }
          }

          .card-project-title {
            font-size: 1.45rem;
            font-weight: 800;
            line-height: 1.25;
            margin: 0 0 0.4rem;

            a {
              color: #ffffff;
              text-decoration: none;
              transition: color 0.2s ease;
            }
          }

          .card-project-tagline {
            font-size: 0.88rem;
            color: #94a3b8;
            line-height: 1.5;
            margin: 0 0 1rem;
          }

          .card-impact-capsule {
            display: flex;
            align-items: center;
            gap: 0.45rem;
            padding: 0.55rem 0.85rem;
            border-radius: 6px;
            background: rgba(16, 185, 129, 0.08);
            border: 1px solid rgba(16, 185, 129, 0.2);
            margin-bottom: 1.1rem;

            .icon {
              font-size: 0.95rem;
              color: #10b981;
            }

            .impact-text {
              font-size: 0.8rem;
              font-weight: 700;
              color: #a7f3d0;
            }
          }

          .card-tech-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin-bottom: 1.5rem;

            .stk-chip {
              padding: 0.25rem 0.65rem;
              border-radius: 4px;
              background: rgba(255, 255, 255, 0.04);
              border: 1px solid rgba(255, 255, 255, 0.06);
              font-family: monospace;
              font-size: 0.7rem;
              font-weight: 600;
              color: #cbd5e1;
            }
          }

          .card-action-bar {
            display: flex;
            align-items: center;
            gap: 0.65rem;
            margin-top: auto;
            padding-top: 1rem;
            border-top: 1px solid rgba(255, 255, 255, 0.06);

            .card-live-link {
              flex: 1;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 0.5rem;
              padding: 0.8rem 1.2rem;
              border-radius: 8px;
              background: #ffffff;
              color: #06070a;
              font-size: 0.8rem;
              font-weight: 800;
              letter-spacing: 0.06em;
              text-decoration: none;
              transition: all 0.25s ease;

              .icon {
                font-size: 0.95rem;
              }

              &:hover {
                background: #38bdf8;
                box-shadow: 0 6px 20px rgba(56, 189, 248, 0.35);
              }
            }

            .card-specs-link {
              width: 44px;
              height: 44px;
              border-radius: 8px;
              background: rgba(255, 255, 255, 0.05);
              border: 1px solid rgba(255, 255, 255, 0.1);
              color: #cbd5e1;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 1.1rem;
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
  }

  /* --------------------------------------------------------------------------
     4. STUDIO ASSURANCE BOTTOM NOTE
     -------------------------------------------------------------------------- */
  .studio-assurance-note {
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

    .note-left {
      max-width: 680px;

      .note-badge {
        display: inline-block;
        font-family: monospace;
        font-size: 0.72rem;
        font-weight: 700;
        color: #38bdf8;
        letter-spacing: 0.1em;
        margin-bottom: 0.4rem;
      }

      .note-desc {
        font-size: 0.92rem;
        color: #94a3b8;
        line-height: 1.6;
        margin: 0;
      }
    }

    .note-right {
      .note-cta-btn {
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
     5. SPECS MODAL
     -------------------------------------------------------------------------- */
  .specs-modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(3, 5, 9, 0.82);
    backdrop-filter: blur(14px);
    z-index: 99999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
  }

  .specs-modal-card {
    position: relative;
    width: 100%;
    max-width: 660px;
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

    .modal-hero-cover {
      position: relative;
      height: 220px;
      overflow: hidden;

      .modal-cover-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: top center;
      }

      .modal-cover-gradient {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          to bottom,
          rgba(10, 14, 23, 0.2) 0%,
          rgba(10, 14, 23, 0.95) 100%
        );
      }

      .modal-hero-text {
        position: absolute;
        bottom: 1.25rem;
        left: 1.5rem;
        right: 1.5rem;

        .modal-sub {
          font-family: monospace;
          font-size: 0.72rem;
          font-weight: 700;
          color: #38bdf8;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .modal-name {
          font-size: 1.65rem;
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

    .modal-body-content {
      padding: 1.75rem;

      .spec-desc-block {
        margin-bottom: 1.25rem;

        .spec-label {
          font-family: monospace;
          font-size: 0.7rem;
          font-weight: 700;
          color: #64748b;
          letter-spacing: 0.1em;
          margin: 0 0 0.5rem;
        }

        .spec-text {
          font-size: 0.88rem;
          color: #cbd5e1;
          line-height: 1.6;
          margin: 0;
        }
      }

      .spec-stats-row {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 0.85rem;
        margin-bottom: 1.25rem;
        padding: 0.9rem;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.06);

        @media (max-width: 500px) {
          grid-template-columns: 1fr;
        }

        .stat-box {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;

          .s-label {
            font-family: monospace;
            font-size: 0.65rem;
            color: #64748b;
            font-weight: 700;
          }

          .s-val {
            font-size: 0.84rem;
            color: #ffffff;
            font-weight: 600;

            &.green {
              color: #34d399;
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

        .m-pill {
          padding: 0.3rem 0.7rem;
          border-radius: 5px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          font-family: monospace;
          font-size: 0.72rem;
          color: #cbd5e1;
        }
      }

      .modal-footer-actions {
        margin-top: 1.5rem;
        padding-top: 1.25rem;
        border-top: 1px solid rgba(255, 255, 255, 0.08);

        .modal-launch-btn {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          padding: 0.9rem;
          border-radius: 8px;
          background: #ffffff;
          color: #06070a;
          font-weight: 800;
          font-size: 0.82rem;
          letter-spacing: 0.06em;
          text-decoration: none;
          transition: all 0.25s ease;

          .icon {
            font-size: 1.05rem;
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
const marker = '/* ==========================================================================\r\n   Bespoke Editorial Showcase & Case Studies';
let idx = content.indexOf(marker);

if (idx === -1) {
  // Try alternative markers
  const altMarker = '/* ==========================================================================\n   Bespoke Editorial Showcase & Case Studies';
  idx = content.indexOf(altMarker);
}

if (idx === -1) {
  console.error('Marker not found!');
  process.exit(1);
}

const updatedContent = content.substring(0, idx) + scssContent;
fs.writeFileSync('styles/global.scss', updatedContent, 'utf8');
console.log('Successfully updated styles/global.scss with kinetic-mix-showcase!');
