import React from 'react';
import {
  Home,
  LogOut,
  Megaphone,
  MessageSquarePlus,
  Target,
  UploadCloud,
  UserCog,
  Users,
} from 'lucide-react';
import { AgentronLogo } from '../../components/AgentronLogo';
import type { TeamRecord } from '../../data/adminStore';
import { soundEngine } from '../../utils/soundEngine';
import {
  TEAM_ACCENT_YELLOW,
  TEAM_CARD_BG,
  TEAM_CARD_BORDER,
  TEAM_INNER_BG,
} from './teamStyles';

export type TeamTabId =
  | 'details'
  | 'announcements'
  | 'problem-statements'
  | 'submissions'
  | 'query'
  | 'profile';

export const TEAM_TABS: Array<{
  id: TeamTabId;
  label: string;
  path: string;
  icon: typeof Users;
}> = [
  { id: 'details', label: 'Team Details', path: '/team/details', icon: Users },
  {
    id: 'announcements',
    label: 'Announcements',
    path: '/team/announcements',
    icon: Megaphone,
  },
  {
    id: 'problem-statements',
    label: 'Problem Statements',
    path: '/team/problem-statements',
    icon: Target,
  },
  {
    id: 'submissions',
    label: 'Submission Portal',
    path: '/team/submissions',
    icon: UploadCloud,
  },
  {
    id: 'query',
    label: 'Raise Query',
    path: '/team/query',
    icon: MessageSquarePlus,
  },
  {
    id: 'profile',
    label: 'Profile',
    path: '/team/profile',
    icon: UserCog,
  },
];

interface TeamLayoutProps {
  team: TeamRecord;
  activeTab: TeamTabId;
  onSelectTab: (tab: TeamTabId) => void;
  onLogout: () => void;
  onGoMainDashboard: () => void;
  children: React.ReactNode;
}

