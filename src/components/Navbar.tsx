import React, { useEffect, useState } from 'react';
import { Menu, Users, Volume2, VolumeX, X } from 'lucide-react';
import { AgentronLogo } from './AgentronLogo';
import { soundEngine } from '../utils/soundEngine';

export type AppView = 'home' | 'coordinators';

interface NavbarProps {
  activeView: AppView;
  activeSection: string;
  onNavigateHome: (sectionId?: string) => void;
  onOpenCoordinators: () => void;
}

const HOME_NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Details' },
  { id: 'sponsors', label: 'Sponsors' },
  { id: 'organizing-clubs', label: 'Clubs' },
  { id: 'contact', label: 'Contact Us' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  activeSection,
  onNavigateHome,
  onOpenCoordinators,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [muted, setMuted] = useState(soundEngine.isMuted());

  useEffect(() => {
    const unsub = soundEngine.subscribe(setMuted);
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      unsub();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleHomeNavClick = (id: string) => {
    soundEngine.playUiClick();
    setMobileOpen(false);
    onNavigateHome(id);
  };

  const handleCoordinatorsClick = () => {
    soundEngine.playUiClick();
    setMobileOpen(false);
    onOpenCoordinators();
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 80,
        height: 'var(--nav-height)',
        background: scrolled
          ? 'rgba(6, 5, 10, 0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled
          ? '1px solid rgba(255, 255, 255, 0.1)'
          : '1px solid transparent',
        boxShadow: scrolled ? '0 10px 32px rgba(0, 0, 0, 0.7)' : 'none',
        transition: 'background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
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
          onClick={(e) => {
            e.preventDefault();
            handleHomeNavClick('home');
          }}
          aria-label="AGENTRON Home"
        >
          <AgentronLogo size="sm" />
        </a>

        {/* Clean Open Space Navigation Links */}
        <nav aria-label="Primary Navigation" className="desktop-nav-pill">
          {HOME_NAV_ITEMS.map((item) => {
            const isActive = activeView === 'home' && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleHomeNavClick(item.id);
                }}
                onMouseEnter={() => soundEngine.playUiHover()}
                className="font-display"
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '0.4rem 0.65rem',
                  color: isActive ? '#FFFFFF' : '#CBD5E1',
                  borderBottom: isActive
                    ? '2px solid #EF4444'
                    : '2px solid transparent',
                  textShadow: isActive ? '0 0 14px rgba(239, 68, 68, 0.65)' : 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            type="button"
            onClick={handleCoordinatorsClick}
            onMouseEnter={() => soundEngine.playUiHover()}
            className="font-display desktop-coord-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.72rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '0.52rem 1.05rem',
              borderRadius: '10px',
              color: '#FFFFFF',
              background:
                activeView === 'coordinators'
                  ? '#DC2626'
                  : 'linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)',
              border: '1px solid rgba(255, 255, 255, 0.28)',
              boxShadow: '2px 3px 0 rgba(0, 0, 0, 0.75), 0 0 16px rgba(239, 68, 68, 0.35)',
              transition: 'all 0.2s ease',
            }}
          >
            <Users size={13} />
            <span>Coordinators</span>
          </button>

          <button
            type="button"
            onClick={() => soundEngine.toggleMute()}
            title={muted ? 'Enable Audio Effects' : 'Mute Audio Effects'}
            aria-label={muted ? 'Enable Audio Effects' : 'Mute Audio Effects'}
            style={{
              background: 'rgba(14, 10, 18, 0.88)',
              border: `1px solid ${muted ? 'rgba(255, 255, 255, 0.16)' : '#EF4444'}`,
              borderRadius: '10px',
              color: muted ? '#94A3B8' : '#EF4444',
              width: '36px',
              height: '36px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playUiClick();
              setMobileOpen((v) => !v);
            }}
            className="mobile-menu-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            style={{
              background: 'rgba(20, 10, 14, 0.92)',
              border: '1px solid rgba(239, 68, 68, 0.5)',
              color: '#F8FAFC',
              width: '38px',
              height: '38px',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <style>{`
        .desktop-nav-pill {
          display: none;
        }
        .desktop-coord-btn {
          display: none !important;
        }
        @media (min-width: 1024px) {
          .desktop-nav-pill {
            display: flex !important;
            align-items: center;
            gap: 1.15rem;
          }
          .desktop-coord-btn {
            display: inline-flex !important;
          }
          .mobile-menu-toggle {
            display: none !important;
          }
        }
        @media (max-width: 1023px) {
          .mobile-menu-toggle {
            display: inline-flex !important;
          }
        }
      `}</style>

      {mobileOpen && (
        <div
          style={{
            position: 'absolute',
            top: 'var(--nav-height)',
            left: 0,
            right: 0,
            background: 'rgba(8, 6, 10, 0.98)',
            borderBottom: '1px solid rgba(239, 68, 68, 0.4)',
            boxShadow: '0 18px 40px rgba(0, 0, 0, 0.78)',
            padding: '1.1rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '0.55rem',
            backdropFilter: 'blur(18px)',
          }}
        >
          {HOME_NAV_ITEMS.map((item) => {
            const isActive = activeView === 'home' && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleHomeNavClick(item.id);
                }}
                className="font-display"
                style={{
                  padding: '0.72rem 0.85rem',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  border: isActive
                    ? '1px solid #EF4444'
                    : '1px solid rgba(239, 68, 68, 0.24)',
                  background: isActive ? 'rgba(220, 38, 38, 0.25)' : 'rgba(18, 12, 16, 0.75)',
                  color: '#F8FAFC',
                }}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={handleCoordinatorsClick}
            className="font-display"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.45rem',
              padding: '0.72rem 0.85rem',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              border:
                activeView === 'coordinators'
                  ? '1px solid #F8FAFC'
                  : '1px solid rgba(239, 68, 68, 0.48)',
              background:
                activeView === 'coordinators'
                  ? 'rgba(220, 38, 38, 0.28)'
                  : 'rgba(24, 12, 16, 0.88)',
              color: '#F8FAFC',
            }}
          >
            <Users size={15} />
            <span>Coordinators</span>
          </button>
        </div>
      )}
    </header>
  );
};
