import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useHomeMotion(root) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add({ active: 'all', desktop: '(min-width: 60rem)' }, ({ conditions }) => {
      gsap.to('.home-scroll-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 0, end: 'max', scrub: true },
      });
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-copy h1 > span > span', { yPercent: 110, duration: 0.85, stagger: 0.13 })
        .from('.hero-copy > :not(h1)', { y: 18, opacity: 0, duration: 0.5, stagger: 0.08 }, 0.35);

      for (const item of root.current.querySelectorAll('[data-reveal]')) {
        if (item.closest('.home-metrics-grid, .home-differentiators, .home-principles')) continue;
        gsap.from(item, {
          y: conditions.desktop ? 42 : 22,
          opacity: 0.45,
          duration: 0.75,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: { trigger: item, start: 'top 90%', once: true },
        });
      }

      gsap.from('.home-metrics-grid .metric-card', {
        y: 24,
        scale: 0.96,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        immediateRender: false,
        scrollTrigger: { trigger: '.home-metrics-grid', start: 'top 92%', once: true },
      });

      gsap.from('.home-differentiators .diff-card', {
        y: 32,
        scale: 0.97,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        immediateRender: false,
        scrollTrigger: { trigger: '.home-differentiators', start: 'top 88%', once: true },
      });

      gsap.from('.home-principles li', {
        y: 34,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'back.out(1.3)',
        clearProps: 'transform',
        immediateRender: false,
        scrollTrigger: { trigger: '.home-principles ul', start: 'top 88%', once: true },
      });

      for (const chapter of root.current.querySelectorAll('.service-chapter')) {
        const image = chapter.querySelector('.chapter-image img');
        gsap.fromTo(image, { scale: conditions.desktop ? 1.24 : 1.12, clipPath: 'inset(0 0 24% 0)' }, {
          scale: 1,
          clipPath: 'inset(0 0 0% 0)',
          ease: 'none',
          scrollTrigger: { trigger: chapter, start: 'top bottom', end: 'top 30%', scrub: 0.4 },
        });
      }
    }, root);

    return () => media.revert();
  }, [root]);
}

