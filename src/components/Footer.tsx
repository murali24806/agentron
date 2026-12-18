import React from 'react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { WordmarkFooter } from './ui/wordmark-footer';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onOpenRegister: () => void;
}

const FOOTER_THEME_VARS: React.CSSProperties = {
  ['--background' as string]: 'rgba(10, 21, 46, 0.95)',
  ['--foreground' as string]: '#F8FAFC',
  ['--muted-foreground' as string]: '#CBD5E1',
  ['--primary' as string]: '#7DD3FC',
  ['--color-background' as string]: 'rgba(10, 21, 46, 0.95)',
  ['--color-foreground' as string]: '#F8FAFC',
  ['--color-muted-foreground' as string]: '#CBD5E1',
  ['--color-primary' as string]: '#7DD3FC',
  ['--font-display' as string]: "'Orbitron', 'Plus Jakarta Sans', system-ui, sans-serif",
  borderTop: '1px solid rgba(125, 211, 252, 0.24)',
  zIndex: 1,
};

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onOpenRegister,
}) => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href === '#register') {
      e.preventDefault();
      onOpenRegister();
      return;
    }
    if (href.startsWith('#')) {
      e.preventDefault();
      onNavigateHome(href.slice(1) || 'home');
    }
  };

  return (
    <WordmarkFooter
      name={EVENT_CONFIG.eventName}
      legalName={`${EVENT_CONFIG.eventName} • ${EVENT_CONFIG.institutionTitle}`}
      year={2026}
      description={`${EVENT_CONFIG.eventTypeTitle} hosted by ${EVENT_CONFIG.department}. Assemble your squad and ship autonomous agentic AI systems in 24 hours.`}
      status={`Live Sprint • ${EVENT_CONFIG.eventDatesDisplay}`}
      columns={[
        {
          title: 'Navigation',
          links: [
            { label: 'Home', href: '#home' },
            { label: 'Event Details', href: '#about' },
            { label: 'Sponsors', href: '#sponsors' },
            { label: 'Organising Clubs', href: '#organizing-clubs' },
            { label: 'Venue Map', href: '#location' },
          ],
        },
        {
          title: 'Command & Patrons',
          links: [
            { label: 'Register Squad', href: '#register' },
            { label: 'SRI TECH Solutions', href: '#sponsors' },
            { label: 'IEEE Student Branch', href: '#sponsors' },
          ],
        },
        {
          title: 'Direct Helplines',
          links: EVENT_CONFIG.contacts.map((c) => ({
            label: `${c.name.replace(/^Mr\.\s+/i, '')} (${c.phone})`,
            href: c.telHref,
          })),
        },
      ]}
      credit={{ label: 'Register Squad →', href: '#register' }}
      onLinkClick={handleLinkClick}
      style={FOOTER_THEME_VARS}
    />
  );
};
