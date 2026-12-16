'use client';
import { FC, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './style.module.scss';

/**
 * A greeting journey across Indian languages that lands on Odia (home).
 * English → Hindi → Kannada (Bangalore) → Tamil → Telugu → Malayalam →
 * Bengali → Gujarati → Odia.
 */
const words = [
  'Hello',
  'नमस्ते',
  'ನಮಸ್ಕಾರ',
  'வணக்கம்',
  'నమస్కారం',
  'നമസ്കാരം',
  'নমস্কার',
  'નમસ્તે',
  'ନମସ୍କାର',
];

/** Timing of the greeting cycle. The intro lifts the preloader after PRELOADER_MS. */
const FIRST_WORD_MS = 600;
const WORD_MS = 90;
export const PRELOADER_MS = FIRST_WORD_MS + WORD_MS * (words.length - 1) + 200;
/** sessionStorage key: the preloader is shown once per browser session */
export const PRELOADER_SEEN_KEY = 'preloader-seen';

/** Bottom edge of the curtain: curved while covering, flat as it lifts */
const curvePath = (w: number, h: number, bulge: number) =>
  `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h + bulge} 0 ${h} L0 0`;

type Props = {
  /** Start the exit animation */
  exiting: boolean;
  /** Called once the curtain has fully lifted, so it can be unmounted */
  onExited: () => void;
};

const Preloader: FC<Props> = ({ exiting, onExited }) => {
  const [index, setIndex] = useState(0);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  /** Measure the viewport on mount */
  useEffect(() => {
    setDimension({
      width: document.documentElement.clientWidth,
      height: document.documentElement.clientHeight,
    });
  }, []);

  /** Cycle through the greetings */
  useEffect(() => {
    if (index == words.length - 1) return;
    const id = setTimeout(
      () => setIndex(index + 1),
      index == 0 ? FIRST_WORD_MS : WORD_MS
    );
    return () => clearTimeout(id);
  }, [index]);

  /** Lift the curtain: slide up while the curved bottom flattens */
  useEffect(() => {
    if (!exiting) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onExited();
      return;
    }
    const { width: w, height: h } = dimension;
    const tl = gsap.timeline({ onComplete: onExited });
    tl.to(containerRef.current, {
      yPercent: -100,
      duration: 0.8,
      ease: 'power4.inOut',
      delay: 0.2,
    });
    if (pathRef.current && w) {
      tl.to(
        pathRef.current,
        { attr: { d: curvePath(w, h, 0) }, duration: 0.7, ease: 'power4.inOut' },
        0.3
      );
    }
    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exiting]);

  const { width, height } = dimension;

  return (
    <div className={styles.container} ref={containerRef} aria-hidden="true">
      {width > 0 && (
        <>
          <p>
            <span></span>
            {words[index]}
          </p>
          <svg>
            <path ref={pathRef} d={curvePath(width, height, 300)}></path>
          </svg>
        </>
      )}
    </div>
  );
};

export default Preloader;
