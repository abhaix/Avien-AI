const fs = require('fs');

const agencyScss = `
/* ==========================================================================
   Bespoke About Us / Agency Page (.about-agency-universe)
   First Section: "Let's talk." Founder Consultation & Interactive Calendar Desk
   Followed by Open Manifesto, Metrics & Core Collective (Zero Box Containers)
   ========================================================================== */

.about-agency-universe {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-color: #030509;
  color: #f8fafc;
  overflow: visible;
  padding: 4.5rem 0 7rem;

  /* Ambient White Shade Glow Aura (Inspired by Who We Are section) */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    max-width: 1300px;
    height: 520px;
    background: radial-gradient(ellipse at 50% 0%, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.02) 45%, rgba(3, 5, 9, 0) 75%);
    pointer-events: none;
    z-index: 1;
  }

  /* Fine Ambient Grid Pattern */
  .agency-ambient-grid {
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
     1. HERO: "LET'S TALK" CONSULTATION & PORCELAIN CALENDAR DESK
     -------------------------------------------------------------------------- */
  .agency-hero-consultation {
    position: relative;
    z-index: 2;
    padding: 2rem 0 5rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);

    .hero-top-badge-row {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 1.5rem;

      .floating-call-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.45rem 1.1rem;
        background: #ffffff;
        color: #030509;
        font-family: "Poppins", sans-serif;
        font-size: 0.76rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        border-radius: 6px;
        box-shadow: 0 4px 20px rgba(255, 255, 255, 0.25);

        .pulse-cyan {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #0284c7;
        }
      }
    }

    .consultation-split-grid {
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      gap: 5rem;
      align-items: start;

      @media (max-width: 1024px) {
        grid-template-columns: 1fr;
        gap: 3.5rem;
      }
    }

    /* Left Column: Founders, Headline, Scope, CTA */
    .consultation-left-col {
      display: flex;
      flex-direction: column;

      .founder-presence-row {
        display: flex;
        align-items: center;
        gap: 0.85rem;
        margin-bottom: 1.5rem;

        .founder-stacked-avatars {
          display: flex;
          align-items: center;

          .avatar-img {
            width: 38px;
            height: 38px;
            border-radius: 50%;
            object-fit: cover;
            border: 2px solid #030509;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);

            &.avatar-2 {
              margin-left: -12px;
            }
          }
        }

        .founder-presence-note {
          font-family: "Poppins", sans-serif;
          font-size: 0.88rem;
          color: #94a3b8;
          font-weight: 500;
        }
      }

      .consultation-headline {
        font-family: "Poppins", sans-serif;
        font-size: clamp(3.5rem, 6.5vw, 5.8rem);
        font-weight: 800;
        line-height: 1.02;
        letter-spacing: -0.04em;
        color: #ffffff;
        margin: 0 0 1.5rem;
      }

      .consultation-description {
        font-family: "Poppins", sans-serif;
        font-size: clamp(1.05rem, 1.4vw, 1.25rem);
        line-height: 1.68;
        color: #cbd5e1;
        max-width: 520px;
        margin: 0 0 2.2rem;
      }

      .consultation-action-row {
        margin-bottom: 3.5rem;

        .send-email-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.85rem;
          font-family: "Poppins", sans-serif;
          font-size: 0.84rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: #ffffff;
          text-decoration: none;
          transition: opacity 0.2s ease;

          .circular-arrow-icon {
            width: 38px;
            height: 38px;
            border-radius: 50%;
            background: #ffffff;
            color: #030509;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.15rem;
            transition: transform 0.25s ease, background 0.25s ease;
          }

          &:hover {
            opacity: 0.9;
            .circular-arrow-icon {
              transform: translateX(4px);
              background: #f1f5f9;
            }
          }
        }
      }

      .consultation-video-preview {
        .video-thumb-card {
          position: relative;
          width: 290px;
          aspect-ratio: 16 / 10;
          border-radius: 16px;
          overflow: hidden;
          background: #080c14;
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.12);
          transition: transform 0.3s ease, border-color 0.3s ease;

          .video-poster-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.5s ease;
          }

          .video-scrim-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(3, 5, 9, 0) 0%, rgba(3, 5, 9, 0.6) 100%);
          }

          .video-play-badge {
            position: absolute;
            bottom: 0.85rem;
            left: 0.85rem;
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            padding: 0.35rem 0.85rem;
            border-radius: 50px;
            background: rgba(3, 5, 9, 0.85);
            border: 1px solid rgba(255, 255, 255, 0.2);
            backdrop-filter: blur(10px);
            color: #ffffff;
            font-family: "Poppins", sans-serif;
            font-size: 0.72rem;
            font-weight: 600;
            cursor: pointer;

            .play-icon {
              font-size: 0.85rem;
              color: #ffffff;
            }
          }

          &:hover {
            border-color: rgba(255, 255, 255, 0.3);
            .video-poster-img {
              transform: scale(1.05);
            }
          }
        }
      }
    }

    /* Right Column: Porcelain Calendar Desk (Exact Match for Reference) */
    .consultation-right-col {
      .porcelain-calendar-desk {
        background: #ffffff;
        color: #0f172a;
        border-radius: 28px;
        padding: 2.8rem;
        box-shadow: 0 35px 90px rgba(0, 0, 0, 0.85), 0 0 45px rgba(255, 255, 255, 0.12);
        max-width: 540px;
        margin: 0 auto;

        @media (max-width: 600px) {
          padding: 1.75rem;
        }

        .desk-title {
          font-family: "Poppins", sans-serif;
          font-size: 1.55rem;
          font-weight: 800;
          text-align: center;
          color: #0f172a;
          letter-spacing: -0.02em;
          margin: 0 0 1.5rem;
        }

        .month-navigator {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          margin-bottom: 1.75rem;

          .month-nav-btn {
            background: transparent;
            border: none;
            font-size: 1.3rem;
            color: #ea580c;
            cursor: pointer;
            display: flex;
            align-items: center;
            padding: 0.25rem;
            transition: transform 0.2s ease;

            &:hover {
              transform: scale(1.15);
            }
          }

          .month-label {
            font-family: "Poppins", sans-serif;
            font-weight: 700;
            font-size: 1.02rem;
            color: #1e293b;
          }
        }

        .calendar-weekdays-row {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          text-align: center;
          font-family: "Poppins", sans-serif;
          font-size: 0.78rem;
          font-weight: 600;
          color: #64748b;
          margin-bottom: 0.85rem;
        }

        .calendar-dates-matrix {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 0.5rem;
          text-align: center;
          margin-bottom: 1.5rem;

          .date-cell {
            aspect-ratio: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            border: none;
            background: transparent;
            font-family: "Poppins", sans-serif;
            font-size: 0.95rem;
            font-weight: 600;
            color: #334155;
            cursor: pointer;
            position: relative;
            transition: all 0.2s ease;

            &.date-empty {
              cursor: default;
            }

            &.standard:hover {
              background: #f1f5f9;
            }

            /* Active highlighted days matching reference (e.g. 29, 30) */
            &.selected,
            &.available {
              background: #ffedd5;
              color: #c2410c;
              font-weight: 800;

              .selection-dot {
                width: 4px;
                height: 4px;
                border-radius: 50%;
                background: #ea580c;
                position: absolute;
                bottom: 5px;
              }
            }

            &.selected {
              background: #fed7aa;
              box-shadow: 0 0 0 2px #ea580c;
            }
          }
        }

        .calendar-slots-row {
          margin-bottom: 1.5rem;
          padding-top: 1rem;
          border-top: 1px solid #f1f5f9;

          .slots-label {
            display: flex;
            align-items: center;
            gap: 0.4rem;
            font-family: "Poppins", sans-serif;
            font-size: 0.78rem;
            font-weight: 700;
            color: #64748b;
            margin-bottom: 0.65rem;
          }

          .slots-pills {
            display: flex;
            flex-wrap: wrap;
            gap: 0.45rem;

            .slot-pill {
              padding: 0.35rem 0.8rem;
              border-radius: 50px;
              border: 1px solid #e2e8f0;
              background: #f8fafc;
              font-family: "Poppins", sans-serif;
              font-size: 0.76rem;
              font-weight: 600;
              color: #334155;
              cursor: pointer;
              transition: all 0.2s ease;

              &:hover {
                border-color: #cbd5e1;
                background: #f1f5f9;
              }

              &.active {
                background: #0f172a;
                color: #ffffff;
                border-color: #0f172a;
              }
            }
          }
        }

        .calendar-timezone-footer {
          padding-top: 1.25rem;
          border-top: 1px solid #f1f5f9;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          position: relative;

          .tz-label {
            font-family: "Poppins", sans-serif;
            font-size: 0.74rem;
            font-weight: 700;
            color: #64748b;
          }

          .tz-selector-wrap {
            position: relative;

            .tz-selector-btn {
              display: flex;
              align-items: center;
              gap: 0.5rem;
              background: transparent;
              border: none;
              font-family: "Poppins", sans-serif;
              font-size: 0.86rem;
              font-weight: 700;
              color: #0f172a;
              cursor: pointer;
              padding: 0;

              .globe-icon {
                font-size: 1.05rem;
                color: #64748b;
              }

              .dropdown-arrow {
                font-size: 0.65rem;
                color: #94a3b8;
              }
            }

            .tz-dropdown-menu {
              position: absolute;
              bottom: 100%;
              left: 0;
              width: 100%;
              background: #ffffff;
              border: 1px solid #e2e8f0;
              border-radius: 12px;
              box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
              padding: 0.5rem;
              margin-bottom: 0.5rem;
              z-index: 20;

              .tz-option {
                display: flex;
                align-items: center;
                justify-content: space-between;
                width: 100%;
                padding: 0.5rem 0.75rem;
                border: none;
                background: transparent;
                border-radius: 6px;
                font-family: "Poppins", sans-serif;
                font-size: 0.8rem;
                font-weight: 600;
                color: #334155;
                text-align: left;
                cursor: pointer;

                &:hover {
                  background: #f8fafc;
                  color: #0f172a;
                }

                &.active {
                  background: #ffedd5;
                  color: #c2410c;
                  font-weight: 700;
                }

                .tz-city-badge {
                  font-size: 0.72rem;
                  color: #64748b;
                }
              }
            }
          }
        }
      }
    }

    .hero-live-clock-bar {
      display: flex;
      justify-content: flex-end;
      margin-top: 2.5rem;

      .live-clock-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.65rem;
        font-family: "Poppins", sans-serif;
        font-size: 0.8rem;
        color: #94a3b8;

        .clock-pulse {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 10px #10b981;
        }

        strong {
          color: #ffffff;
        }

        .sep {
          color: rgba(255, 255, 255, 0.2);
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     2. MANIFESTO & PHILOSOPHY (ZERO BOX CONTAINERS)
     -------------------------------------------------------------------------- */
  .agency-manifesto-section {
    position: relative;
    z-index: 2;
    padding: 6rem 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);

    .manifesto-header-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 2.5rem;

      .manifesto-pill-tag {
        display: inline-block;
        padding: 0.35rem 0.9rem;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.18);
        border-radius: 30px;
        font-family: "Poppins", sans-serif;
        font-size: 0.82rem;
        font-weight: 600;
        color: #ffffff;
      }

      .manifesto-code {
        font-family: monospace;
        font-size: 0.8rem;
        color: rgba(255, 255, 255, 0.4);
      }
    }

    .manifesto-split-layout {
      display: grid;
      grid-template-columns: 1.25fr 1fr;
      gap: 4.5rem;
      margin-bottom: 5rem;

      @media (max-width: 992px) {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .manifesto-monumental-title {
        font-family: "Poppins", sans-serif;
        font-size: clamp(2.2rem, 3.8vw, 3.4rem);
        font-weight: 800;
        line-height: 1.15;
        letter-spacing: -0.03em;
        color: #ffffff;
        margin: 0;

        .title-gradient {
          display: inline;
          background: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0.4) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      }

      .manifesto-text-col {
        .manifesto-lead-p {
          font-family: "Poppins", sans-serif;
          font-size: 1.15rem;
          line-height: 1.7;
          color: #e2e8f0;
          margin-bottom: 1.25rem;
        }

        .manifesto-body-p {
          font-family: "Poppins", sans-serif;
          font-size: 0.98rem;
          line-height: 1.68;
          color: #94a3b8;
          margin: 0;
        }
      }
    }

    /* Three Open Foundational Tenets (Zero Card Containers!) */
    .manifesto-tenets-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 3.5rem;

      @media (max-width: 900px) {
        grid-template-columns: 1fr;
        gap: 2.5rem;
      }

      .tenet-entry {
        display: flex;
        flex-direction: column;

        .tenet-index {
          font-family: monospace;
          font-size: 0.95rem;
          font-weight: 700;
          color: #38bdf8;
          margin-bottom: 0.75rem;
        }

        .tenet-heading {
          font-family: "Poppins", sans-serif;
          font-size: 1.35rem;
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 0.85rem;
        }

        .tenet-description {
          font-family: "Poppins", sans-serif;
          font-size: 0.92rem;
          line-height: 1.65;
          color: #94a3b8;
          margin: 0;
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     3. METRICS OPEN STRIP
     -------------------------------------------------------------------------- */
  .agency-metrics-strip {
    position: relative;
    z-index: 2;
    padding: 5rem 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);

    .metrics-open-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 2rem;

      .metric-box {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;

        .metric-num {
          font-family: "Poppins", sans-serif;
          font-size: clamp(2.4rem, 4vw, 3.6rem);
          font-weight: 800;
          letter-spacing: -0.04em;
          color: #ffffff;
          line-height: 1;
        }

        .metric-label {
          font-family: "Poppins", sans-serif;
          font-size: 0.82rem;
          color: #94a3b8;
          font-weight: 500;
        }
      }

      .metric-separator {
        width: 1px;
        height: 60px;
        background: rgba(255, 255, 255, 0.1);

        @media (max-width: 800px) {
          display: none;
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     4. THE CORE COLLECTIVE / LEADERSHIP (OPEN PORTRAITS, ZERO CARDS)
     -------------------------------------------------------------------------- */
  .agency-leadership-section {
    position: relative;
    z-index: 2;
    padding: 6rem 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);

    .leadership-header-row {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      margin-bottom: 3.5rem;

      .leadership-pill {
        display: inline-block;
        padding: 0.35rem 0.9rem;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.18);
        border-radius: 30px;
        font-family: "Poppins", sans-serif;
        font-size: 0.82rem;
        font-weight: 600;
        color: #ffffff;
        margin-bottom: 0.85rem;
      }

      .leadership-heading {
        font-family: "Poppins", sans-serif;
        font-size: clamp(2rem, 3.2vw, 2.75rem);
        font-weight: 800;
        letter-spacing: -0.03em;
        color: #ffffff;
        margin: 0;
      }

      .leadership-code {
        font-family: monospace;
        font-size: 0.8rem;
        color: rgba(255, 255, 255, 0.4);
      }
    }

    .leadership-open-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 2.5rem;

      @media (max-width: 1024px) {
        grid-template-columns: repeat(2, 1fr);
      }

      @media (max-width: 550px) {
        grid-template-columns: 1fr;
      }

      .leader-open-item {
        display: flex;
        flex-direction: column;

        .leader-image-frame {
          width: 100%;
          aspect-ratio: 1;
          border-radius: 16px;
          overflow: hidden;
          background: #080c14;
          margin-bottom: 1.2rem;

          .leader-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.5s ease;
          }
        }

        &:hover .leader-img {
          transform: scale(1.05);
        }

        .leader-name {
          font-family: "Poppins", sans-serif;
          font-size: 1.25rem;
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 0.35rem;
        }

        .leader-role {
          font-family: "Poppins", sans-serif;
          font-size: 0.78rem;
          font-weight: 600;
          color: #38bdf8;
          margin-bottom: 0.75rem;
        }

        .leader-bio {
          font-family: "Poppins", sans-serif;
          font-size: 0.86rem;
          line-height: 1.6;
          color: #94a3b8;
          margin: 0;
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     5. DIRECT OUTREACH COLOPHON
     -------------------------------------------------------------------------- */
  .agency-colophon-section {
    position: relative;
    z-index: 2;
    padding: 6rem 0 2rem;

    .colophon-inner-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 3rem;
      flex-wrap: wrap;

      .colophon-tag {
        display: inline-block;
        padding: 0.3rem 0.85rem;
        border-radius: 30px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.16);
        font-family: "Poppins", sans-serif;
        font-size: 0.76rem;
        font-weight: 600;
        color: #ffffff;
        margin-bottom: 1rem;
      }

      .colophon-headline {
        font-family: "Poppins", sans-serif;
        font-size: clamp(1.8rem, 3vw, 2.75rem);
        font-weight: 800;
        letter-spacing: -0.03em;
        color: #ffffff;
        margin: 0 0 0.85rem;
      }

      .colophon-sub {
        font-family: "Poppins", sans-serif;
        font-size: 1rem;
        color: #94a3b8;
        max-width: 540px;
        margin: 0;
      }

      .colophon-actions {
        display: flex;
        align-items: center;
        gap: 1.25rem;
        flex-wrap: wrap;

        .colophon-book-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.65rem;
          padding: 0.9rem 1.8rem;
          background: #ffffff;
          color: #030509;
          font-family: "Poppins", sans-serif;
          font-size: 0.85rem;
          font-weight: 800;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          transition: all 0.25s ease;

          &:hover {
            background: #f1f5f9;
            box-shadow: 0 4px 20px rgba(255, 255, 255, 0.3);
          }
        }

        .colophon-inquiry-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-family: "Poppins", sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: #ffffff;
          text-decoration: none;

          &:hover {
            color: #38bdf8;
          }
        }
      }
    }
  }

  /* --------------------------------------------------------------------------
     6. BOOKING MODAL & VIDEO MODAL
     -------------------------------------------------------------------------- */
  .booking-modal-backdrop,
  .video-modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(3, 5, 9, 0.85);
    backdrop-filter: blur(12px);
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
  }

  .booking-modal-dialog {
    background: #090d16;
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 24px;
    padding: 2.8rem;
    max-width: 520px;
    width: 100%;
    position: relative;
    box-shadow: 0 25px 70px rgba(0, 0, 0, 0.8);

    .modal-close-btn {
      position: absolute;
      top: 1.25rem;
      right: 1.25rem;
      background: transparent;
      border: none;
      color: #94a3b8;
      font-size: 1.4rem;
      cursor: pointer;

      &:hover {
        color: #ffffff;
      }
    }

    .modal-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-family: "Poppins", sans-serif;
      font-size: 0.76rem;
      font-weight: 700;
      color: #38bdf8;
      margin-bottom: 0.5rem;
    }

    .modal-main-title {
      font-family: "Poppins", sans-serif;
      font-size: 1.6rem;
      font-weight: 800;
      color: #ffffff;
      margin: 0 0 0.6rem;
    }

    .modal-slot-display {
      font-family: "Poppins", sans-serif;
      font-size: 0.85rem;
      color: #cbd5e1;
      margin-bottom: 1.75rem;

      .icon {
        color: #38bdf8;
      }

      strong {
        color: #ffffff;
      }
    }

    .booking-form {
      display: flex;
      flex-direction: column;
      gap: 1.2rem;

      .form-group {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;

        label {
          font-family: "Poppins", sans-serif;
          font-size: 0.78rem;
          font-weight: 600;
          color: #94a3b8;
        }

        .modal-input,
        .modal-textarea {
          padding: 0.75rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 8px;
          color: #ffffff;
          font-family: "Poppins", sans-serif;
          font-size: 0.85rem;
          outline: none;

          &:focus {
            border-color: #38bdf8;
          }
        }
      }

      .confirm-booking-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        padding: 0.85rem 1.5rem;
        background: #ffffff;
        color: #030509;
        font-family: "Poppins", sans-serif;
        font-size: 0.85rem;
        font-weight: 800;
        border-radius: 8px;
        border: none;
        cursor: pointer;
        margin-top: 0.5rem;

        &:hover {
          background: #f1f5f9;
        }
      }

      .privacy-reassurance {
        font-family: "Poppins", sans-serif;
        font-size: 0.72rem;
        color: #64748b;
        text-align: center;
      }
    }

    .booking-success-view {
      text-align: center;
      padding: 1.5rem 0;

      .success-icon-circ {
        width: 55px;
        height: 55px;
        border-radius: 50%;
        background: #10b981;
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.8rem;
        margin: 0 auto 1.25rem;
      }

      .success-modal-title {
        font-family: "Poppins", sans-serif;
        font-size: 1.5rem;
        font-weight: 800;
        color: #ffffff;
        margin: 0 0 0.85rem;
      }

      .success-modal-desc {
        font-family: "Poppins", sans-serif;
        font-size: 0.9rem;
        line-height: 1.65;
        color: #94a3b8;
        margin: 0 0 1.75rem;

        strong {
          color: #ffffff;
        }
      }

      .success-dismiss-btn {
        padding: 0.65rem 2rem;
        border-radius: 8px;
        background: #ffffff;
        color: #030509;
        font-family: "Poppins", sans-serif;
        font-size: 0.85rem;
        font-weight: 800;
        border: none;
        cursor: pointer;
      }
    }
  }

  .video-modal-dialog {
    background: #090d16;
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 20px;
    padding: 2.5rem;
    max-width: 650px;
    width: 100%;
    position: relative;

    .video-modal-close {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: transparent;
      border: none;
      color: #94a3b8;
      font-size: 1.4rem;
      cursor: pointer;
      &:hover { color: #ffffff; }
    }

    .video-placeholder-display {
      text-align: center;
      padding: 2.5rem 1.5rem;
      background: rgba(255, 255, 255, 0.02);
      border-radius: 14px;
      border: 1px dashed rgba(255, 255, 255, 0.15);

      .large-play-icon {
        font-size: 3rem;
        color: #38bdf8;
        margin-bottom: 1rem;
      }

      h4 {
        font-family: "Poppins", sans-serif;
        font-size: 1.25rem;
        color: #ffffff;
        margin: 0 0 0.5rem;
      }

      p {
        font-family: "Poppins", sans-serif;
        font-size: 0.88rem;
        color: #94a3b8;
        max-width: 440px;
        margin: 0 auto;
      }
    }
  }
}
`;

const globalPath = 'styles/global.scss';
let content = fs.readFileSync(globalPath, 'utf8');

// Check if already appended
const marker = '/* ==========================================================================\r\n   Bespoke About Us / Agency Page';
let idx = content.indexOf(marker);
if (idx === -1) {
  const altMarker = '/* ==========================================================================\n   Bespoke About Us / Agency Page';
  idx = content.indexOf(altMarker);
}

if (idx !== -1) {
  content = content.substring(0, idx);
}

content = content.trimEnd() + '\n' + agencyScss;
fs.writeFileSync(globalPath, content, 'utf8');
console.log('Successfully updated styles/global.scss with About Us / Agency Page styles!');
