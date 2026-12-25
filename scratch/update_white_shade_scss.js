const fs = require('fs');

const scssContent = `/* ==========================================================================
   Full-Bleed Scroll-Driven Stacking Showcase (.scroll-stacking-showcase)
   Synthesizing Kinetic Typography + 3D Angled Devices + Overlapping Sticky Cards
   NO BOXED CONTAINERS! ALIGNED PRECISELY WITH MAIN NAVBAR.
   Includes Ambient White Shade Glows (inspired by Who We Are section)
   ========================================================================== */
.scroll-stacking-showcase {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-color: #04060a;
  color: #f8fafc;
  overflow: visible;
  padding: 6rem 0 0;

  /* Ambient White Shade Glow Background Aura (matching Who We Are) */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    height: 480px;
    background: radial-gradient(ellipse at 50% 0%, rgba(255, 255, 255, 0.08) 0%, rgba(4, 6, 10, 0) 75%);
    pointer-events: none;
    z-index: 1;
  }

  /* Ambient Grid Background */
  .stacking-bg-grid {
    position: fixed;
    inset: 0;
    background-image: linear-gradient(
        to right,
        rgba(255, 255, 255, 0.02) 1px,
        transparent 1px
      ),
      linear-gradient(
        to bottom,
        rgba(255, 255, 255, 0.02) 1px,
        transparent 1px
      );
    background-size: 72px 72px;
    mask-image: radial-gradient(circle at 50% 30%, black 40%, transparent 80%);
    pointer-events: none;
    z-index: 0;
  }

  /* --------------------------------------------------------------------------
     1. FULL-BLEED HERO BILLBOARD
     -------------------------------------------------------------------------- */
  .stacking-hero-billboard {
    position: relative;
    z-index: 10;
    text-align: center;
    width: 100%;
    max-width: 90%;
    margin: 0 auto;
    padding: 2.5rem 0 3.5rem;

    .hero-status-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.45rem 1.15rem;
      border-radius: 100px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.18);
      backdrop-filter: blur(10px);
      box-shadow: 0 4px 20px rgba(255, 255, 255, 0.05);
      margin-bottom: 1.5rem;

      .pulsing-cyan-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background-color: #38bdf8;
        box-shadow: 0 0 10px #38bdf8;
        animation: pulseDot 2s infinite ease-in-out;
      }

      .pill-mono-text {
        font-family: "Poppins", sans-serif;
        font-size: 0.72rem;
        font-weight: 600;
        letter-spacing: 0.1em;
        color: #cbd5e1;
      }
    }

    .hero-monumental-title {
      font-family: "Poppins", sans-serif;
      font-size: clamp(2.6rem, 5.2vw, 4.6rem);
      font-weight: 800;
      line-height: 1.12;
      letter-spacing: -0.035em;
      color: #ffffff;
      margin: 0 0 1.25rem;

      .hero-subtitle-line {
        display: block;
        background: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0.38) 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-top: 0.35rem;
        font-weight: 700;
        letter-spacing: -0.03em;
      }
    }

    .hero-subtext {
      font-family: "Poppins", sans-serif;
      font-size: clamp(1rem, 1.4vw, 1.12rem);
      color: #94a3b8;
      line-height: 1.65;
      max-width: 680px;
      margin: 0 auto 2.5rem;
    }

    .scroll-cue {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      gap: 0.35rem;
      font-family: "Poppins", sans-serif;
      font-size: 0.72rem;
      font-weight: 600;
      color: #64748b;
      letter-spacing: 0.1em;

      .scroll-down-arrow {
        font-size: 1.2rem;
        color: #94a3b8;
        animation: bounceDown 2s infinite;
      }
    }
  }

  /* --------------------------------------------------------------------------
     2. STICKY QUICK CATEGORY NAVIGATOR (ALIGNED WITH MAIN NAVBAR CONTAINER)
     -------------------------------------------------------------------------- */
  .stacking-sticky-nav {
    position: sticky;
    top: 75px; /* Sits directly below the main sticky header at top: 0 with 0 collision */
    z-index: 900;
    width: 100%;
    padding: 0.75rem 0;
    background: rgba(4, 6, 10, 0.94);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    margin-bottom: 3.5rem;
    transition: all 0.3s ease;

    .container {
      max-width: 90%;
      margin: 0 auto;
      display: flex;
      align-items: center;
    }

    .nav-pills-row {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      flex-wrap: nowrap;
      overflow-x: auto;
      padding: 0.2rem 0;
      width: 100%;

      &::-webkit-scrollbar {
        display: none;
      }
      -ms-overflow-style: none;
      scrollbar-width: none;

      .category-nav-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        padding: 0.5rem 1.15rem;
        border-radius: 50px;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.08);
        color: #94a3b8;
        font-family: "Poppins", sans-serif;
        font-size: 0.84rem;
        font-weight: 500;
        cursor: pointer;
        white-space: nowrap;
        flex-shrink: 0;
        transition: all 0.2s ease;

        .cat-label {
          color: inherit;
          font-weight: inherit;
        }

        .cat-count {
          font-family: "Poppins", sans-serif;
          font-size: 0.75rem;
          color: #64748b;
          font-weight: 500;
          transition: color 0.2s ease;
        }

        &:hover {
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.08);

          .cat-count {
            color: #94a3b8;
          }
        }

        &.active {
          background: #ffffff;
          color: #04060a;
          border-color: #ffffff;
          font-weight: 700;
          box-shadow: 0 4px 15px rgba(255, 255, 255, 0.2);

          .cat-label {
            color: #04060a;
          }

          .cat-count {
            color: #475569;
            font-weight: 700;
          }
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     3. STACKING CARDS DECK (STACKS ON SCROLL WITH CURVED CORNERS)
     -------------------------------------------------------------------------- */
  .stacking-cards-deck {
    position: relative;
    width: 100%;
    max-width: 90%;
    margin: 0 auto;
    padding: 0 0 12rem;
    display: flex;
    flex-direction: column;

    .stacking-card-stage {
      position: sticky;
      top: 140px; /* Sticks cleanly below header (75px) + category nav (55px) + 10px breathing room */
      width: 100%;
      min-height: calc(88vh - 140px);
      margin-bottom: 10vh;
      border-radius: 32px 32px 0 0;
      background: #080c14;
      border-top: 1px solid rgba(255, 255, 255, 0.18);
      border-left: 1px solid rgba(255, 255, 255, 0.08);
      border-right: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: 0 -35px 80px rgba(0, 0, 0, 0.95);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 2.2rem 3.5vw;
      transition: transform 0.4s ease, filter 0.4s ease;

      @media (max-width: 900px) {
        padding: 1.75rem 1.5rem;
        min-height: auto;
      }

      /* Ambient White Shade Glow inside each card */
      &::before {
        content: "";
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 75%;
        height: 240px;
        background: radial-gradient(ellipse at 50% 0%, rgba(255, 255, 255, 0.07) 0%, rgba(8, 12, 20, 0) 75%);
        pointer-events: none;
        z-index: 1;
      }

      /* Internal Dynamic Ambient Glow */
      .card-internal-glow {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 1;
        filter: blur(70px);
      }

      /* Top HUD Line */
      .card-top-hud {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 1.25rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);

        .hud-project-ref {
          display: flex;
          align-items: center;
          gap: 0.65rem;

          .hud-accent-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            box-shadow: 0 0 12px currentColor;
          }

          .hud-code-title {
            font-family: "Poppins", sans-serif;
            font-size: 0.74rem;
            font-weight: 600;
            color: #94a3b8;
            letter-spacing: 0.06em;
          }
        }

        .hud-index-badge {
          font-family: "Poppins", sans-serif;
          font-size: 0.92rem;
          color: #64748b;

          .hud-current-num {
            font-size: 1.25rem;
            font-weight: 800;
            color: #ffffff;
          }

          .hud-divider {
            margin: 0 0.35rem;
            color: #334155;
          }

          .hud-total-num {
            color: #64748b;
          }
        }
      }

      /* Main Kinetic Stage */
      .card-kinetic-stage {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: 1fr 1.15fr;
        gap: 4rem;
        align-items: center;
        padding: 2rem 0;

        @media (max-width: 1150px) {
          grid-template-columns: 1fr 1fr;
          gap: 2.5rem;
        }

        @media (max-width: 950px) {
          grid-template-columns: 1fr;
          gap: 2.5rem;
          padding: 1.5rem 0;
        }

        /* LEFT: KINETIC TYPOGRAPHY WITH GHOSTED TITLES */
        .stage-typographic-col {
          display: flex;
          flex-direction: column;

          .ghost-stream-prev,
          .ghost-stream-next {
            font-family: "Poppins", sans-serif;
            font-size: clamp(1.6rem, 3.2vw, 2.5rem);
            font-weight: 700;
            color: rgba(255, 255, 255, 0.14);
            line-height: 1.15;
            letter-spacing: -0.03em;
            user-select: none;
            pointer-events: none;
          }

          .active-monumental-title {
            display: flex;
            align-items: center;
            gap: 1.1rem;
            margin: 0.5rem 0;

            .active-indicator-bar {
              width: 5px;
              height: clamp(2.6rem, 5vw, 4.4rem);
              border-radius: 4px;
              box-shadow: 0 0 15px currentColor;
              flex-shrink: 0;
            }

            .title-text {
              font-family: "Poppins", sans-serif;
              font-size: clamp(2.6rem, 5vw, 4.4rem);
              font-weight: 900;
              line-height: 1.05;
              letter-spacing: -0.035em;
              background: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0.45) 100%);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              margin: 0;
            }
          }

          .project-tagline-text {
            font-family: "Poppins", sans-serif;
            font-size: clamp(0.95rem, 1.3vw, 1.05rem);
            color: #94a3b8;
            line-height: 1.6;
            margin: 1rem 0 1.75rem;
            max-width: 520px;
          }

          /* Metadata Strip */
          .stage-metadata-strip {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 2rem;
            padding: 1.1rem 0;
            border-top: 1px solid rgba(255, 255, 255, 0.08);
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            margin-bottom: 1.75rem;

            .meta-capsule {
              display: flex;
              flex-direction: column;
              gap: 0.25rem;

              .capsule-label {
                font-family: "Poppins", sans-serif;
                font-size: 0.68rem;
                font-weight: 600;
                color: #64748b;
                letter-spacing: 0.08em;
              }

              .capsule-val {
                font-family: "Poppins", sans-serif;
                font-size: 0.95rem;
                font-weight: 700;
                color: #ffffff;

                &.impact-highlight {
                  color: #34d399;
                }
              }
            }
          }

          /* Action Buttons */
          .stage-actions-cluster {
            display: flex;
            align-items: center;
            gap: 1rem;

            @media (max-width: 500px) {
              flex-direction: column;
              width: 100%;
            }

            .launch-live-site-btn {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 0.65rem;
              padding: 0.85rem 1.6rem;
              border-radius: 8px;
              background: #ffffff;
              color: #06070a;
              font-family: "Poppins", sans-serif;
              font-size: 0.82rem;
              font-weight: 700;
              letter-spacing: 0.04em;
              text-decoration: none;
              transition: all 0.25s ease;

              @media (max-width: 500px) {
                width: 100%;
              }

              .icon {
                font-size: 1rem;
              }

              &:hover {
                background: #38bdf8;
                box-shadow: 0 8px 30px rgba(56, 189, 248, 0.45);
              }
            }

            .view-specs-btn {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 0.5rem;
              padding: 0.85rem 1.3rem;
              border-radius: 8px;
              background: rgba(255, 255, 255, 0.05);
              border: 1px solid rgba(255, 255, 255, 0.12);
              color: #cbd5e1;
              font-family: "Poppins", sans-serif;
              font-size: 0.8rem;
              font-weight: 600;
              letter-spacing: 0.04em;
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

        /* RIGHT: 3D ANGLED SCREEN & FLOATING CYBER TOKEN */
        .stage-visual-col {
          position: relative;
          width: 100%;

          .angled-device-viewport {
            position: relative;
            width: 100%;
            border-radius: 20px;
            background: #05080f;
            border: 1px solid rgba(255, 255, 255, 0.15);
            box-shadow: 0 35px 80px rgba(0, 0, 0, 0.9),
              0 0 50px rgba(0, 0, 0, 0.6);
            overflow: hidden;
            transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.4s ease;

            &:hover {
              transform: perspective(1200px) rotateY(-2deg) rotateX(2deg) scale(1.02) !important;
              box-shadow: 0 45px 100px rgba(0, 0, 0, 0.95),
                0 0 40px rgba(56, 189, 248, 0.25);

              .device-screenshot-area .screenshot-img {
                transform: scale(1.04);
              }

              .device-screenshot-area .screenshot-hover-glass {
                opacity: 1;
              }
            }

            .device-browser-chrome {
              display: flex;
              align-items: center;
              justify-content: space-between;
              padding: 0.75rem 1.2rem;
              background: rgba(8, 12, 20, 0.96);
              border-bottom: 1px solid rgba(255, 255, 255, 0.08);

              .chrome-traffic-dots {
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

              .chrome-domain-pill {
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

                .icon {
                  font-size: 0.85rem;
                  color: #64748b;
                }

                &:hover {
                  color: #38bdf8;
                }
              }

              .chrome-live-chip {
                display: inline-flex;
                align-items: center;
                gap: 0.35rem;
                font-family: "Poppins", sans-serif;
                font-size: 0.68rem;
                font-weight: 700;
                color: #10b981;

                .dot {
                  width: 6px;
                  height: 6px;
                  border-radius: 50%;
                  background-color: #10b981;
                  box-shadow: 0 0 6px #10b981;
                }
              }
            }

            .device-screenshot-area {
              position: relative;
              width: 100%;
              height: 380px;
              background: #000;
              overflow: hidden;

              @media (max-width: 600px) {
                height: 230px;
              }

              .screenshot-anchor {
                display: block;
                width: 100%;
                height: 100%;
                position: relative;
                text-decoration: none;
              }

              .screenshot-img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                object-position: top center;
                transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
              }

              .screenshot-hover-glass {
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
                font-family: "Poppins", sans-serif;
                font-weight: 700;
                font-size: 0.82rem;
                letter-spacing: 0.06em;

                .icon {
                  font-size: 1.1rem;
                }
              }
            }
          }

          /* Floating 3D Cyber Keychain / Chip Token */
          .floating-cyber-keychain-token {
            position: absolute;
            top: -26px;
            right: -26px;
            z-index: 20;
            pointer-events: none;

            @media (max-width: 600px) {
              top: -12px;
              right: -12px;
            }

            .token-metallic-capsule {
              display: flex;
              align-items: center;
              gap: 0.65rem;
              padding: 0.5rem 1rem 0.5rem 0.6rem;
              border-radius: 50px;
              background: rgba(8, 12, 20, 0.95);
              border: 1px solid rgba(255, 255, 255, 0.15);
              backdrop-filter: blur(14px);

              .token-chip-image {
                width: 32px;
                height: 32px;
                object-fit: contain;
                filter: drop-shadow(0 2px 10px rgba(0, 0, 0, 0.6));
              }

              .token-meta {
                display: flex;
                flex-direction: column;

                .token-tag {
                  font-family: "Poppins", sans-serif;
                  font-size: 0.62rem;
                  color: #64748b;
                  font-weight: 600;
                }

                .token-serial {
                  font-family: "Poppins", sans-serif;
                  font-size: 0.78rem;
                  font-weight: 800;
                  color: #f8fafc;
                }
              }
            }
          }
        }
      }

      /* Card Bottom Strip */
      .card-bottom-strip {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 1.25rem;
        border-top: 1px solid rgba(255, 255, 255, 0.06);

        @media (max-width: 768px) {
          flex-direction: column;
          align-items: flex-start;
          gap: 1rem;
        }

        .strip-left {
          .strip-client {
            font-family: "Poppins", sans-serif;
            font-size: 0.82rem;
            color: #64748b;
            letter-spacing: 0.03em;

            strong {
              color: #cbd5e1;
              font-weight: 600;
            }
          }
        }

        .strip-right {
          .strip-tech-stack {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;

            .tech-pill {
              padding: 0.25rem 0.65rem;
              border-radius: 4px;
              background: rgba(255, 255, 255, 0.04);
              border: 1px solid rgba(255, 255, 255, 0.07);
              font-family: "Poppins", sans-serif;
              font-size: 0.72rem;
              color: #cbd5e1;
            }
          }
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     4. ARCHITECTURE & TECH SPECS MODAL
     -------------------------------------------------------------------------- */
  .specs-modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(3, 5, 9, 0.85);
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
    background: #080c14;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.9),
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
          rgba(8, 12, 20, 0.2) 0%,
          rgba(8, 12, 20, 0.98) 100%
        );
      }

      .modal-hero-text {
        position: absolute;
        bottom: 1.25rem;
        left: 1.5rem;
        right: 1.5rem;

        .modal-sub {
          font-family: "Poppins", sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          color: #38bdf8;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .modal-name {
          font-family: "Poppins", sans-serif;
          font-size: 1.65rem;
          font-weight: 800;
          color: #ffffff;
          margin: 0.25rem 0 0.2rem;
        }

        .modal-client {
          font-family: "Poppins", sans-serif;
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
          font-family: "Poppins", sans-serif;
          font-size: 0.7rem;
          font-weight: 700;
          color: #64748b;
          letter-spacing: 0.08em;
          margin: 0 0 0.5rem;
        }

        .spec-text {
          font-family: "Poppins", sans-serif;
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
            font-family: "Poppins", sans-serif;
            font-size: 0.65rem;
            color: #64748b;
            font-weight: 600;
          }

          .s-val {
            font-family: "Poppins", sans-serif;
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
          font-family: "Poppins", sans-serif;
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
          font-family: "Poppins", sans-serif;
          font-weight: 800;
          font-size: 0.82rem;
          letter-spacing: 0.04em;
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

@keyframes bounceDown {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(6px);
  }
}
`;

let content = fs.readFileSync('styles/global.scss', 'utf8');

const marker = '/* ==========================================================================\r\n   Full-Bleed Scroll-Driven Stacking Showcase';
let idx = content.indexOf(marker);

if (idx === -1) {
  const altMarker = '/* ==========================================================================\n   Full-Bleed Scroll-Driven Stacking Showcase';
  idx = content.indexOf(altMarker);
}

if (idx === -1) {
  console.error('Marker not found!');
  process.exit(1);
}

const updatedContent = content.substring(0, idx) + scssContent;
fs.writeFileSync('styles/global.scss', updatedContent, 'utf8');
console.log('Successfully updated styles/global.scss with white shade glow!');
