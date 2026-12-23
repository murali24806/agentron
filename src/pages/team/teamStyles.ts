import React from 'react';

export const TEAM_CARD_BG = '#0F1D3A';
export const TEAM_INNER_BG = '#09132B';
export const TEAM_CARD_BORDER = '#243B66';
export const TEAM_CARD_HOVER_BORDER = '#3B5EA6';
export const TEAM_ACCENT_YELLOW = '#FACC15';
export const TEAM_ACCENT_BLUE = '#38BDF8';
export const TEAM_ACCENT_GREEN = '#22C55E';
export const TEAM_ACCENT_RED = '#EF4444';
export const TEAM_ACCENT_PURPLE = '#A855F7';

export const solidCardStyle = {
  backgroundColor: TEAM_CARD_BG,
  border: `1px solid ${TEAM_CARD_BORDER}`,
  borderRadius: '14px',
  overflow: 'hidden',
  boxShadow: '0 10px 26px rgba(2, 6, 18, 0.45)',
} as const;

export const solidInnerBoxStyle = {
  backgroundColor: TEAM_INNER_BG,
  border: `1px solid ${TEAM_CARD_BORDER}`,
  borderRadius: '10px',
} as const;

export const solidInputStyle = {
  width: '100%',
  backgroundColor: TEAM_INNER_BG,
  border: `1px solid ${TEAM_CARD_BORDER}`,
  borderRadius: '10px',
  padding: '0.72rem 0.9rem',
  color: '#F8FAFC',
  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
  fontSize: '0.92rem',
  lineHeight: 1.4,
  outline: 'none',
  textShadow: 'none',
} as const;

export const pageHeadingStyle: React.CSSProperties = {
  margin: 0,
  fontFamily: "'Orbitron', 'Plus Jakarta Sans', system-ui, sans-serif",
  fontSize: 'clamp(1.35rem, 2.8vw, 1.85rem)',
  fontWeight: 800,
  letterSpacing: '0.04em',
  color: '#FFFFFF',
  textShadow: 'none',
};

export const pageSubtitleStyle: React.CSSProperties = {
  margin: '0.35rem 0 0',
  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
  fontSize: '0.94rem',
  fontWeight: 500,
  color: '#CBD5E1',
  textShadow: 'none',
  lineHeight: 1.5,
};
