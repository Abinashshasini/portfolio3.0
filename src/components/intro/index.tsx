'use client';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { useLenis } from 'lenis/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Preloader, {
  PRELOADER_MS,
  PRELOADER_SEEN_KEY,
} from '@/components/preloader';

/** `isLoading` is true while the intro preloader covers the page */
const IntroContext = createContext({ isLoading: true });
export const useIntro = () => useContext(IntroContext);

/**
 * Owns the home page intro: plays the preloader (once per session, skipped
 * for reduced motion), locks scrolling meanwhile, then signals the hero and
 * header to animate in. The page content itself is server-rendered underneath.
 */
export default function IntroProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [showPreloader, setShowPreloader] = useState(true);
  const lenis = useLenis();

  useEffect(() => {
    const skip =
      sessionStorage.getItem(PRELOADER_SEEN_KEY) === '1' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = setTimeout(
      () => {
        sessionStorage.setItem(PRELOADER_SEEN_KEY, '1');
        setIsLoading(false);
      },
      skip ? 0 : PRELOADER_MS
    );
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!lenis) return;
    if (isLoading) {
      lenis.stop();
    } else {
      lenis.scrollTo(0, { immediate: true });
      lenis.start();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [isLoading, lenis]);

  return (
    <IntroContext.Provider value={{ isLoading }}>
      {showPreloader && (
        <Preloader
          exiting={!isLoading}
          onExited={() => setShowPreloader(false)}
        />
      )}
      {children}
    </IntroContext.Provider>
  );
}
