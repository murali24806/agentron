import React from 'react';

interface AgentronLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

const GENTRON_OUTER_PATH = [
  // G
  'M 224 44 H 290 V 64 H 234 V 128 H 270 V 108 H 250 V 90 H 292 V 134 L 278 148 H 224 L 210 134 V 58 Z',
  // E
  'M 306 44 H 382 V 64 H 330 V 85 H 372 V 105 H 330 V 128 H 382 V 148 H 306 Z',
  // N
  'M 396 44 H 422 L 456 108 V 44 H 480 V 148 H 454 L 420 84 V 148 H 396 Z',
  // T
  'M 494 44 H 574 V 64 H 546 V 148 H 522 V 64 H 494 Z',
  // R
  'M 588 44 H 654 L 668 58 V 92 L 654 104 H 640 L 670 148 H 644 L 616 104 H 612 V 148 H 588 Z M 612 64 V 84 H 644 V 64 Z',
  // N
  'M 794 44 H 820 L 854 108 V 44 H 878 V 148 H 852 L 818 84 V 148 H 794 Z',
].join(' ');

const AVENGERS_A_PATH =
  'M 148 14 H 178 L 166 112 H 176 L 204 126 L 173 142 H 163 L 161 158 H 135 L 138 134 H 95 L 62 186 H 30 L 148 14 Z M 148 52 L 108 114 H 141 L 148 52 Z';

const AVENGERS_RING_OUTER =
  'M 164 46 A 74 74 0 1 0 176 154 L 160 142 A 56 56 0 1 1 152 62 Z';

const SHIELD_CX = 736;
const SHIELD_CY = 96;

const SHIELD_STAR_POINTS = (() => {
  const outerR = 20;
  const innerR = 8.2;
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push(
      `${(SHIELD_CX + Math.cos(angle) * r).toFixed(2)},${(SHIELD_CY + Math.sin(angle) * r).toFixed(2)}`
    );
  }
  return pts.join(' ');
})();

