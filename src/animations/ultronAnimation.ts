import gsap from 'gsap';

export interface UltronAnimRefs {
  laser: HTMLElement | null;
  chassis: HTMLElement | null;
  head: HTMLElement | null;
  eyes: HTMLElement | null;
  pulse: HTMLElement | null;
  glitchLayer: HTMLElement | null;
}

/**
 * 8-stage Ultron inspired robotic targeting laser, chassis assembly & optic activation timeline.
 */
export function playUltronEntrance(refs: UltronAnimRefs): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.fromTo(
    refs.laser,
    { opacity: 0, y: -90 },
    { opacity: 1, y: 90, duration: 0.55, ease: 'none' }
  )
    .to(refs.laser, { opacity: 0.25, y: 0, duration: 0.2 })
    .fromTo(
      refs.chassis,
      { opacity: 0, scale: 0.85, y: 36 },
      { opacity: 1, scale: 1, y: 0, duration: 0.5 },
      '-=0.2'
    )
    .fromTo(
      refs.head,
      { opacity: 0, y: -32, rotationY: -35 },
      { opacity: 1, y: 0, rotationY: 0, duration: 0.45, ease: 'back.out(1.6)' },
      '-=0.25'
    )
    .fromTo(
      refs.eyes,
      { opacity: 0, scaleX: 0.1 },
      { opacity: 1, scaleX: 1, duration: 0.25, ease: 'power4.out' }
    )
    .fromTo(
      refs.glitchLayer,
      { opacity: 0.7, x: -4 },
      { opacity: 0, x: 0, duration: 0.22, ease: 'steps(3)' },
      '<'
    )
    .fromTo(
      refs.pulse,
      { opacity: 0.95, scale: 0.25 },
      { opacity: 0, scale: 2.2, duration: 0.65, ease: 'expo.out' }
    );

  return tl;
}
