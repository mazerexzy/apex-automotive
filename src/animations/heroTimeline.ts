import gsap from 'gsap';

export function runHeroEntranceAnimation(root: HTMLElement, reducedMotion: boolean): gsap.Context {
  return gsap.context(() => {
    if (reducedMotion) {
      gsap.set('[data-hero-anim]', { clearProps: 'all' });
      return;
    }

    const tl = gsap.timeline({
      defaults: {
        ease: 'power3.out',
      },
    });

    if (root.querySelector('[data-hero-stage]')) {
      tl.fromTo(
        '[data-hero-stage]',
        { opacity: 0, scale: 1.045 },
        { opacity: 1, scale: 1, duration: 1.45, ease: 'power2.out' },
        0
      );
    }

    tl.fromTo(
      '[data-hero-rule]',
      { scaleX: 0, transformOrigin: 'left center' },
      { scaleX: 1, duration: 0.7 },
      0.32
    )
      .fromTo(
        '[data-hero-eyebrow]',
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, duration: 0.7 },
        0.36
      )
      .fromTo(
        '[data-hero-title-line]',
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.95, stagger: 0.1 },
        0.42
      )
      .fromTo(
        '[data-hero-copy]',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, clearProps: 'opacity,transform' },
        0.64
      )
      .fromTo(
        '[data-hero-spec]',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.07 },
        0.78
      )
      .fromTo(
        '[data-hero-meta]',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.75 },
        0.92
      );
  }, root);
}
