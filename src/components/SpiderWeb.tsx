import React from 'react';

type Corner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

/** Quarter web anchored at (0,0) in a 100×100 box: 6 spokes, 5 sagging rings. */
const QUARTER_WEB = (() => {
  const spokes = 6;
  const angles = Array.from({ length: spokes }, (_, i) => (i * (Math.PI / 2)) / (spokes - 1));
  const parts: string[] = angles.map((a) => `M0 0 L${(100 * Math.cos(a)).toFixed(1)} ${(100 * Math.sin(a)).toFixed(1)}`);
  [22, 40, 58, 76, 94].forEach((r) => {
    let d = '';
    angles.forEach((a, i) => {
      const x = r * Math.cos(a);
      const y = r * Math.sin(a);
      if (i === 0) {
        d += `M${x.toFixed(1)} ${y.toFixed(1)}`;
        return;
      }
      // Each strand sags toward the corner between two spokes.
      const mid = (a + angles[i - 1]) / 2;
      const cr = r * 0.8;
      d += ` Q${(cr * Math.cos(mid)).toFixed(1)} ${(cr * Math.sin(mid)).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    });
    parts.push(d);
  });
  return parts.join(' ');
})();

const FLIP: Record<Corner, string> = {
  'top-left': 'none',
  'top-right': 'scaleX(-1)',
  'bottom-left': 'scaleY(-1)',
  'bottom-right': 'scale(-1, -1)',
};

interface CornerWebProps {
  corner?: Corner;
  size?: number | string;
  color?: string;
  strokeWidth?: number;
  className?: string;
  style?: React.CSSProperties;
}

/** A decorative spider web stretched across one corner of a panel. */
export const CornerWeb: React.FC<CornerWebProps> = ({
  corner = 'top-left',
  size = 96,
  color = 'var(--comic-ink)',
  strokeWidth = 1.6,
  className,
  style,
}) => {
  const [v, h] = corner.split('-') as ['top' | 'bottom', 'left' | 'right'];
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        [v]: 0,
        [h]: 0,
        width: size,
        height: size,
        transform: FLIP[corner],
        pointerEvents: 'none',
        overflow: 'visible',
        ...style,
      }}
    >
      <path d={QUARTER_WEB} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
};

/** Full round web (centre at 50,50) for backdrops such as the sponsors burst and the map radar. */
export const ROUND_WEB = (() => {
  const spokes = 12;
  const angles = Array.from({ length: spokes }, (_, i) => (i * 2 * Math.PI) / spokes);
  const parts: string[] = angles.map((a) => `M50 50 L${(50 + 50 * Math.cos(a)).toFixed(1)} ${(50 + 50 * Math.sin(a)).toFixed(1)}`);
  [10, 19, 28, 37, 46].forEach((r) => {
    let d = '';
    [...angles, angles[0]].forEach((a, i, arr) => {
      const x = 50 + r * Math.cos(a);
      const y = 50 + r * Math.sin(a);
      if (i === 0) {
        d += `M${x.toFixed(1)} ${y.toFixed(1)}`;
        return;
      }
      const prev = arr[i - 1];
      const mid = prev + (((a - prev + 2 * Math.PI) % (2 * Math.PI)) / 2);
      const cr = r * 0.86;
      d += ` Q${(50 + cr * Math.cos(mid)).toFixed(1)} ${(50 + cr * Math.sin(mid)).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    });
    parts.push(d);
  });
  return parts.join(' ');
})();
