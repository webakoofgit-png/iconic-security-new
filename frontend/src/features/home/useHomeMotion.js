import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useHomeMotion(root) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      {
        desktop: '(min-width: 60rem)',
        mobile: '(max-width: 59.99rem)',
      },
      ({ conditions }) => {
        // Top scroll progress bar
        gsap.to('.home-scroll-progress', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 0, end: 'max', scrub: true },
        });

        // Hero entrance choreography
        gsap.timeline({ defaults: { ease: 'power3.out' } })
          .from('.hp-hero-kicker', { y: 18, opacity: 0, duration: 0.5 })
          .from('.hp-hero-title > span > span', { yPercent: 112, duration: 0.85, stagger: 0.12 }, 0.12)
          .from('.hp-hero-sub, .hp-hero-actions, .hp-hero-rail', { y: 20, opacity: 0, duration: 0.55, stagger: 0.08 }, 0.42);

        // 1. Hero 3D Depth Exit (scrubbed parallax + soft fade)
        gsap.fromTo(
          '.hp-hero-media',
          { yPercent: 0, scale: 1 },
          {
            yPercent: 14,
            scale: 1.1,
            ease: 'none',
            scrollTrigger: { trigger: '.hp-hero', start: '12% top', end: 'bottom top', scrub: 0.45 },
          }
        );
        gsap.fromTo(
          '.hp-hero-shell',
          { y: 0, opacity: 1 },
          {
            y: conditions.desktop ? -38 : -24,
            opacity: conditions.desktop ? 0.28 : 0.45,
            ease: 'none',
            scrollTrigger: {
              trigger: '.hp-hero',
              start: conditions.desktop ? '18% top' : '45% top',
              end: 'bottom top',
              scrub: 0.45,
            },
          }
        );

        // 2. Scroll-Reactive Marquee Speed
        const marqueeTrack = root.current.querySelector('.hp-marquee-track');
        const marqueeWrap = root.current.querySelector('.hp-marquee');
        let onMarqueeEnter;
        let onMarqueeLeave;
        if (marqueeTrack) {
          const marqueeTween = gsap.to(marqueeTrack, {
            xPercent: -50,
            duration: 28,
            ease: 'none',
            repeat: -1,
          });
          let boostReset;
          ScrollTrigger.create({
            trigger: root.current,
            start: 0,
            end: 'max',
            onUpdate: (self) => {
              const velocity = Math.min(Math.abs(self.getVelocity()) / 420, 2.4);
              marqueeTween.timeScale(1 + velocity);
              if (boostReset) boostReset.kill();
              boostReset = gsap.to(marqueeTween, { timeScale: 1, duration: 0.6, ease: 'power2.out' });
            },
          });
          if (marqueeWrap) {
            onMarqueeEnter = () => marqueeTween.pause();
            onMarqueeLeave = () => marqueeTween.play();
            marqueeWrap.addEventListener('mouseenter', onMarqueeEnter);
            marqueeWrap.addEventListener('mouseleave', onMarqueeLeave);
          }
        }

        // Animated numeric counters on metrics strip
        for (const counter of root.current.querySelectorAll('[data-count-to]')) {
          const target = Number(counter.dataset.countTo);
          const suffix = counter.dataset.countSuffix || '';
          const prefix = counter.dataset.countPrefix || '';
          const useComma = counter.dataset.countComma === 'true';
          const state = { val: 0 };

          gsap.to(state, {
            val: target,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: { trigger: counter, start: 'top 92%', once: true },
            onUpdate: () => {
              const rounded = Math.round(state.val);
              const formatted = useComma ? rounded.toLocaleString('en-US') : String(rounded);
              counter.textContent = prefix + formatted + suffix;
            },
          });
        }

        // Generic reveal blocks (subtle lift for lower sections without blanking rising curtains)
        for (const item of root.current.querySelectorAll('[data-reveal]')) {
          gsap.from(item, {
            y: conditions.desktop ? 20 : 14,
            opacity: 0,
            duration: 0.5,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            immediateRender: false,
            scrollTrigger: { trigger: item, start: 'top 96%', once: true },
          });
        }

        // 3. Expanding Gallery image depth parallax
        if (conditions.desktop) {
          gsap.from('.hp-gallery-media img', {
            scale: 1.1,
            duration: 0.85,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            immediateRender: false,
            scrollTrigger: { trigger: '.hp-gallery', start: 'top 94%', once: true },
          });
        } else {
          for (const img of root.current.querySelectorAll('.hp-gallery-media img')) {
            gsap.fromTo(
              img,
              { yPercent: -6, scale: 1.14 },
              {
                yPercent: 6,
                scale: 1.14,
                ease: 'none',
                scrollTrigger: {
                  trigger: img.closest('.hp-gallery-panel'),
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.45,
                },
              }
            );
          }
        }

        // 4. Founder Opposing Dual-Layer Parallax (desktop & mobile)
        gsap.fromTo(
          '.hp-founder-photo img',
          { scale: 1.1, yPercent: conditions.desktop ? -5 : -7 },
          {
            scale: 1.02,
            yPercent: conditions.desktop ? 5 : 7,
            ease: 'none',
            scrollTrigger: { trigger: '.hp-legacy', start: 'top bottom', end: 'bottom top', scrub: 0.5 },
          }
        );
        if (conditions.desktop) {
          gsap.fromTo(
            '.hp-founder-quote',
            { y: 26 },
            {
              y: -20,
              ease: 'none',
              scrollTrigger: { trigger: '.hp-legacy', start: 'top bottom', end: 'bottom top', scrub: 0.55 },
            }
          );
        }

        // 5. Specialized Divisions subtle motion (keep visible while curtain rises)
        gsap.from('.hp-div-btn', {
          x: -14,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform',
          immediateRender: false,
          scrollTrigger: { trigger: '.hp-div-nav', start: 'top 95%', once: true },
        });

        // 6. India Map Sequential Gold State Pulse on Scroll
        gsap.to('.hp-footprint .india-state.is-served', {
          fill: '#ffe169',
          filter: 'drop-shadow(0 0 10px rgba(242, 180, 24, 0.85))',
          duration: 0.34,
          stagger: 0.14,
          yoyo: true,
          repeat: 1,
          ease: 'power1.inOut',
          clearProps: 'fill,filter',
          scrollTrigger: { trigger: '.hp-footprint .india-map-svg', start: 'top 82%', once: true },
        });

        // 7. Operational Discipline Scroll-Tracked Ledger
        gsap.from('.hp-ledger-row', {
          x: -20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform',
          immediateRender: false,
          scrollTrigger: { trigger: '.hp-ledger-list', start: 'top 88%', once: true },
        });
        for (const row of root.current.querySelectorAll('.hp-ledger-row')) {
          ScrollTrigger.create({
            trigger: row,
            start: 'top 62%',
            end: 'bottom 38%',
            toggleClass: 'is-in-focus',
          });
        }

        // 8. Sticky Stacking Curtain Depth (works cleanly on both mobile & desktop without clipping)
        const heroEl = root.current.querySelector('.hp-hero');
        const stickySections = Array.from(
          root.current.querySelectorAll('.hp-services, .hp-legacy, .hp-divisions, .hp-footprint')
        );
        const updateStickyOffsets = () => {
          const header = document.querySelector('.site-header');
          const headerHeight = header ? Math.round(header.offsetHeight) : 112;
          const vh = window.innerHeight;
          if (heroEl) {
            const heroOffset = Math.min(0, vh - heroEl.offsetHeight);
            heroEl.style.setProperty('--hero-sticky-top', `${heroOffset}px`);
          }
          for (const el of stickySections) {
            const topOffset = Math.min(headerHeight, vh - el.offsetHeight);
            el.style.setProperty('--sticky-top', `${topOffset}px`);
          }
        };
        updateStickyOffsets();
        window.addEventListener('resize', updateStickyOffsets);
        window.addEventListener('load', updateStickyOffsets);

        let resizeObserver;
        if (typeof ResizeObserver !== 'undefined') {
          resizeObserver = new ResizeObserver(updateStickyOffsets);
          if (heroEl) resizeObserver.observe(heroEl);
          for (const el of stickySections) resizeObserver.observe(el);
        }

        const stackPairs = [
          ['.hp-services .shell', '.hp-legacy'],
          ['.hp-legacy .shell', '.hp-divisions'],
          ['.hp-divisions .shell', '.hp-footprint'],
          ['.hp-footprint .shell', '.hp-discipline'],
        ];
        for (const [prevTarget, nextTrigger] of stackPairs) {
          gsap.fromTo(
            prevTarget,
            { scale: 1, opacity: 1 },
            {
              scale: conditions.desktop ? 0.96 : 0.97,
              opacity: conditions.desktop ? 0.58 : 0.72,
              ease: 'none',
              scrollTrigger: {
                trigger: nextTrigger,
                start: 'top bottom',
                end: 'top 22%',
                scrub: 0.45,
              },
            }
          );
        }

        return () => {
          window.removeEventListener('resize', updateStickyOffsets);
          window.removeEventListener('load', updateStickyOffsets);
          if (resizeObserver) resizeObserver.disconnect();
          if (marqueeWrap && onMarqueeEnter && onMarqueeLeave) {
            marqueeWrap.removeEventListener('mouseenter', onMarqueeEnter);
            marqueeWrap.removeEventListener('mouseleave', onMarqueeLeave);
          }
        };
      },
      root
    );

    return () => media.revert();
  }, [root]);
}
