'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Must match the media query that makes the cards sticky in style.module.scss */
const STACKED = '(min-width: 1024px) and (min-height: 700px)';

/**
 * Stacked project cards. While the next card slides up over a pinned one,
 * the pinned card shrinks back and dims (scrubbed). Once it's covered, its
 * video pauses and is marked data-covered so AutoplayVideo leaves it paused;
 * scrolling back uncovers it and it plays again.
 */
export default function StackMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(STACKED, () => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-stack-card]');

      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const video = card.querySelector('video');
        const stickTop = () => `top ${parseFloat(getComputedStyle(next).top)}px`;

        ScrollTrigger.create({
          trigger: next,
          start: 'top 55%',
          onEnter: () => {
            card.dataset.covered = 'true';
            video?.pause();
          },
          onLeaveBack: () => {
            card.dataset.covered = 'false';
            if (video && !video.controls) video.play().catch(() => {});
          },
        });

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        gsap
          .timeline({
            scrollTrigger: { trigger: next, start: 'top bottom', end: stickTop, scrub: true },
          })
          .to(card.querySelector('[data-stack-inner]'), { scale: 0.94, ease: 'none' }, 0)
          .to(card.querySelector('[data-stack-shade]'), { opacity: 0.6, ease: 'none' }, 0);
      });
    });
  });

  return null;
}
