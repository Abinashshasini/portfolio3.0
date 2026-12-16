'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useIntro } from '@/components/intro';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Hero animation, started when the intro preloader lifts:
 * - the text block rises, title letters slide up, descriptions and arrow fade in
 * - on scroll the text block fades and scales away (scrubbed)
 * Reduced motion: everything is shown in its final state.
 */
export default function HeroMotion() {
  const { isLoading } = useIntro();

  useGSAP(() => {
    if (isLoading) return;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('#hero_heading-text', { y: 0 });
      gsap.set('#hero_description-text', { opacity: 0.7 });
    });

    mm.add(
      {
        isMobile: '(max-width: 720px) and (prefers-reduced-motion: no-preference)',
        isDesktop: '(min-width: 721px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { isMobile, isDesktop } = context.conditions as Record<string, boolean>;
        if (!isMobile && !isDesktop) return;

        gsap.to('#hero_text_cnt', {
          scrollTrigger: {
            trigger: '#hero_text_cnt',
            start: 'bottom 95%',
            end: '100% 30%',
            scrub: true,
          },
          opacity: 0,
          y: isMobile ? 80 : 120,
          scale: 0.9,
        });

        gsap.fromTo(
          '#hero_text_cnt',
          { y: 400 },
          { y: 0, duration: 1.2, ease: 'power1.inOut', delay: 0.1 }
        );

        gsap.to('#hero_heading-text', {
          y: 0,
          stagger: 0.02,
          duration: 1,
          ease: 'power2.out',
          delay: 0.5,
        });

        gsap.fromTo(
          '#hero_arrow_icn',
          { opacity: 0, scale: 0.3, y: 30 },
          { y: 0, scale: 1, delay: 1.5, duration: 0.8, opacity: 1, ease: 'power1.inOut' }
        );

        gsap.fromTo(
          '#hero_description-text',
          { y: 50, opacity: 0 },
          { opacity: 0.7, duration: 1, y: 0, delay: 1 }
        );
      }
    );

    return () => mm.revert();
  }, [isLoading]);

  return null;
}
