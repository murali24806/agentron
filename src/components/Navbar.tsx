import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { UserPlus } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export type AppView = 'home' | 'register' | 'faq';

interface NavbarProps {
  activeView: AppView;
  activeSection: string;
  onNavigateHome: (sectionId?: string) => void;
  onOpenRegister: () => void;
  onOpenFaq: () => void;
}

const HOME_NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Details' },
  { id: 'sponsors', label: 'Sponsors' },
  { id: 'organizing-clubs', label: 'Clubs' },
  { id: 'location', label: 'Location' },
  { id: 'faq', label: 'FAQs' },
];

// Colour layers that sweep in ahead of the panel (staggered-menu style).
const PRELAYER_COLORS = ['#FFD400', '#1D4ED8', '#C1121F'];

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  activeSection,
  onNavigateHome,
  onOpenRegister,
  onOpenFaq,
}) => {
  const [open, setOpen] = useState(false);
  const [toggleText, setToggleText] = useState(['Menu', 'Close']);

  const openRef = useRef(false);
  const busyRef = useRef(false);
  const panelRef = useRef<HTMLElement>(null);
  const prelayersRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const textInnerRef = useRef<HTMLSpanElement>(null);
  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);

  // The hero already shows the big AGENTRON title, so the floating wordmark
  // stays hidden until that title scrolls off the top (always shown on other pages).
  const [heroTitleVisible, setHeroTitleVisible] = useState(activeView === 'home');
  useEffect(() => {
    const el = activeView === 'home' ? document.getElementById('hero-title') : null;
    if (!el) {
      setHeroTitleVisible(false);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setHeroTitleVisible(entry.isIntersecting),
      { rootMargin: '-72px 0px 0px 0px', threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeView]);
  const showWordmark = !heroTitleVisible && !open;

  // Park the panel and its colour layers off-screen to the right.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const layers = prelayersRef.current
        ? Array.from(prelayersRef.current.querySelectorAll('.sm-prelayer'))
        : [];
      gsap.set([panelRef.current, ...layers], { xPercent: 100 });
      gsap.set(iconRef.current, { rotate: 0, transformOrigin: '50% 50%' });
      gsap.set(textInnerRef.current, { yPercent: 0 });
    });
    return () => ctx.revert();
  }, []);

  const playOpen = useCallback(() => {
    const panel = panelRef.current;
    if (!panel || busyRef.current) return;
    busyRef.current = true;
    openTlRef.current?.kill();
    closeTweenRef.current?.kill();

    const layers = prelayersRef.current
      ? Array.from(prelayersRef.current.querySelectorAll<HTMLElement>('.sm-prelayer'))
      : [];
    const labels = Array.from(panel.querySelectorAll('.sm-panel-itemLabel'));
    const numbers = Array.from(panel.querySelectorAll('.sm-panel-item'));
    const cta = panel.querySelector('.sm-panel-cta');

    gsap.set(labels, { yPercent: 140, rotate: 10 });
    gsap.set(numbers, { '--sm-num-opacity': 0 });
    if (cta) gsap.set(cta, { y: 25, opacity: 0 });

    const tl = gsap.timeline({ onComplete: () => (busyRef.current = false) });
    layers.forEach((el, i) => {
      tl.fromTo(
        el,
        { xPercent: Number(gsap.getProperty(el, 'xPercent')) },
        { xPercent: 0, duration: 0.5, ease: 'power4.out' },
        i * 0.07
      );
    });
    const panelStart = (layers.length ? (layers.length - 1) * 0.07 : 0) + 0.08;
    tl.fromTo(
      panel,
      { xPercent: Number(gsap.getProperty(panel, 'xPercent')) },
      { xPercent: 0, duration: 0.65, ease: 'power4.out' },
      panelStart
    );
    tl.to(
      labels,
      { yPercent: 0, rotate: 0, duration: 1, ease: 'power4.out', stagger: 0.1 },
      panelStart + 0.15
    );
    tl.to(
      numbers,
      { '--sm-num-opacity': 1, duration: 0.6, ease: 'power2.out', stagger: 0.08 },
      panelStart + 0.25
    );
    if (cta) {
      tl.to(cta, { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' }, panelStart + 0.3);
    }
    openTlRef.current = tl;
  }, []);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;
    closeTweenRef.current?.kill();
    const layers = prelayersRef.current
      ? Array.from(prelayersRef.current.querySelectorAll('.sm-prelayer'))
      : [];
    closeTweenRef.current = gsap.to([...layers, panelRef.current], {
      xPercent: 100,
      duration: 0.32,
      ease: 'power3.in',
      overwrite: 'auto',
      onComplete: () => {
        busyRef.current = false;
      },
    });
  }, []);

  const animateToggle = useCallback((opening: boolean) => {
    gsap.to(iconRef.current, {
      rotate: opening ? 225 : 0,
      duration: opening ? 0.8 : 0.35,
      ease: 'power4.out',
    });
    setToggleText(opening ? ['Menu', 'Close'] : ['Close', 'Menu']);
    gsap.set(textInnerRef.current, { yPercent: 0 });
    gsap.to(textInnerRef.current, { yPercent: -50, duration: 0.6, ease: 'power4.out' });
  }, []);

  const setMenu = useCallback(
    (next: boolean) => {
      if (openRef.current === next) return;
      openRef.current = next;
      setOpen(next);
      if (next) playOpen();
      else playClose();
      animateToggle(next);
    },
    [playOpen, playClose, animateToggle]
  );

  // Keep the off-screen panel out of the tab order while closed.
  useEffect(() => {
    panelRef.current?.toggleAttribute('inert', !open);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setMenu]);

  const handleHomeNavClick = (id: string) => {
    soundEngine.playUiClick();
    setMenu(false);
    // FAQs is its own page; every other item is a section of the home page.
    if (id === 'faq') onOpenFaq();
    else onNavigateHome(id);
  };

  const handleRegisterClick = () => {
    soundEngine.playUiClick();
    setMenu(false);
    onOpenRegister();
  };

  return (
    <>
      {/* No bar: the AGENTRON wordmark floats top left, Register and Menu top right.
          The header itself lets clicks through to the page underneath. */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          height: 'var(--nav-height)',
          pointerEvents: 'none',
        }}
      >
        <div
          className="container"
          style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <a
            href="#home"
            className="nav-wordmark font-comic"
            data-show={showWordmark}
            aria-hidden={!showWordmark}
            tabIndex={showWordmark ? 0 : -1}
            aria-label="AGENTRON home"
            onClick={(e) => {
              e.preventDefault();
              handleHomeNavClick('home');
            }}
          >
            AGENTRON
          </a>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', pointerEvents: 'auto' }}>
            {/* Hidden while the menu is open: the panel has its own Register button. */}
            <button
              type="button"
              onClick={handleRegisterClick}
              onMouseEnter={() => soundEngine.playUiHover()}
              className="nav-register-btn"
              data-hidden={open}
              aria-hidden={open}
              tabIndex={open ? -1 : 0}
              style={{
                background: activeView === 'register' ? '#0284C7' : 'rgba(239, 68, 68, 0.92)',
              }}
            >
              <UserPlus size={14} />
              <span>Register</span>
            </button>

            <button
              type="button"
              className="sm-toggle"
              data-open={open}
              onClick={() => {
                soundEngine.playUiClick();
                setMenu(!openRef.current);
              }}
              onMouseEnter={() => soundEngine.playUiHover()}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="staggered-menu-panel"
            >
              <span className="sm-toggle-textWrap" aria-hidden="true">
                <span ref={textInnerRef} className="sm-toggle-textInner">
                  {toggleText.map((t, i) => (
                    <span key={i} className="sm-toggle-line">
                      {t}
                    </span>
                  ))}
                </span>
              </span>
              <span ref={iconRef} className="sm-icon" aria-hidden="true">
                <span className="sm-icon-line" />
                <span className="sm-icon-line sm-icon-line-v" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Click-away backdrop */}
      <div
        className="sm-backdrop"
        data-open={open}
        onClick={() => setMenu(false)}
        aria-hidden="true"
      />

      <div ref={prelayersRef} className="sm-prelayers" aria-hidden="true">
        {PRELAYER_COLORS.map((c) => (
          <div key={c} className="sm-prelayer" style={{ background: c }} />
        ))}
      </div>

      <aside
        id="staggered-menu-panel"
        ref={panelRef}
        className="sm-panel"
        aria-hidden={!open}
      >
        <nav aria-label="Primary Navigation" className="sm-panel-inner">
          <ul className="sm-panel-list" role="list">
            {HOME_NAV_ITEMS.map((item, idx) => {
              const isActive =
                item.id === 'faq'
                  ? activeView === 'faq'
                  : activeView === 'home' && activeSection === item.id;
              return (
                <li key={item.id} className="sm-panel-itemWrap">
                  <a
                    href={`#${item.id}`}
                    className="sm-panel-item"
                    data-active={isActive}
                    style={{ '--sm-num': `"${String(idx + 1).padStart(2, '0')}"` } as React.CSSProperties}
                    onClick={(e) => {
                      e.preventDefault();
                      handleHomeNavClick(item.id);
                    }}
                    onMouseEnter={() => soundEngine.playUiHover()}
                  >
                    <span className="sm-panel-itemLabel">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <button type="button" className="sm-panel-cta" onClick={handleRegisterClick}>
            <UserPlus size={18} />
            Register Now
          </button>
        </nav>
      </aside>

      <style>{`
        .nav-wordmark {
          pointer-events: auto;
          /* Same dark pill as the Menu button, so it reads over any section. */
          display: inline-flex;
          align-items: center;
          min-height: 36px;
          padding: 0 0.9rem;
          border-radius: 9999px;
          background: rgba(11, 24, 52, 0.88);
          border: 1px solid rgba(125, 211, 252, 0.3);
          box-shadow: 0 4px 14px rgba(8, 15, 36, 0.35);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          font-size: clamp(1.3rem, 4vw, 1.6rem);
          line-height: 1;
          color: var(--comic-yellow);
          text-shadow: 2px 2px 0 var(--comic-red);
          text-decoration: none;
          white-space: nowrap;
          transition: opacity 0.3s ease, transform 0.3s ease, visibility 0.3s;
        }
        .nav-wordmark[data-show="false"] {
          opacity: 0;
          visibility: hidden;
          transform: translateY(-10px);
          pointer-events: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .nav-wordmark { transition: none; }
          .nav-wordmark[data-show="false"] { transform: none; }
        }
        .nav-register-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.38rem;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-weight: 700;
          font-size: 0.84rem;
          padding: 0.48rem 1rem;
          border-radius: 9999px;
          color: #FFFFFF;
          border: 1px solid rgba(255, 255, 255, 0.22);
          box-shadow: 0 4px 14px rgba(8, 15, 36, 0.35);
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          transition: background 0.2s ease, transform 0.2s ease, opacity 0.2s ease, visibility 0.2s;
        }
        .nav-register-btn[data-hidden="true"] {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }
        @media (max-width: 440px) {
          .nav-register-btn { font-size: 0.76rem; padding: 0.4rem 0.74rem; }
        }

        .sm-toggle {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          /* Pill of its own so it stays readable over any section now there is no bar. */
          background: rgba(11, 24, 52, 0.88);
          border: 1px solid rgba(125, 211, 252, 0.3);
          border-radius: 9999px;
          box-shadow: 0 4px 14px rgba(8, 15, 36, 0.35);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          cursor: pointer;
          color: #F8FAFC;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 1rem;
          font-weight: 600;
          line-height: 1;
          padding: 0.55rem 1rem;
          transition: color 0.3s ease;
        }
        .sm-toggle[data-open="true"] { color: #7DD3FC; }
        .sm-toggle-textWrap { overflow: hidden; height: 1em; display: inline-block; }
        .sm-toggle-textInner { display: flex; flex-direction: column; line-height: 1; }
        .sm-toggle-line { height: 1em; display: block; }
        .sm-icon {
          position: relative;
          width: 14px;
          height: 14px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .sm-icon-line {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 100%;
          height: 2px;
          background: currentColor;
          border-radius: 2px;
          transform: translate(-50%, -50%);
        }
        .sm-icon-line-v { transform: translate(-50%, -50%) rotate(90deg); }

        .sm-backdrop {
          position: fixed;
          inset: 0;
          z-index: 85;
          background: rgba(4, 9, 22, 0.45);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.35s ease;
        }
        .sm-backdrop[data-open="true"] { opacity: 1; pointer-events: auto; }

        .sm-prelayers {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: clamp(280px, 38vw, 440px);
          z-index: 90;
          pointer-events: none;
        }
        .sm-prelayer { position: absolute; inset: 0; }

        .sm-panel {
          position: fixed;
          top: 0;
          right: 0;
          width: clamp(280px, 38vw, 440px);
          height: 100vh;
          height: 100dvh;
          z-index: 95;
          background: #0B1834;
          border-left: 4px solid var(--comic-ink);
          box-shadow: -8px 0 0 rgba(17, 17, 17, 0.35);
          background-image: radial-gradient(rgba(255, 255, 255, 0.06) 1.4px, transparent 1.6px);
          background-size: 12px 12px;
          display: flex;
          flex-direction: column;
          padding: calc(var(--nav-height) + 2rem) 2.2rem 2rem;
          overflow-y: auto;
        }
        .sm-panel-inner { flex: 1; display: flex; flex-direction: column; gap: 2.5rem; }
        .sm-panel-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .sm-panel-itemWrap { overflow: hidden; line-height: 1; }
        .sm-panel-item {
          --sm-num-opacity: 0;
          position: relative;
          display: inline-block;
          padding-right: 2.4rem;
          color: #F8FAFC;
          font-family: var(--font-comic);
          font-weight: 400;
          font-size: clamp(2.6rem, 5vw, 3.5rem);
          letter-spacing: 0.03em;
          text-shadow: 3px 3px 0 var(--comic-ink);
          text-transform: uppercase;
          text-decoration: none;
          transition: color 0.25s ease;
        }
        .sm-panel-item::after {
          content: var(--sm-num, "01");
          position: absolute;
          top: 0.35rem;
          right: 0;
          font-size: 1rem;
          font-weight: 600;
          letter-spacing: 0;
          color: #FFD400;
          opacity: var(--sm-num-opacity);
        }
        .sm-panel-item:hover,
        .sm-panel-item[data-active="true"] { color: #FFD400; }
        .sm-panel-itemLabel {
          display: inline-block;
          will-change: transform;
          transform-origin: 50% 100%;
        }
        .sm-panel-cta {
          margin-top: auto;
          align-self: flex-start;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.8rem 1.4rem;
          border-radius: 0;
          border: 3px solid var(--comic-ink);
          box-shadow: 4px 4px 0 var(--comic-ink);
          background: var(--comic-red);
          color: #FFFFFF;
          font-family: var(--font-comic);
          font-weight: 400;
          font-size: 1.35rem;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .sm-panel-cta:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 var(--comic-ink); }

        @media (max-width: 640px) {
          .sm-prelayers, .sm-panel { width: 100%; }
          .sm-panel { border-left: none; }
        }
      `}</style>
    </>
  );
};
