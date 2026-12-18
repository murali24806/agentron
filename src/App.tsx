import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomCursor } from './components/CustomCursor';
import { AppView, Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './sections/About';
import { Sponsors } from './sections/Sponsors';
import { OrganizingClubs } from './sections/OrganizingClubs';
import { Contact } from './sections/Contact';
import { CoordinatorsPage } from './pages/CoordinatorsPage';
import { Footer } from './components/Footer';

const SpaceFlightBackground = lazy(() =>
  import('./components/SpaceFlightBackground')
);

gsap.registerPlugin(ScrollTrigger);

const SECTION_ORDER = [
  'home',
  'about',
  'sponsors',
  'organizing-clubs',
  'contact',
];

export const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [pendingSection, setPendingSection] = useState<string | null>(null);

  const handleNavigateHome = useCallback(
    (sectionId = 'home') => {
      if (activeView !== 'home') {
        setActiveView('home');
        setPendingSection(sectionId);
        return;
      }

      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [activeView]
  );

  const handleOpenCoordinators = useCallback(() => {
    setActiveView('coordinators');
    setPendingSection(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (activeView !== 'home') return;

    if (pendingSection) {
      const targetId = pendingSection;
      setPendingSection(null);
      window.requestAnimationFrame(() => {
        if (targetId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
    );

    SECTION_ORDER.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ctx: gsap.Context | null = null;
    if (!prefersReduced) {
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('.section-header').forEach((header) => {
          gsap.fromTo(
            header,
            { opacity: 0, y: 22 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: header,
                start: 'top 84%',
                toggleActions: 'play none none reset',
              },
            }
          );
        });
      });
    }

    return () => {
      observer.disconnect();
      ctx?.revert();
    };
  }, [activeView, pendingSection]);

  const activeIndex = Math.max(0, SECTION_ORDER.indexOf(activeSection)) + 1;

  return (
    <>
      <CustomCursor />
      <Suspense fallback={null}>
        <SpaceFlightBackground />
      </Suspense>

      {/* Right-Edge Desktop Vertical Progress Rail (Home view only) */}
      {activeView === 'home' && (
        <aside
          className="desktop-only-rail"
          aria-label="Section Progress Indicator"
          style={{
            position: 'fixed',
            right: '1rem',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 55,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.55rem',
            padding: '0.7rem 0.45rem',
            background: 'rgba(12, 8, 12, 0.9)',
            border: '1px solid rgba(239, 68, 68, 0.35)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.72)',
            backdropFilter: 'blur(10px)',
          }}
        >
          {SECTION_ORDER.map((id) => {
            const active = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
                title={id.toUpperCase()}
                aria-label={`Jump to ${id}`}
                style={{
                  width: active ? '10px' : '6px',
                  height: active ? '10px' : '6px',
                  borderRadius: '50%',
                  border: 'none',
                  background: active ? '#EF4444' : 'rgba(203, 213, 225, 0.42)',
                  boxShadow: active ? '0 0 12px #EF4444' : 'none',
                  transition: 'all 0.2s ease',
                }}
              />
            );
          })}
          <div
            className="font-mono"
            style={{
              marginTop: '0.35rem',
              fontSize: '0.62rem',
              fontWeight: 700,
              color: '#E2E8F0',
              writingMode: 'vertical-rl',
              letterSpacing: '0.12em',
            }}
          >
            {String(activeIndex).padStart(2, '0')} / {String(SECTION_ORDER.length).padStart(2, '0')}
          </div>
        </aside>
      )}

      <Navbar
        activeView={activeView}
        activeSection={activeSection}
        onNavigateHome={handleNavigateHome}
        onOpenCoordinators={handleOpenCoordinators}
      />

      <main style={{ position: 'relative', zIndex: 1 }}>
        {activeView === 'coordinators' ? (
          <CoordinatorsPage onBackHome={() => handleNavigateHome('home')} />
        ) : (
          <>
            <Hero />
            <div className="section-divider" />
            <About />
            <div className="section-divider" />
            <Sponsors />
            <div className="section-divider" />
            <OrganizingClubs />
            <div className="section-divider" />
            <Contact />
          </>
        )}
      </main>

      <Footer
        onNavigateHome={handleNavigateHome}
        onOpenCoordinators={handleOpenCoordinators}
      />
    </>
  );
};

export default App;
