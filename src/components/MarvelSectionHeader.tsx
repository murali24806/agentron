import React from 'react';

interface ChromeTitleTextProps {
  primary: string;
  accent?: string;
  as?: 'h1' | 'h2';
  skew?: boolean;
  style?: React.CSSProperties;
}

/** Shared Avengers-style display heading with crisp White + Sky-Blue color combination. */
export const ChromeTitleText: React.FC<ChromeTitleTextProps> = ({
  primary,
  accent,
  as = 'h2',
  skew = true,
  style,
}) => {
  const HeadingTag = as;

  return (
    <div>
      <HeadingTag
        className="section-title metallic-text"
        style={{
          display: 'inline-block',
          fontFamily: "'Russo One', 'Orbitron', system-ui, sans-serif",
          fontWeight: 400,
          transform: skew ? 'skewX(-6deg)' : 'skewX(-4deg)',
          letterSpacing: '0.07em',
          textShadow: '0 4px 0 #09152E, 0 8px 24px rgba(56, 189, 248, 0.45)',
          ...style,
        }}
      >
        <span style={{ color: '#FFFFFF' }}>{primary}</span>
        {accent && (
          <>
            {' '}
            <span style={{ color: '#7DD3FC' }}>{accent}</span>
          </>
        )}
      </HeadingTag>
    </div>
  );
};

interface MarvelSectionHeaderProps {
  eyebrow: string;
  titlePrimary: string;
  titleAccent?: string;
  subtitle?: string;
  as?: 'h1' | 'h2';
}

/** Shared Avengers styled section header using White + Sky-Blue title lockup. */
export const MarvelSectionHeader: React.FC<MarvelSectionHeaderProps> = ({
  eyebrow,
  titlePrimary,
  titleAccent,
  subtitle,
  as = 'h2',
}) => {
  return (
    <div className="section-header">
      <div className="section-eyebrow">
        <span className="section-eyebrow-dot" />
        <span>{eyebrow}</span>
      </div>

      <ChromeTitleText primary={titlePrimary} accent={titleAccent} as={as} />

      <div
        aria-hidden="true"
        style={{
          width: 'min(240px, 58%)',
          height: '2px',
          margin: '0.1rem auto 0.95rem',
          background:
            'linear-gradient(90deg, transparent 0%, #38BDF8 25%, #FFFFFF 50%, #FACC15 75%, transparent 100%)',
          boxShadow: '0 0 14px rgba(56, 189, 248, 0.5)',
        }}
      />

      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
};