export const AgentronLogo: React.FC<AgentronLogoProps> = ({
  size = 'md',
  showWordmark = true,
}) => {
  if (!showWordmark) {
    const iconDim = size === 'sm' ? 32 : size === 'lg' ? 56 : 40;
    return (
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 220 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d={AVENGERS_RING_OUTER}
          fill="#E6F2FF"
          stroke="#38BDF8"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d={AVENGERS_A_PATH}
          fill="#FFFFFF"
          stroke="#38BDF8"
          strokeWidth="5"
          strokeLinejoin="round"
          fillRule="evenodd"
        />
      </svg>
    );
  }

  const widthCss =
    size === 'sm'
      ? 'clamp(124px, 31vw, 198px)'
      : size === 'lg'
        ? 'clamp(220px, 38vw, 310px)'
        : 'clamp(175px, 32vw, 240px)';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        width: widthCss,
        lineHeight: 0,
      }}
    >
      <svg
        viewBox="0 0 924 206"
        role="img"
        aria-label="AGENTRON 2K26"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          overflow: 'visible',
        }}
      >
        <defs>
          <linearGradient id="navLogoChromeFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="22%" stopColor="#E6F2FF" />
            <stop offset="47%" stopColor="#8BB4E6" />
            <stop offset="53%" stopColor="#3B6AA3" />
            <stop offset="72%" stopColor="#C8DDF5" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>

          <linearGradient id="navLogoDiagSheen" x1="0%" y1="0%" x2="100%" y2="40%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.34)" />
            <stop offset="35%" stopColor="rgba(255, 255, 255, 0.04)" />
            <stop offset="55%" stopColor="rgba(255, 255, 255, 0.22)" />
            <stop offset="100%" stopColor="rgba(15, 23, 42, 0.16)" />
          </linearGradient>

          <linearGradient id="navLogoChromeStroke" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#BAE6FD" />
            <stop offset="65%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#F8FAFC" />
          </linearGradient>

          <linearGradient id="navLogoShieldRed" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF6B6B" />
            <stop offset="25%" stopColor="#EF4444" />
            <stop offset="55%" stopColor="#B91C1C" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>

          <linearGradient id="navLogoSilverText" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#E2E8F0" />
            <stop offset="55%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>

          <radialGradient id="navLogoShieldBlue" cx="40%" cy="35%" r="68%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="52%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#091330" />
          </radialGradient>

          <linearGradient id="navLogoShieldSheen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.42)" />
            <stop offset="45%" stopColor="rgba(255, 255, 255, 0.05)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0.32)" />
          </linearGradient>
        </defs>

        {/* Deep 3D Extrusion Shadow Layer */}
        <g opacity="0.96">
          <path
            d={AVENGERS_RING_OUTER}
            transform="translate(6, 7)"
            fill="#020817"
            stroke="#020817"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <path
            d={AVENGERS_A_PATH}
            transform="translate(6, 7)"
            fill="#020817"
            stroke="#020817"
            strokeWidth="8"
            strokeLinejoin="round"
            fillRule="evenodd"
          />
          <g transform="translate(28, 7) skewX(-11)">
            <path
              d={GENTRON_OUTER_PATH}
              fill="#020817"
              stroke="#020817"
              strokeWidth="8"
              strokeLinejoin="round"
              fillRule="evenodd"
            />
          </g>
          <circle
            cx={SHIELD_CX + 6}
            cy={SHIELD_CY + 7}
            r="54"
            fill="#020817"
            stroke="#020817"
            strokeWidth="4"
          />
        </g>

        {/* Brushed Chrome-Silver & Ice-Blue AGENTRON Wordmark */}
        <g>
          <path
            d={AVENGERS_RING_OUTER}
            fill="url(#navLogoChromeFill)"
            stroke="url(#navLogoChromeStroke)"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />

          <g transform="translate(22, 0) skewX(-11)">
            <path
              d={GENTRON_OUTER_PATH}
              fill="url(#navLogoChromeFill)"
              stroke="url(#navLogoChromeStroke)"
              strokeWidth="3.1"
              strokeLinejoin="round"
              fillRule="evenodd"
            />
            <path
              d={GENTRON_OUTER_PATH}
              fill="url(#navLogoDiagSheen)"
              fillRule="evenodd"
              pointerEvents="none"
            />
          </g>

          <path
            d={AVENGERS_A_PATH}
            fill="url(#navLogoChromeFill)"
            stroke="url(#navLogoChromeStroke)"
            strokeWidth="3.5"
            strokeLinejoin="round"
            fillRule="evenodd"
          />
          <path
            d={AVENGERS_A_PATH}
            fill="url(#navLogoDiagSheen)"
            fillRule="evenodd"
            pointerEvents="none"
          />
        </g>

        {/* Captain America Vibranium Shield as 'O' */}
        <g>
          <circle
            cx={SHIELD_CX}
            cy={SHIELD_CY}
            r="53"
            fill="url(#navLogoShieldRed)"
            stroke="url(#navLogoChromeStroke)"
            strokeWidth="3.1"
          />
          <circle
            cx={SHIELD_CX}
            cy={SHIELD_CY}
            r="41"
            fill="url(#navLogoSilverText)"
            stroke="rgba(15, 23, 42, 0.55)"
            strokeWidth="1"
          />
          <circle
            cx={SHIELD_CX}
            cy={SHIELD_CY}
            r="30.5"
            fill="url(#navLogoShieldRed)"
            stroke="rgba(15, 23, 42, 0.55)"
            strokeWidth="1"
          />
          <circle
            cx={SHIELD_CX}
            cy={SHIELD_CY}
            r="21.5"
            fill="url(#navLogoShieldBlue)"
            stroke="rgba(255, 255, 255, 0.75)"
            strokeWidth="1.1"
          />
          <polygon
            points={SHIELD_STAR_POINTS}
            fill="url(#navLogoSilverText)"
            stroke="#FFFFFF"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <circle
            cx={SHIELD_CX}
            cy={SHIELD_CY}
            r="52.5"
            fill="url(#navLogoShieldSheen)"
            pointerEvents="none"
          />
        </g>

        {/* Bigger '2K26' aligned from left edge of 'E' (306) to right edge of 'R' (670) */}
        <g transform="translate(22, 0) skewX(-11)">
          <text
            x="307.5"
            y="191.5"
            textAnchor="start"
            textLength="364"
            lengthAdjust="spacing"
            fontFamily="'Orbitron', system-ui, sans-serif"
            fontWeight="800"
            fontSize="31"
            fill="#071124"
            stroke="#071124"
            strokeWidth="3.5"
            strokeLinejoin="round"
          >
            2K26
          </text>
          <text
            x="306"
            y="189"
            textAnchor="start"
            textLength="364"
            lengthAdjust="spacing"
            fontFamily="'Orbitron', system-ui, sans-serif"
            fontWeight="800"
            fontSize="31"
            fill="url(#navLogoSilverText)"
            stroke="rgba(186, 230, 253, 0.55)"
            strokeWidth="0.7"
          >
            2K26
          </text>
        </g>
      </svg>
    </span>
  );
};