export const TeamLayout: React.FC<TeamLayoutProps> = ({
  team,
  activeTab,
  onSelectTab,
  onLogout,
  onGoMainDashboard,
  children,
}) => {
  return (
    <div
      style={{
        minHeight: '100vh',
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <style>{`
        .team-shell-body {
          flex: 1 0 auto;
          display: grid;
          grid-template-columns: 256px minmax(0, 1fr);
          align-items: start;
        }
        .team-left-sidebar {
          position: sticky;
          top: 68px;
          height: calc(100vh - 68px);
          background-color: ${TEAM_INNER_BG};
          border-right: 1px solid ${TEAM_CARD_BORDER};
          padding: 1.25rem 0.9rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1rem;
          overflow-y: auto;
        }
        .team-mobile-topbar {
          display: none;
        }
        .team-sidebar-tab {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.65rem;
          padding: 0.72rem 0.92rem;
          border-radius: 10px;
          border: 1px solid transparent;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 0.88rem;
          font-weight: 700;
          text-decoration: none;
          cursor: pointer;
          transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease;
        }
        .team-sidebar-tab[data-active="false"]:hover {
          background-color: #16294F !important;
          color: #FFFFFF !important;
          border-color: ${TEAM_CARD_BORDER} !important;
        }
        .team-tabs-scroller {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          overflow-x: auto;
          scrollbar-width: none;
          -ms-overflow-style: none;
          padding: 0.55rem 0;
        }
        .team-tabs-scroller::-webkit-scrollbar {
          display: none;
        }
        .team-mobile-tab-item {
          display: inline-flex;
          align-items: center;
          gap: 0.42rem;
          padding: 0.52rem 0.88rem;
          border-radius: 9px;
          border: 1px solid transparent;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 0.82rem;
          font-weight: 700;
          white-space: nowrap;
          flex-shrink: 0;
          cursor: pointer;
        }
        .team-main-dash-btn {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.68rem 0.92rem;
          border-radius: 10px;
          background-color: ${TEAM_CARD_BG};
          border: 1px solid ${TEAM_CARD_BORDER};
          color: #E2E8F0;
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          white-space: nowrap;
          cursor: pointer;
          transition: border-color 0.16s ease, background-color 0.16s ease, color 0.16s ease;
        }
        .team-main-dash-btn:hover {
          background-color: #16294F;
          border-color: #38BDF8;
          color: #FFFFFF;
        }
        .team-logout-btn {
          transition: background-color 0.16s ease;
        }
        .team-logout-btn:hover {
          background-color: #B91C1C !important;
        }
        @media (max-width: 899px) {
          .team-shell-body {
            grid-template-columns: 1fr;
          }
          .team-left-sidebar {
            display: none;
          }
          .team-mobile-topbar {
            display: block;
            position: sticky;
            top: 68px;
            z-index: 45;
            background-color: ${TEAM_INNER_BG};
            border-bottom: 1px solid ${TEAM_CARD_BORDER};
            box-shadow: 0 8px 20px rgba(2, 6, 18, 0.45);
          }
        }
        @media (max-width: 640px) {
          .team-header-email {
            display: none !important;
          }
        }
      `}</style>

      {/* Top Sticky Solid Header: Logo, Team Code, Lead Email, Logout */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 55,
          backgroundColor: TEAM_INNER_BG,
          borderBottom: `1px solid ${TEAM_CARD_BORDER}`,
        }}
      >
        <div
          style={{
            minHeight: '68px',
            padding: '0.65rem clamp(1rem, 2.4vw, 1.75rem)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.85rem',
            flexWrap: 'wrap',
          }}
        >
          <a
            href="/team/details"
            onClick={(e) => {
              e.preventDefault();
              soundEngine.playUiClick();
              onSelectTab('details');
            }}
            aria-label="Team Details Home"
            style={{ flexShrink: 0 }}
          >
            <AgentronLogo size="sm" />
          </a>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              marginLeft: 'auto',
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                padding: '0.36rem 0.72rem',
                borderRadius: '8px',
                backgroundColor: TEAM_CARD_BG,
                border: `1px solid ${TEAM_CARD_BORDER}`,
                color: TEAM_ACCENT_YELLOW,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.06em',
              }}
            >
              {team.teamCode}
            </span>

            <button
              type="button"
              onClick={() => {
                soundEngine.playUiClick();
                onSelectTab('profile');
              }}
              onMouseEnter={() => soundEngine.playUiHover()}
              className="team-header-email"
              title="Open Team Lead Profile"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.38rem',
                padding: '0.36rem 0.78rem',
                borderRadius: '8px',
                backgroundColor: activeTab === 'profile' ? '#16294F' : TEAM_CARD_BG,
                border: `1px solid ${
                  activeTab === 'profile' ? TEAM_ACCENT_YELLOW : TEAM_CARD_BORDER
                }`,
                color: activeTab === 'profile' ? '#FFFFFF' : '#CBD5E1',
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <UserCog size={14} color={TEAM_ACCENT_YELLOW} />
              <span>{team.leadEmail}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playUiClick();
                onLogout();
              }}
              onMouseEnter={() => soundEngine.playUiHover()}
              className="team-logout-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.45rem 0.88rem',
                borderRadius: '8px',
                border: '1px solid #EF4444',
                backgroundColor: '#DC2626',
                color: '#FFFFFF',
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <LogOut size={15} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Only Horizontal Scrolling Strip (No Drawer or Hamburger) */}
      <nav aria-label="Mobile Team Navigation" className="team-mobile-topbar">
        <div style={{ paddingInline: '1rem' }}>
          <div className="team-tabs-scroller">
            {TEAM_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <a
                  key={tab.id}
                  href={tab.path}
                  onClick={(e) => {
                    e.preventDefault();
                    soundEngine.playUiClick();
                    onSelectTab(tab.id);
                  }}
                  className="team-mobile-tab-item"
                  style={{
                    backgroundColor: isActive ? TEAM_ACCENT_YELLOW : 'transparent',
                    color: isActive ? '#09132B' : '#CBD5E1',
                    borderColor: isActive ? TEAM_ACCENT_YELLOW : 'transparent',
                  }}
                >
                  <Icon size={15} strokeWidth={2.2} />
                  <span>{tab.label}</span>
                </a>
              );
            })}

            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                soundEngine.playUiClick();
                onGoMainDashboard();
              }}
              className="team-main-dash-btn"
              style={{
                padding: '0.48rem 0.85rem',
                fontSize: '0.8rem',
                marginLeft: 'auto',
                flexShrink: 0,
              }}
            >
              <Home size={14} />
              <span>Main Dashboard</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Main 2-Column Workspace: Left Solid Sidebar + Right Content Area */}
      <div className="team-shell-body">
        {/* Desktop Left Sidebar Navigation */}
        <aside aria-label="Team Lead Navigation" className="team-left-sidebar">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <div
              style={{
                padding: '0 0.45rem 0.45rem',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#64748B',
                textTransform: 'uppercase',
              }}
            >
              Mission Panel
            </div>

            {TEAM_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <a
                  key={tab.id}
                  href={tab.path}
                  data-active={isActive}
                  onClick={(e) => {
                    e.preventDefault();
                    soundEngine.playUiClick();
                    onSelectTab(tab.id);
                  }}
                  onMouseEnter={() => soundEngine.playUiHover()}
                  className="team-sidebar-tab"
                  style={{
                    backgroundColor: isActive ? TEAM_ACCENT_YELLOW : 'transparent',
                    color: isActive ? '#09132B' : '#CBD5E1',
                    borderColor: isActive ? TEAM_ACCENT_YELLOW : 'transparent',
                  }}
                >
                  <Icon size={17} strokeWidth={2.2} />
                  <span>{tab.label}</span>
                </a>
              );
            })}
          </div>

          <div
            style={{
              paddingTop: '1rem',
              borderTop: `1px solid ${TEAM_CARD_BORDER}`,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem',
            }}
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                soundEngine.playUiClick();
                onGoMainDashboard();
              }}
              onMouseEnter={() => soundEngine.playUiHover()}
              className="team-main-dash-btn"
              style={{ width: '100%' }}
            >
              <Home size={16} />
              <span>Main Dashboard</span>
            </a>
          </div>
        </aside>

        {/* Active Team Page Content */}
        <main
          style={{
            minWidth: 0,
            padding: 'clamp(1.35rem, 2.8vw, 2.15rem)',
          }}
        >
          <div style={{ maxWidth: '1220px', margin: '0 auto' }}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
