import React, { useEffect, useState } from 'react';
import { Menu, UserPlus, Volume2, VolumeX, X } from 'lucide-react';
import { AgentronLogo } from './AgentronLogo';
import { soundEngine } from '../utils/soundEngine';

export type AppView = 'home' | 'register';

interface NavbarProps {
  activeView: AppView;
  activeSection: string;
  onNavigateHome: (sectionId?: string) => void;
  onOpenRegister: () => void;
}

const HOME_NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Details' },
  { id: 'sponsors', label: 'Sponsors' },
  { id: 'organizing-clubs', label: 'Clubs' },
  { id: 'location', label: 'Location' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  activeSection,
  onNavigateHome,
  onOpenRegister,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [muted, setMuted] = useState(soundEngine.isMuted());

  useEffect(() => {
    const unsub = soundEngine.subscribe(setMuted);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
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

  const handleRegisterClick = () => {
    soundEngine.playUiClick();
    setMobileOpen(false);
    onOpenRegister();
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 80,
        height: 'var(--nav-height)',
        background: scrolled ? 'rgba(11, 24, 52, 0.86)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled
          ? '1px solid rgba(125, 211, 252, 0.16)'
          : '1px solid transparent',
        boxShadow: scrolled ? '0 8px 26px rgba(6, 12, 28, 0.42)' : 'none',
        transition: 'background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
      }}
    >
      <div
        className="container"
        style={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        {/* Left Corner: Brand Mark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleHomeNavClick('home');
          }}
          aria-label="AGENTRON Home"
          style={{ flexShrink: 0 }}
        >
          <AgentronLogo size="sm" />
        </a>

        {/* Right Corner: Navigation Links + Coordinators + Sound */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginLeft: 'auto',
          }}
        >
          <nav aria-label="Primary Navigation" className="desktop-nav-corner">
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
                  className="nav-corner-link"
                  data-active={isActive}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <span className="desktop-nav-sep" aria-hidden="true" />

          <button
            type="button"
            onClick={handleRegisterClick}
            onMouseEnter={() => soundEngine.playUiHover()}
            className="desktop-coord-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: '0.84rem',
              fontWeight: 700,
              padding: '0.48rem 1rem',
              borderRadius: '9999px',
              color: '#FFFFFF',
              background: activeView === 'register' ? '#0284C7' : 'rgba(239, 68, 68, 0.9)',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              boxShadow: '0 4px 14px rgba(8, 15, 36, 0.35)',
              cursor: 'pointer',
              transition: 'background 0.2s ease, transform 0.2s ease',
            }}
          >
            <UserPlus size={14} />
            <span>Register</span>
          </button>

          <button
            type="button"
            onClick={() => soundEngine.toggleMute()}
            title={muted ? 'Enable Audio Effects' : 'Mute Audio Effects'}
            aria-label={muted ? 'Enable Audio Effects' : 'Mute Audio Effects'}
            style={{
              background: 'rgba(15, 33, 68, 0.78)',
              border: '1px solid rgba(125, 211, 252, 0.28)',
              borderRadius: '9999px',
              color: muted ? '#94A3B8' : '#7DD3FC',
              width: '36px',
              height: '36px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'border-color 0.2s ease, color 0.2s ease',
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
              background: 'rgba(15, 33, 68, 0.85)',
              border: '1px solid rgba(125, 211, 252, 0.32)',
              borderRadius: '10px',
              color: '#F8FAFC',
              width: '38px',
              height: '38px',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <style>{`
        .desktop-nav-corner,
        .desktop-nav-sep {
          display: none;
        }
        .desktop-coord-btn {
          display: none !important;
        }
        .nav-corner-link {
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 0.88rem;
          font-weight: 600;
          color: #E2E8F0;
          padding: 0.42rem 0.85rem;
          border-radius: 9999px;
          transition: background 0.18s ease, color 0.18s ease;
        }
        .nav-corner-link:hover {
          background: rgba(255, 255, 255, 0.12);
          color: #FFFFFF;
        }
        .nav-corner-link[data-active="true"] {
          background: rgba(56, 189, 248, 0.22);
          color: #7DD3FC;
          font-weight: 700;
          box-shadow: 0 2px 12px rgba(2, 132, 199, 0.24);
        }
        @media (min-width: 960px) {
          .desktop-nav-corner {
            display: flex !important;
            align-items: center;
            gap: 0.2rem;
          }
          .desktop-nav-sep {
            display: inline-block !important;
            width: 1px;
            height: 20px;
            background: rgba(255, 255, 255, 0.2);
            margin-inline: 0.35rem;
          }
          .desktop-coord-btn {
            display: inline-flex !important;
          }
          .mobile-menu-toggle {
            display: none !important;
          }
        }
        @media (max-width: 959px) {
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
            background: 'rgba(11, 24, 52, 0.96)',
            borderBottom: '1px solid rgba(125, 211, 252, 0.22)',
            boxShadow: '0 18px 36px rgba(6, 12, 28, 0.55)',
            padding: '1rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '0.5rem',
            backdropFilter: 'blur(16px)',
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
                style={{
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  padding: '0.72rem 0.9rem',
                  borderRadius: '12px',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 700 : 600,
                  border: isActive
                    ? '1px solid rgba(56, 189, 248, 0.65)'
                    : '1px solid rgba(255, 255, 255, 0.12)',
                  background: isActive ? 'rgba(56, 189, 248, 0.18)' : 'rgba(255, 255, 255, 0.05)',
                  color: isActive ? '#7DD3FC' : '#F8FAFC',
                }}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={handleRegisterClick}
            style={{
              gridColumn: '1 / -1',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.45rem',
              padding: '0.74rem 0.9rem',
              borderRadius: '12px',
              fontSize: '0.88rem',
              fontWeight: 700,
              border: 'none',
              background: activeView === 'register' ? '#0284C7' : '#EF4444',
              color: '#FFFFFF',
              cursor: 'pointer',
            }}
          >
            <UserPlus size={15} />
            <span>Register</span>
          </button>
        </div>
      )}
    </header>
  );
};
