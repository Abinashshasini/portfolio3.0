'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useIntro } from '@/components/intro';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Hero animation, started when the intro preloader lifts:
 * - headline letters rise out of their word masks, line by line
 * - intro, now-building card and meta strip fade up after it
 * - on scroll, while the dark panel slides over, the stage sinks and dims
 * Reduced motion: everything is shown in its final state.
 */
export default function HeroMotion() {
  const { isLoading } = useIntro();

  useGSAP(() => {
    if (isLoading) return;
    const mm = gsap.matchMedia();
    const fadeIns = ['#hero_intro', '#hero_now_card', '#hero_meta'];

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('#hero_heading-text', { y: 0 });
      gsap.set(fadeIns, { opacity: 1, y: 0 });
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ delay: 0.15 });
      tl.to('#hero_heading-text', {
        y: 0,
        stagger: 0.025,
        duration: 1.1,
        ease: 'expo.out',
      }).fromTo(
        fadeIns,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out' },
        0.45
      );

      gsap.to('#hero_stage', {
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
        yPercent: 12,
        scale: 0.94,
        opacity: 0.25,
        ease: 'none',
      });
    });

    return () => mm.revert();
  }, [isLoading]);

  return null;
}
