import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useAboutMotion(root) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      {
        desktop: '(min-width: 60rem)',
        mobile: '(max-width: 59.99rem)',
      },
      ({ conditions }) => {
        gsap.to('.ab-scroll-progress', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 0, end: 'max', scrub: true },
        });

        gsap.timeline({ defaults: { ease: 'power3.out' } })
          .from('.ab-hero-kicker', { y: 16, opacity: 0, duration: 0.45 })
          .from('.ab-hero-title > span > span', { yPercent: 110, duration: 0.8, stagger: 0.1 }, 0.1)
          .from('.ab-hero-lead, .ab-hero-actions, .ab-milestone-panel', { y: 18, opacity: 0, duration: 0.5, stagger: 0.08 }, 0.35);

        gsap.fromTo(
          '.ab-hero-backdrop img',
          { yPercent: -3, scale: 1.1 },
          {
            yPercent: 4,
            scale: 1.14,
            ease: 'none',
            scrollTrigger: { trigger: '.ab-hero', start: 'top top', end: 'bottom top', scrub: 0.45 },
          }
        );

        for (const counter of root.current.querySelectorAll('[data-about-count]')) {
          const target = Number(counter.dataset.aboutCount);
          const prefix = counter.dataset.aboutPrefix || '';
          const suffix = counter.dataset.aboutSuffix || '';
          const useComma = counter.dataset.aboutComma === 'true';
          const state = { val: 0 };

          gsap.to(state, {
            val: target,
            duration: 1.25,
            ease: 'power2.out',
            scrollTrigger: { trigger: counter, start: 'top 92%', once: true },
            onUpdate: () => {
              const rounded = Math.round(state.val);
              const formatted = useComma ? rounded.toLocaleString('en-US') : String(rounded);
              counter.textContent = prefix + formatted + suffix;
            },
          });
        }

        gsap.fromTo(
          '.ab-founder-portrait img',
          { scale: 1.08, yPercent: -3 },
          {
            scale: 1.08,
            yPercent: 3,
            ease: 'none',
            scrollTrigger: { trigger: '.ab-founder', start: 'top bottom', end: 'bottom top', scrub: 0.5 },
          }
        );

        if (conditions.desktop) {
          gsap.fromTo(
            '.ab-founder-quote',
            { y: 22 },
            {
              y: -18,
              ease: 'none',
              scrollTrigger: { trigger: '.ab-founder', start: 'top bottom', end: 'bottom top', scrub: 0.55 },
            }
          );
        }

        gsap.fromTo(
          '.ab-collage-primary img',
          { scale: 1.08, yPercent: -3 },
          {
            scale: 1.08,
            yPercent: 3,
            ease: 'none',
            scrollTrigger: { trigger: '.ab-why-collage', start: 'top bottom', end: 'bottom top', scrub: 0.45 },
          }
        );
        gsap.fromTo(
          '.ab-collage-secondary img',
          { scale: 1.08, yPercent: 3 },
          {
            scale: 1.08,
            yPercent: -3,
            ease: 'none',
            scrollTrigger: { trigger: '.ab-why-collage', start: 'top bottom', end: 'bottom top', scrub: 0.45 },
          }
        );

        for (const row of root.current.querySelectorAll('.ab-ledger-row')) {
          ScrollTrigger.create({
            trigger: row,
            start: 'top 62%',
            end: 'bottom 38%',
            toggleClass: 'is-in-focus',
          });
        }
      },
      root
    );

    return () => media.revert();
  }, [root]);
}
