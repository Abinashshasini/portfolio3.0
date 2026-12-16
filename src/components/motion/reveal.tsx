'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The site's motion vocabulary. Every reveal animates only transform/opacity.
 * The hidden "from" state of letters/words lives in each section's SCSS,
 * so it is already applied in the server-rendered HTML (no flash).
 */
const PRESETS = {
  /** Heading split with handleSplitPhrase: letters rise into view */
  letters: {
    from: null,
    to: { y: 0, opacity: 1, stagger: 0.02, duration: 0.5 },
    start: 'top 90%',
  },
  /** Paragraph split with handleSplitWords: words rise in sequence */
  words: {
    from: null,
    to: { y: 0, opacity: 1, stagger: 0.011, duration: 0.5, ease: 'power3.inOut' },
    start: 'top 90%',
  },
  /** A whole block fades up */
  fadeUp: {
    from: { y: 50, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 1, ease: 'power3.inOut' },
    start: 'top 95%',
  },
  /** Media opens up through a rounded mask, tied to scroll position */
  mediaExpand: {
    from: { clipPath: 'inset(14% 12% 14% 12% round 2.5rem)' },
    to: { clipPath: 'inset(0% 0% 0% 0% round 1.25rem)', ease: 'none' },
    start: 'top 95%',
    end: 'top 30%',
    scrub: 0.6,
  },
} as const satisfies Record<
  string,
  {
    from: gsap.TweenVars | null;
    to: gsap.TweenVars;
    start: string;
    end?: string;
    scrub?: number | boolean;
  }
>;

export type RevealPreset = keyof typeof PRESETS;

type RevealProps = {
  /** CSS selector of the element(s) to animate */
  target: string;
  preset: RevealPreset;
  /** Play on scroll into view (default) or immediately on mount */
  scroll?: boolean;
  /** Give every matched element its own trigger instead of one shared stagger */
  each?: boolean;
  /** Per-use overrides (delay, duration, ease, stagger...) */
  vars?: gsap.TweenVars;
};

/**
 * Renders nothing: drops a tiny client island next to server-rendered markup
 * and animates it. Users who prefer reduced motion get the final state at once.
 */
export default function Reveal({
  target,
  preset,
  scroll = true,
  each = false,
  vars,
}: RevealProps) {
  useGSAP(() => {
    const elements = gsap.utils.toArray<HTMLElement>(target);
    if (!elements.length) return;
    const { from, to, start, ...trigger } = PRESETS[preset] as (typeof PRESETS)[RevealPreset] & {
      end?: string;
      scrub?: number | boolean;
    };
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(elements, { y: 0, opacity: 1, clipPath: 'none' });
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const groups = each ? elements.map((el) => [el]) : [elements];
      groups.forEach((group) => {
        const tween: gsap.TweenVars = {
          ...to,
          ...vars,
          ...(scroll && {
            scrollTrigger: { trigger: group[0], start, ...trigger },
          }),
        };
        if (from) gsap.fromTo(group, from, tween);
        else gsap.to(group, tween);
      });
    });

    return () => mm.revert();
  }, [target, preset, scroll, each]);

  return null;
}
