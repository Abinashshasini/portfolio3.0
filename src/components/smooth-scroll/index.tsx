'use client';
import { ReactNode } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

/** Keeps GSAP ScrollTrigger in sync with Lenis' virtual scroll position */
function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update);
  return null;
}

/**
 * Single app-wide Lenis instance. Created once in the root layout and
 * destroyed automatically on unmount. Use `useLenis()` from 'lenis/react'
 * anywhere to reach it (e.g. lenis.stop() / lenis.start()).
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  /** Native scrolling for users who prefer reduced motion */
  const reduceMotion = usePrefersReducedMotion();

  return (
    <ReactLenis root options={{ smoothWheel: !reduceMotion }}>
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
