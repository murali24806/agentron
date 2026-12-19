import React, { useState } from 'react';
import { ArrowLeft, Phone, Plus, UserPlus } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { soundEngine } from '../utils/soundEngine';
import { ComicCameo } from '../components/ComicCameo';

interface FaqPageProps {
  onBackHome: () => void;
  onOpenRegister: () => void;
}

/** FAQ page: a rounded comic accordion, one answer open at a time. */
export const FaqPage: React.FC<FaqPageProps> = ({ onBackHome, onOpenRegister }) => {
  const faqs = EVENT_CONFIG.faqs;
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section
      id="faq-view"
      className="section-shell"
      aria-labelledby="faq-title"
      style={{
        minHeight: 'calc(100vh - var(--nav-height))',
        paddingTop: 'clamp(1.25rem, 3vw, 2.25rem)',
        paddingBottom: 'clamp(3rem, 6vw, 5rem)',
      }}
    >
      <style>{`
        .faq-cameo { justify-content: center; margin-top: 1.6rem; }
        .faq-wrap { max-width: 860px; margin: 0 auto; }
        .faq-back {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          min-height: 44px;
          padding: 0 1.1rem;
          border-radius: 9999px;
          border: 3px solid var(--comic-ink);
          box-shadow: 3px 3px 0 var(--comic-ink);
          background: #FFFFFF;
          color: var(--comic-ink);
          font: 800 0.86rem 'Plus Jakarta Sans', system-ui, sans-serif;
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
        }
        .faq-back:hover { background: var(--comic-yellow); transform: translate(-2px, -2px); box-shadow: 5px 5px 0 var(--comic-ink); }

        .faq-list { display: flex; flex-direction: column; gap: 1rem; }
        .faq-item {
          border-radius: 20px;
          border: 3px solid var(--comic-ink);
          box-shadow: 5px 5px 0 var(--comic-ink);
          background: #FFFFFF;
          overflow: hidden;
          transition: background-color 0.2s ease;
        }
        .faq-item[data-open="true"] { background-color: var(--comic-yellow); }
        .faq-q {
          width: 100%;
          min-height: 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 0.95rem 1.2rem;
          background: none;
          border: none;
          border-radius: 17px;
          text-align: left;
          cursor: pointer;
          font: 800 clamp(1rem, 2vw, 1.15rem) 'Plus Jakarta Sans', system-ui, sans-serif;
          color: var(--comic-ink);
        }
        .faq-q:focus-visible { outline: 3px solid var(--comic-blue); outline-offset: -5px; }
        .faq-icon {
          flex-shrink: 0;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 3px solid var(--comic-ink);
          background: var(--comic-red);
          color: #FFFFFF;
          transition: transform 0.25s ease, background-color 0.2s ease;
        }
        .faq-item[data-open="true"] .faq-icon { transform: rotate(45deg); background: var(--comic-ink); }
        .faq-a {
          margin: 0;
          padding: 0 1.2rem 1.2rem;
          font: 500 0.98rem/1.6 'Plus Jakarta Sans', system-ui, sans-serif;
          color: #222222;
          text-shadow: none;
          max-width: 70ch;
        }

        .faq-help {
          margin-top: 2.5rem;
          padding: 1.5rem 1.4rem;
          border-radius: 24px;
          border: 3px solid var(--comic-ink);
          box-shadow: 6px 6px 0 var(--comic-ink);
          background-color: var(--comic-paper);
          color: var(--comic-ink);
        }
        .faq-help h2, .faq-help p { text-shadow: none; }
        .faq-help-row { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 1rem; }
        .faq-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          min-height: 44px;
          padding: 0 1rem;
          border-radius: 9999px;
          border: 3px solid var(--comic-ink);
          box-shadow: 3px 3px 0 var(--comic-ink);
          background: #FFFFFF;
          color: var(--comic-ink);
          font: 800 0.86rem 'Plus Jakarta Sans', system-ui, sans-serif;
          text-decoration: none;
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .faq-pill:hover { transform: translate(-2px, -2px); box-shadow: 5px 5px 0 var(--comic-ink); }
        .faq-pill--cta {
          background: var(--comic-red);
          color: #FFFFFF;
          font-family: var(--font-comic);
          font-weight: 400;
          font-size: 1.15rem;
          letter-spacing: 0.06em;
        }
        @media (prefers-reduced-motion: reduce) {
          .faq-back, .faq-icon, .faq-pill, .faq-item { transition: none; }
          .faq-back:hover, .faq-pill:hover { transform: none; }
        }
      `}</style>

      <div className="container">
        <div className="faq-wrap">
          <button
            type="button"
            className="faq-back"
            onClick={() => {
              soundEngine.playUiClick();
              onBackHome();
            }}
          >
            <ArrowLeft size={16} strokeWidth={2.8} />
            Back to Home
          </button>

          <div style={{ textAlign: 'center', margin: '1.6rem 0 2.2rem' }}>
            <h1
              id="faq-title"
              className="font-comic"
              style={{
                margin: 0,
                fontSize: 'clamp(2.8rem, 7vw, 4.4rem)',
                lineHeight: 1,
                color: 'var(--comic-yellow)',
                textShadow: '4px 4px 0 var(--comic-ink)',
              }}
            >
              FAQS
            </h1>
            <p
              style={{
                margin: '0.7rem auto 0',
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: '1.02rem',
                fontWeight: 600,
                color: '#E2E8F0',
              }}
            >
              Everything you need to know before you assemble your squad.
            </p>
            <ComicCameo
              className="faq-cameo"
              src="/assets/verse/spider-ham.jpg"
              alt="Spider-Ham with his hands on his hips"
              name="SPIDER-HAM"
              quote="Got questions? I've got answers. Tap one below!"
              focus="50% 22%"
              tilt={-4}
            />
          </div>

          <div className="faq-list">
            {faqs.map((f) => {
              const open = openId === f.id;
              const panelId = `faq-panel-${f.id}`;
              const buttonId = `faq-q-${f.id}`;
              return (
                <div key={f.id} className="faq-item" data-open={open}>
                  <h2 style={{ margin: 0, textShadow: 'none' }}>
                    <button
                      id={buttonId}
                      type="button"
                      className="faq-q"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => {
                        soundEngine.playUiClick();
                        setOpenId(open ? null : f.id);
                      }}
                    >
                      <span>{f.question}</span>
                      <span className="faq-icon" aria-hidden="true">
                        <Plus size={18} strokeWidth={3.2} />
                      </span>
                    </button>
                  </h2>
                  <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
                    <p className="faq-a">{f.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="faq-help comic-dots">
            <h2 className="font-comic" style={{ margin: 0, fontSize: '1.9rem', lineHeight: 1 }}>
              STILL STUCK?
            </h2>
            <p style={{ margin: '0.4rem 0 0', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", fontWeight: 600 }}>
              Call a coordinator, or lock in your team now.
            </p>
            <div className="faq-help-row">
              {EVENT_CONFIG.contacts.map((c) => (
                <a key={c.id} className="faq-pill" href={c.telHref}>
                  <Phone size={15} strokeWidth={2.6} />
                  {c.name.replace(/^Mr\.\s+/i, '')}
                </a>
              ))}
              <button
                type="button"
                className="faq-pill faq-pill--cta"
                onClick={() => {
                  soundEngine.playUiClick();
                  onOpenRegister();
                }}
              >
                <UserPlus size={17} strokeWidth={2.6} />
                REGISTER YOUR SQUAD
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
