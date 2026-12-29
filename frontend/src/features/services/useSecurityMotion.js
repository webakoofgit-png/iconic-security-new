import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useSecurityMotion(root) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      {
        desktop: '(min-width: 60rem)',
        mobile: '(max-width: 59.99rem)',
      },
      () => {
        gsap.to('.ss-scroll-progress', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 0, end: 'max', scrub: true },
        });

        gsap.from('.ss-hero-copy > *', {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.fromTo(
          '.ss-qrt-frame img',
          { scale: 1.08, yPercent: -3 },
          {
            scale: 1.08,
            yPercent: 3,
            ease: 'none',
            scrollTrigger: { trigger: '.ss-qrt', start: 'top bottom', end: 'bottom top', scrub: 0.45 },
          }
        );
      },
      root
    );

    return () => media.revert();
  }, [root]);
}
