import React from 'react';
import {
  ArrowLeft,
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
import './team.css';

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
  { id: 'details', label: 'Team details', path: '/team/details', icon: Users },
  { id: 'announcements', label: 'Announcements', path: '/team/announcements', icon: Megaphone },
  { id: 'problem-statements', label: 'Problem statements', path: '/team/problem-statements', icon: Target },
  { id: 'submissions', label: 'Submissions', path: '/team/submissions', icon: UploadCloud },
  { id: 'query', label: 'Raise a query', path: '/team/query', icon: MessageSquarePlus },
  { id: 'profile', label: 'Profile', path: '/team/profile', icon: UserCog },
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
  const navItems = TEAM_TABS.map((tab) => {
    const Icon = tab.icon;
    const isActive = activeTab === tab.id;
    return (
      <a
        key={tab.id}
        href={tab.path}
        aria-current={isActive ? 'page' : undefined}
        onClick={(e) => {
          e.preventDefault();
          soundEngine.playUiClick();
          onSelectTab(tab.id);
        }}
        className="tp-nav-item"
      >
        <Icon size={16} strokeWidth={1.75} />
        <span>{tab.label}</span>
      </a>
    );
  });

  const backToSite = (
    <a
      href="/"
      onClick={(e) => {
        e.preventDefault();
        soundEngine.playUiClick();
        onGoMainDashboard();
      }}
      className="tp-nav-item"
    >
      <ArrowLeft size={16} strokeWidth={1.75} />
      <span>Back to the site</span>
    </a>
  );

  return (
    <div className="tp">
      <header className="tp-header">
        <a
          href="/team/details"
          onClick={(e) => {
            e.preventDefault();
            soundEngine.playUiClick();
            onSelectTab('details');
          }}
          aria-label="Team details"
          style={{ flexShrink: 0 }}
        >
          <AgentronLogo size="sm" />
        </a>

        <div className="tp-header-right">
          <span className="tp-meta tp-hide-sm">{team.leadEmail}</span>
          <button
            type="button"
            onClick={() => {
              soundEngine.playUiClick();
              onLogout();
            }}
            className="tp-btn is-ghost"
          >
            <LogOut size={16} strokeWidth={1.75} />
            <span>Log out</span>
          </button>
        </div>
      </header>

      <nav aria-label="Team pages" className="tp-mobile-nav">
        <div className="tp-nav">
          {navItems}
          {backToSite}
        </div>
      </nav>

      <div className="tp-body">
        <aside aria-label="Team lead navigation" className="tp-sidebar">
          <div>
            <div className="tp-team-chip">
              <strong>{team.teamName}</strong>
              <span>{team.teamCode}</span>
            </div>
            <div className="tp-nav">{navItems}</div>
          </div>
          <div className="tp-nav">{backToSite}</div>
        </aside>

        <main className="tp-main">
          <div className="tp-main-inner">{children}</div>
        </main>
      </div>
    </div>
  );
};
