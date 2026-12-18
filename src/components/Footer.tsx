import React from 'react';
import { Calendar, PhoneCall } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { AgentronLogo } from './AgentronLogo';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onOpenCoordinators: () => void;
}

const FOOTER_NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Event Details' },
  { id: 'sponsors', label: 'Sponsors' },
  { id: 'organizing-clubs', label: 'Organising Clubs' },
  { id: 'contact', label: 'Contact Us' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigateHome, onOpenCoordinators }) => {
  return (
    <footer
      style={{
        position: 'relative',
        borderTop: '1px solid rgba(239, 68, 68, 0.32)',
        background: 'rgba(8, 6, 10, 0.88)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        color: '#E2E8F0',
        paddingBlock: '3.25rem 2rem',
        zIndex: 1,
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '2rem',
            paddingBottom: '2rem',
            borderBottom: '1px solid rgba(239, 68, 68, 0.22)',
          }}
        >
          <div>
            <AgentronLogo size="sm" />
            <p
              className="font-display"
              style={{ color: '#FFFFFF', fontSize: '0.96rem', fontWeight: 700, marginTop: '0.75rem' }}
            >
              {EVENT_CONFIG.eventName} – {EVENT_CONFIG.eventTypeTitle}
            </p>
            <p style={{ color: '#CBD5E1', fontSize: '0.88rem', marginTop: '0.3rem' }}>
              {EVENT_CONFIG.department}
            </p>
            <p style={{ color: '#CBD5E1', fontSize: '0.88rem', marginTop: '0.2rem' }}>
              {EVENT_CONFIG.institutionTitle}
            </p>
            <div
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                color: '#EF4444',
                fontSize: '0.8rem',
                fontWeight: 700,
                marginTop: '0.6rem',
              }}
            >
              <Calendar size={14} />
              <span>{EVENT_CONFIG.eventDatesDisplay}</span>
            </div>
          </div>

          <div>
            <div
              className="font-mono"
              style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', color: '#EF4444', marginBottom: '0.75rem' }}
            >
              NAVIGATION
            </div>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '0.45rem' }}>
              {FOOTER_NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome(item.id);
                    }}
                    style={{ fontSize: '0.88rem', color: '#E2E8F0', fontWeight: 500 }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenCoordinators}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    fontSize: '0.88rem',
                    color: '#F87171',
                    fontWeight: 600,
                  }}
                >
                  Coordinators
                </button>
              </li>
            </ul>
          </div>

          <div>
            <div
              className="font-mono"
              style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', color: '#EF4444', marginBottom: '0.75rem' }}
            >
              COORDINATOR CONTACTS
            </div>
            <div style={{ display: 'grid', gap: '0.65rem' }}>
              {EVENT_CONFIG.contacts.map((c) => (
                <div key={c.id} style={{ fontSize: '0.86rem', color: '#F8FAFC' }}>
                  <div style={{ fontWeight: 700 }}>
                    {c.name}{' '}
                    <span style={{ color: '#94A3B8', fontWeight: 500 }}>({c.category})</span>
                  </div>
                  <a
                    href={c.telHref}
                    className="font-mono"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      color: '#F8FAFC',
                      fontWeight: 600,
                      fontSize: '0.82rem',
                      marginTop: '0.15rem',
                    }}
                  >
                    <PhoneCall size={13} color="#EF4444" />
                    <span>{c.phone}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            paddingTop: '1.25rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '0.75rem',
            fontSize: '0.78rem',
            color: '#94A3B8',
          }}
        >
          <span>
            {EVENT_CONFIG.eventName} – {EVENT_CONFIG.eventTypeTitle} • {EVENT_CONFIG.institutionTitle}
          </span>
          <span className="font-mono" style={{ color: '#EF4444', fontWeight: 600 }}>
            {EVENT_CONFIG.supportingTagline}
          </span>
        </div>
      </div>
    </footer>
  );
};
