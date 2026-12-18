import gsap from 'gsap';

export interface IronManAnimRefs {
  particles: HTMLElement | null;
  reactor: HTMLElement | null;
  torso: HTMLElement | null;
  shoulders: HTMLElement | null;
  helmet: HTMLElement | null;
  eyes: HTMLElement | null;
  repulsor: HTMLElement | null;
  blast: HTMLElement | null;
}

/**
 * 9-stage Iron Man inspired exosuit assembly & repulsor blast timeline.
 */
export function playIronManEntrance(refs: IronManAnimRefs): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.fromTo(refs.particles, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.35 })
    .fromTo(
      refs.reactor,
      { opacity: 0, scale: 0.1 },
      { opacity: 1, scale: 1.2, duration: 0.4, ease: 'back.out(2)' }
    )
    .to(refs.reactor, { scale: 1, duration: 0.2 })
    .fromTo(
      refs.torso,
      { opacity: 0, y: 45, scale: 0.85 },
      { opacity: 1, y: 0, scale: 1, duration: 0.45 },
      '-=0.15'
    )
    .fromTo(
      refs.shoulders,
      { opacity: 0, scaleX: 1.45, y: -25 },
      { opacity: 1, scaleX: 1, y: 0, duration: 0.42, ease: 'expo.out' },
      '-=0.25'
    )
    .fromTo(
      refs.helmet,
      { opacity: 0, y: -60, scale: 0.85 },
      { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: 'back.out(1.5)' },
      '-=0.2'
    )
    .fromTo(
      refs.eyes,
      { opacity: 0, scaleX: 0.2 },
      { opacity: 1, scaleX: 1, duration: 0.25, ease: 'power4.out' }
    )
    .fromTo(
      refs.repulsor,
      { opacity: 0, scale: 0.2 },
      { opacity: 1, scale: 1.45, duration: 0.35, ease: 'power2.in' }
    )
    .fromTo(
      refs.blast,
      { opacity: 0, scale: 0.25 },
      { opacity: 0.95, scale: 2.2, duration: 0.28, ease: 'expo.out' }
    )
    .to(refs.blast, { opacity: 0, scale: 2.8, duration: 0.35 })
    .to(refs.repulsor, { scale: 1, duration: 0.25 }, '<');

  return tl;
}
