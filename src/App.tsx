import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomCursor } from './components/CustomCursor';
import { AppView, Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './sections/About';
import { Sponsors } from './sections/Sponsors';
import { OrganizingClubs } from './sections/OrganizingClubs';
import { LocationMap } from './sections/LocationMap';
import { TimelinePage } from './pages/TimelinePage';
import { LabsPage } from './pages/LabsPage';
import { RulesPage } from './pages/RulesPage';
import { FaqsPage } from './pages/FaqsPage';
import { OurTeamPage } from './pages/OurTeamPage';
import { RegisterPage } from './pages/RegisterPage';
import { Footer } from './components/Footer';
import {
  getAuthenticatedTeam,
  logoutTeamLead,
  useCommandCenter,
} from './data/adminStore';
import { TeamLoginPage } from './pages/team/TeamLoginPage';
import { TeamLayout, type TeamTabId } from './pages/team/TeamLayout';
import { TeamDetailsPage } from './pages/team/TeamDetailsPage';
import { TeamProfilePage } from './pages/team/TeamProfilePage';
import { TeamAnnouncementsPage } from './pages/team/TeamAnnouncementsPage';
import { TeamTracksPage } from './pages/team/TeamTracksPage';
import { TeamSubmissionsPage } from './pages/team/TeamSubmissionsPage';
import { TeamQueryPage } from './pages/team/TeamQueryPage';

const SpaceFlightBackground = lazy(() =>
  import('./components/SpaceFlightBackground')
);

gsap.registerPlugin(ScrollTrigger);

const SECTION_ORDER = [
  'home',
  'about',
  'sponsors',
  'organizing-clubs',
  'location',
];

const TEAM_TAB_PATHS: Record<TeamTabId, string> = {
  details: '/team/details',
  announcements: '/team/announcements',
  tracks: '/team/tracks',
  submissions: '/team/submissions',
  query: '/team/query',
  profile: '/team/profile',
};

interface ParsedRoute {
  view: AppView;
  teamTab: TeamTabId;
}

function parseRouteFromPathname(pathname: string): ParsedRoute {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase() || '/';

  if (normalized === '/login') {
    return { view: 'login', teamTab: 'details' };
  }
  if (normalized === '/team' || normalized === '/team/details') {
    return { view: 'team', teamTab: 'details' };
  }
  if (normalized === '/team/announcements') {
    return { view: 'team', teamTab: 'announcements' };
  }
  // Old bookmarks from when the event had problem statements land on the tracks page.
  if (normalized === '/team/tracks' || normalized === '/team/problem-statements') {
    return { view: 'team', teamTab: 'tracks' };
  }
  if (normalized === '/team/submissions') {
    return { view: 'team', teamTab: 'submissions' };
  }
  if (normalized === '/team/query') {
    return { view: 'team', teamTab: 'query' };
  }
  if (normalized === '/team/profile') {
    return { view: 'team', teamTab: 'profile' };
  }
  if (normalized === '/timeline') {
    return { view: 'timeline', teamTab: 'details' };
  }
  if (normalized === '/labs') {
    return { view: 'labs', teamTab: 'details' };
  }
  if (normalized === '/rules') {
    return { view: 'rules', teamTab: 'details' };
  }
  if (normalized === '/faqs') {
    return { view: 'faqs', teamTab: 'details' };
  }
  if (normalized === '/our-team' || normalized === '/teammates') {
    return { view: 'our-team', teamTab: 'details' };
  }
  if (normalized === '/register') {
    return { view: 'register', teamTab: 'details' };
  }

  return { view: 'home', teamTab: 'details' };
}

function syncBrowserPath(path: string, replace = false) {
  if (typeof window === 'undefined') return;
  if (window.location.pathname === path) return;
  if (replace) {
    window.history.replaceState(null, '', path);
  } else {
    window.history.pushState(null, '', path);
  }
}

export const App: React.FC = () => {
  const initialRoute =
    typeof window !== 'undefined'
      ? parseRouteFromPathname(window.location.pathname)
      : { view: 'home' as AppView, teamTab: 'details' as TeamTabId };

  const [activeView, setActiveView] = useState<AppView>(initialRoute.view);
  const [teamTab, setTeamTab] = useState<TeamTabId>(initialRoute.teamTab);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [pendingSection, setPendingSection] = useState<string | null>(null);

  // Firebase loads only once someone opens the team login or dashboard.
  const commandState = useCommandCenter(activeView === 'login' || activeView === 'team');
  const authenticatedTeam = getAuthenticatedTeam(commandState);
  const sessionSettling = commandState.status === 'idle' || commandState.status === 'loading';

  // Guard /team and /login routes seamlessly whenever session or path changes
  useEffect(() => {
    if (sessionSettling) return;
    if (activeView === 'team' && !authenticatedTeam) {
      setActiveView('login');
      syncBrowserPath('/login', true);
      return;
    }

    if (activeView === 'login' && authenticatedTeam) {
      setActiveView('team');
      setTeamTab('details');
      syncBrowserPath('/team/details', true);
      return;
    }

    if (
      activeView === 'team' &&
      authenticatedTeam &&
      window.location.pathname.replace(/\/+$/, '').toLowerCase() === '/team'
    ) {
      syncBrowserPath('/team/details', true);
    }
  }, [activeView, authenticatedTeam, sessionSettling]);

  // Listen to browser Back / Forward buttons
  useEffect(() => {
    const onPopState = () => {
      const next = parseRouteFromPathname(window.location.pathname);
      setActiveView(next.view);
      setTeamTab(next.teamTab);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigateHome = useCallback(
    (sectionId = 'home') => {
      syncBrowserPath('/');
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

  const handleOpenRegister = useCallback(() => {
    syncBrowserPath('/register');
    setActiveView('register');
    setPendingSection(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenLogin = useCallback(() => {
    setPendingSection(null);
    if (authenticatedTeam) {
      syncBrowserPath('/team/details');
      setTeamTab('details');
      setActiveView('team');
    } else {
      syncBrowserPath('/login');
      setActiveView('login');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [authenticatedTeam]);

  const handleSelectTeamTab = useCallback((nextTab: TeamTabId) => {
    setTeamTab(nextTab);
    setActiveView('team');
    syncBrowserPath(TEAM_TAB_PATHS[nextTab]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleTeamLogout = useCallback(() => {
    void logoutTeamLead();
    setActiveView('login');
    syncBrowserPath('/login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenFaqs = useCallback(() => {
    syncBrowserPath('/faqs');
    setActiveView('faqs');
    setPendingSection(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenTimeline = useCallback(() => {
    syncBrowserPath('/timeline');
    setActiveView('timeline');
    setPendingSection(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenLabs = useCallback(() => {
    syncBrowserPath('/labs');
    setActiveView('labs');
    setPendingSection(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenRules = useCallback(() => {
    syncBrowserPath('/rules');
    setActiveView('rules');
    setPendingSection(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenOurTeam = useCallback(() => {
    syncBrowserPath('/our-team');
    setActiveView('our-team');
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

  const isTeamOrLoginView = activeView === 'login' || activeView === 'team';

  return (
    <>
      <CustomCursor />
      <Suspense fallback={null}>
        <SpaceFlightBackground
          hideFlyers={isTeamOrLoginView}
          darkOverlay={isTeamOrLoginView}
        />
      </Suspense>

      {activeView === 'team' && !authenticatedTeam && sessionSettling ? (
        <div className="tp-loading" role="status">Loading your team…</div>
      ) : activeView === 'login' || (activeView === 'team' && !authenticatedTeam) ? (
        <TeamLoginPage
          onSuccess={() => {
            setTeamTab('details');
            setActiveView('team');
            syncBrowserPath('/team/details');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onBackHome={() => handleNavigateHome('home')}
        />
      ) : activeView === 'team' && authenticatedTeam ? (
        <TeamLayout
          team={authenticatedTeam}
          activeTab={teamTab}
          onSelectTab={handleSelectTeamTab}
          onLogout={handleTeamLogout}
          onGoMainDashboard={() => handleNavigateHome('home')}
        >
          {teamTab === 'details' ? (
            <TeamDetailsPage
              team={authenticatedTeam}
              onOpenProfile={() => handleSelectTeamTab('profile')}
              onOpenSubmissions={() => handleSelectTeamTab('submissions')}
              onOpenTracks={() => handleSelectTeamTab('tracks')}
            />
          ) : teamTab === 'profile' ? (
            <TeamProfilePage team={authenticatedTeam} />
          ) : teamTab === 'announcements' ? (
            <TeamAnnouncementsPage announcements={commandState.announcements} />
          ) : teamTab === 'tracks' ? (
            <TeamTracksPage team={authenticatedTeam} locks={commandState.locks} />
          ) : teamTab === 'submissions' ? (
            <TeamSubmissionsPage
              team={authenticatedTeam}
              locks={commandState.locks}
              forms={commandState.forms}
              deadlines={commandState.deadlines}
            />
          ) : (
            <TeamQueryPage
              team={authenticatedTeam}
              queries={commandState.queries}
            />
          )}
        </TeamLayout>
      ) : (
        <>
          <Navbar
            activeView={activeView}
            activeSection={activeSection}
            onNavigateHome={handleNavigateHome}
            onOpenRegister={handleOpenRegister}
            onOpenLogin={handleOpenLogin}
            onOpenFaqs={handleOpenFaqs}
            onOpenTimeline={handleOpenTimeline}
            onOpenLabs={handleOpenLabs}
            onOpenRules={handleOpenRules}
            onOpenOurTeam={handleOpenOurTeam}
          />

          <main style={{ position: 'relative', zIndex: 1 }}>
            {activeView === 'register' ? (
              <RegisterPage onBackHome={() => handleNavigateHome('home')} />
            ) : activeView === 'timeline' ? (
              <TimelinePage onBackHome={() => handleNavigateHome('home')} />
            ) : activeView === 'labs' ? (
              <LabsPage />
            ) : activeView === 'rules' ? (
              <RulesPage />
            ) : activeView === 'our-team' ? (
              <OurTeamPage onBackHome={() => handleNavigateHome('home')} />
            ) : activeView === 'faqs' ? (
              <FaqsPage
                onBackHome={() => handleNavigateHome('home')}
                onOpenRegister={handleOpenRegister}
              />
            ) : (
              <>
                <Hero onOpenRegister={handleOpenRegister} />
                <div className="section-divider" />
                <About />
                <div className="section-divider" />
                <Sponsors />
                <div className="section-divider" />
                <OrganizingClubs />
                <div className="section-divider" />
                <LocationMap />
              </>
            )}
          </main>

          <Footer
            onNavigateHome={handleNavigateHome}
            onOpenRegister={handleOpenRegister}
          />
        </>
      )}
    </>
  );
};

export default App;
