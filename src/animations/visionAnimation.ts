import gsap from 'gsap';

export interface VisionAnimRefs {
  rings: HTMLElement | null;
  silhouette: HTMLElement | null;
  body: HTMLElement | null;
  mindGem: HTMLElement | null;
  waves: HTMLElement | null;
  hud: HTMLElement | null;
}

/**
 * 7-stage Vision inspired holographic synthesis, mind-node activation & levitation timeline.
 */
export function playVisionEntrance(refs: VisionAnimRefs): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

  tl.fromTo(
    refs.rings,
    { opacity: 0, scale: 0.35, rotation: -65 },
    { opacity: 1, scale: 1, rotation: 0, duration: 0.55, ease: 'back.out(1.4)' }
  )
    .fromTo(
      refs.silhouette,
      { opacity: 0, filter: 'blur(8px)' },
      { opacity: 0.9, filter: 'blur(0px)', duration: 0.45 },
      '-=0.25'
    )
    .fromTo(
      refs.body,
      { opacity: 0, y: 24, scale: 0.92 },
      { opacity: 1, y: -6, scale: 1, duration: 0.6 },
      '-=0.2'
    )
    .fromTo(
      refs.mindGem,
      { opacity: 0, scale: 0.2 },
      { opacity: 1, scale: 1.4, duration: 0.35, ease: 'expo.out' }
    )
    .to(refs.mindGem, { scale: 1, duration: 0.2 })
    .fromTo(
      refs.waves,
      { opacity: 0.9, scale: 0.3 },
      { opacity: 0, scale: 2.1, duration: 0.65, ease: 'power2.out' },
      '-=0.3'
    )
    .fromTo(
      refs.hud,
      { opacity: 0, scale: 0.85 },
      { opacity: 1, scale: 1, duration: 0.45 },
      '-=0.35'
    );

  return tl;
}
