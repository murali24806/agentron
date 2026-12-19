import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');
    document.body.classList.add('has-custom-cursor');

    let targetX = -120;
    let targetY = -120;
    let cursorX = -120;
    let cursorY = -120;
    let raf = 0;
    let isVisible = false;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        cursorX = targetX;
        cursorY = targetY;
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${(cursorX - 6).toFixed(2)}px, ${(cursorY - 6).toFixed(2)}px, 0)`;
          cursorRef.current.style.opacity = '1';
        }
      }
    };

    const onDown = () => cursorRef.current?.classList.add('is-clicking');
    const onUp = () => cursorRef.current?.classList.remove('is-clicking');
    const onLeave = () => {
      isVisible = false;
      if (cursorRef.current) cursorRef.current.style.opacity = '0';
    };

    const tick = () => {
      if (isVisible) {
        cursorX += (targetX - cursorX) * 0.65;
        cursorY += (targetY - cursorY) * 0.65;

        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${(cursorX - 6).toFixed(2)}px, ${(cursorY - 6).toFixed(2)}px, 0)`;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      className="spidey-cursor"
      style={{ opacity: 0 }}
      aria-hidden="true"
    >
      <div className="spidey-cursor-inner">
        {/* Comic pointer in Spidey red with web lines, tip at (6, 6) */}
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 6 L25 13.5 L16.2 16.2 L13.5 25 Z" fill="#C1121F" stroke="#111111" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M6 6 L16.2 16.2 M10.6 8 L8 10.6 M15.6 10 L10 15.6 M19.8 11.8 L11.8 19.8" stroke="#111111" strokeOpacity="0.55" strokeWidth="0.9" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};
