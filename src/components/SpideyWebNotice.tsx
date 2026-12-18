import React from 'react';

/**
 * Pure GPU-composited Spider-Man sequence with zero JS animation overhead:
 * 1. Smoothly descends from the top edge on a vertical silk web thread above the title.
 * 2. Immediately upon arrival, dots and the scalloped cloud notice pop in cleanly.
 * 3. Begins a seamless continuous pendulum swing (starting cleanly from 0deg with zero snap).
 */
export const SpideyWebNotice: React.FC = () => {
  return (
    <div
      data-chibi-clear="true"
      className="spidey-notice-root"
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        gap: '0.45rem',
        marginTop: 'clamp(0.95rem, 2.4vh, 1.85rem)',
        paddingLeft: 'clamp(0.25rem, 2vw, 1.85rem)',
        zIndex: 12,
        maxWidth: '100%',
        minWidth: 0,
      }}
    >
      <style>{`
        .spidey-cloud-box {
          animation: spideyCloudIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) 1.24s both;
          will-change: transform, opacity;
          position: relative;
          flex: 1 1 auto;
          min-width: 0;
          max-width: clamp(210px, 34vw, 375px);
          padding: clamp(1.1rem, 2.3vw, 1.65rem) clamp(1.4rem, 3.2vw, 2.5rem);
          text-align: left;
        }
        .spidey-hero-img {
          width: clamp(66px, 8.4vw, 110px);
          height: auto;
          display: block;
          position: relative;
          zIndex: 2;
          transform: scaleX(-1);
        }
        @media (max-width: 520px) {
          .spidey-notice-root {
            padding-left: 0 !important;
            gap: 0.25rem !important;
          }
          .spidey-hero-img {
            width: 60px;
          }
          .spidey-cloud-box {
            max-width: 245px;
            padding: 0.95rem 1.25rem;
          }
        }
        @keyframes spideyDrop {
          0% {
            transform: translate3d(0, -480px, 0);
            opacity: 0;
          }
          12% {
            opacity: 1;
          }
          100% {
            transform: translate3d(0, 0, 0);
            opacity: 1;
          }
        }
        @keyframes spideySwaySeamless {
          0% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(2.4deg);
          }
          75% {
            transform: rotate(-2.4deg);
          }
          100% {
            transform: rotate(0deg);
          }
        }
        @keyframes spideyDotPop {
          0% {
            transform: scale(0.3);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        @keyframes spideyCloudIn {
          0% {
            transform: translate3d(-8px, 0, 0) scale(0.88);
            opacity: 0;
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 1;
          }
        }
        .spidey-drop-wrap {
          position: relative;
          flex-shrink: 0;
          animation: spideyDrop 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both;
          will-change: transform, opacity;
        }
        .spidey-pendulum {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          transform-origin: center -620px;
          animation: spideySwaySeamless 5.2s ease-in-out 1.45s infinite;
          will-change: transform;
        }
        .spidey-dot-1 {
          animation: spideyDotPop 0.2s cubic-bezier(0.22, 1, 0.36, 1) 1.08s both;
          will-change: transform, opacity;
        }
        .spidey-dot-2 {
          animation: spideyDotPop 0.2s cubic-bezier(0.22, 1, 0.36, 1) 1.14s both;
          will-change: transform, opacity;
        }
        .spidey-dot-3 {
          animation: spideyDotPop 0.2s cubic-bezier(0.22, 1, 0.36, 1) 1.2s both;
          will-change: transform, opacity;
        }
      `}</style>

      {/* Descending Upside-Down Spider-Man */}
      <div className="spidey-drop-wrap">
        <div className="spidey-pendulum">
          {/* Silk Web Strand extending seamlessly from top edge down above title into his hand */}
          <svg
            width="10"
            height="720"
            viewBox="0 0 10 720"
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: 'calc(100% - 2px)',
              left: '50%',
              transform: 'translateX(-50%)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          >
            <line
              x1="5"
              y1="0"
              x2="5"
              y2="720"
              stroke="rgba(30, 41, 59, 0.5)"
              strokeWidth="3.8"
            />
            <line
              x1="5"
              y1="0"
              x2="5"
              y2="720"
              stroke="#FFFFFF"
              strokeWidth="2.2"
            />
          </svg>

          <img
            src="/assets/spidey-hanging.png"
            alt="Spider-Man hanging upside down holding his web and pointing toward the notice"
            draggable={false}
            className="spidey-hero-img"
            style={{
              position: 'relative',
              zIndex: 2,
            }}
          />
        </div>
      </div>

      {/* Dots & Scalloped Cloud Message Bubble Beside His Gesturing Right Hand */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.45rem',
          marginBottom: 'clamp(0.95rem, 2.2vw, 1.65rem)',
          flexWrap: 'nowrap',
          minWidth: 0,
        }}
      >
        <div
          aria-hidden="true"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            flexShrink: 0,
            transform: 'translateY(-4px) rotate(-6deg)',
          }}
        >
          {[
            { size: 5.5, cls: 'spidey-dot-1' },
            { size: 8, cls: 'spidey-dot-2' },
            { size: 10.5, cls: 'spidey-dot-3' },
          ].map((dot, i) => (
            <span
              key={i}
              className={dot.cls}
              style={{
                width: `${dot.size}px`,
                height: `${dot.size}px`,
                borderRadius: '9999px',
                background: '#FFFFFF',
                border: '1.5px solid rgba(12, 24, 52, 0.45)',
                boxShadow: '0 2px 5px rgba(6, 12, 28, 0.25)',
                display: 'inline-block',
              }}
            />
          ))}
        </div>

        <div className="spidey-cloud-box">
          <svg
            viewBox="0 0 360 170"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              zIndex: 0,
              overflow: 'visible',
            }}
          >
            <defs>
              <linearGradient id="spideyCloudFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="72%" stopColor="#F0F8FF" />
                <stop offset="100%" stopColor="#DCEEFF" />
              </linearGradient>
            </defs>
            <path
              d="M 56 36 C 54 12, 96 6, 114 26 C 132 4, 184 4, 198 26 C 218 4, 270 8, 278 30 C 314 16, 344 42, 330 68 C 356 80, 354 122, 326 128 C 332 156, 290 166, 266 146 C 246 168, 196 168, 180 146 C 160 168, 108 166, 94 144 C 62 162, 26 144, 34 118 C 8 106, 8 64, 34 56 C 22 36, 42 24, 56 36 Z"
              fill="rgba(6, 14, 34, 0.28)"
              transform="translate(3, 6)"
            />
            <path
              d="M 56 36 C 54 12, 96 6, 114 26 C 132 4, 184 4, 198 26 C 218 4, 270 8, 278 30 C 314 16, 344 42, 330 68 C 356 80, 354 122, 326 128 C 332 156, 290 166, 266 146 C 246 168, 196 168, 180 146 C 160 168, 108 166, 94 144 C 62 162, 26 144, 34 118 C 8 106, 8 64, 34 56 C 22 36, 42 24, 56 36 Z"
              fill="url(#spideyCloudFill)"
              stroke="#38BDF8"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
          </svg>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontFamily: "'Orbitron', sans-serif",
                fontSize: '0.58rem',
                fontWeight: 800,
                letterSpacing: '0.1em',
                color: '#DC2626',
                marginBottom: '0.2rem',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '9999px',
                  backgroundColor: '#EF4444',
                }}
              />
              <span>SPIDEY NOTICE</span>
            </div>

            <p
              style={{
                margin: 0,
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: 'clamp(0.73rem, 1.3vw, 0.85rem)',
                fontWeight: 700,
                lineHeight: 1.36,
                color: '#0B1936',
                textShadow: 'none',
              }}
            >
              Problem statements will be announced soon! Keep visiting this site for the problem statements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
