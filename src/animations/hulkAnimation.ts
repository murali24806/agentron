import gsap from 'gsap';

export interface HulkAnimRefs {
  container: HTMLElement | null;
  lightning: HTMLElement | null;
  smoke: HTMLElement | null;
  body: HTMLElement | null;
  fist: HTMLElement | null;
  shockwave: HTMLElement | null;
  dust: HTMLElement | null;
}

/**
 * 8-stage Hulk inspired gamma surge, fist impact & ground shockwave timeline.
 */
export function playHulkEntrance(refs: HulkAnimRefs): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.fromTo(
    refs.lightning,
    { opacity: 0, scaleY: 0.2 },
    { opacity: 1, scaleY: 1, duration: 0.3, ease: 'power4.out' }
  )
    .fromTo(
      refs.smoke,
      { opacity: 0, scale: 0.3 },
      { opacity: 0.85, scale: 1.15, duration: 0.45 },
      '-=0.1'
    )
    .fromTo(
      refs.body,
      { opacity: 0, scale: 0.72, y: 50 },
      { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.4)' },
      '-=0.25'
    )
    .fromTo(
      refs.fist,
      { y: -28, scale: 1.12 },
      { y: 12, scale: 1, duration: 0.22, ease: 'power4.in' }
    )
    .to(refs.container, {
      x: 4,
      y: 3,
      duration: 0.05,
      repeat: 5,
      yoyo: true,
      clearProps: 'x,y',
    })
    .fromTo(
      refs.shockwave,
      { opacity: 0.95, scale: 0.15 },
      { opacity: 0, scale: 2.35, duration: 0.65, ease: 'expo.out' },
      '<'
    )
    .fromTo(
      refs.dust,
      { opacity: 0.9, scale: 0.5 },
      { opacity: 0, scale: 1.8, duration: 0.6 },
      '<'
    )
    .to(refs.fist, { y: 0, duration: 0.3, ease: 'power2.out' })
    .to(refs.lightning, { opacity: 0.35, duration: 0.4 }, '<');

  return tl;
}
