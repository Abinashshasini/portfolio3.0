'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useLenis } from 'lenis/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from '@/components/header';
import Preloader, {
  PRELOADER_MS,
  PRELOADER_SEEN_KEY,
} from '@/components/preloader';
import HeroSection from '@/components/hero-section';

/** Lazy-loaded sections (client only). Loaders are reused to prefetch below. */
const loaders = {
  about: () => import('@/components/about-section'),
  projects: () => import('@/components/projects'),
  experience: () => import('@/components/experience'),
  moreAboutMe: () => import('@/components/more-about-me'),
  reviews: () => import('@/components/reviews'),
  footer: () => import('@/components/footer'),
};
const AboutSection = dynamic(loaders.about, { ssr: false });
const ProjectsSection = dynamic(loaders.projects, { ssr: false });
const ExperienceSection = dynamic(loaders.experience, { ssr: false });
const MoreAboutMeSection = dynamic(loaders.moreAboutMe, { ssr: false });
const ReviewsSection = dynamic(loaders.reviews, { ssr: false });
const FooterSection = dynamic(loaders.footer, { ssr: false });

export default function Home() {
  /** True while the intro preloader is on screen */
  const [isLoading, setIsLoading] = useState(true);
  const lenis = useLenis();

  /** Decide whether to play the preloader, and prefetch section chunks meanwhile */
  useEffect(() => {
    // Download section code while the intro plays instead of after it.
    Object.values(loaders).forEach((load) => load());

    const seen = sessionStorage.getItem(PRELOADER_SEEN_KEY) === '1';
    const id = setTimeout(
      () => {
        sessionStorage.setItem(PRELOADER_SEEN_KEY, '1');
        setIsLoading(false);
        document.body.style.cursor = 'default';
      },
      seen ? 0 : PRELOADER_MS
    );
    return () => clearTimeout(id);
  }, []);

  /** Lock scrolling while the preloader is visible */
  useEffect(() => {
    if (!lenis) return;
    if (isLoading) {
      lenis.stop();
    } else {
      lenis.scrollTo(0, { immediate: true });
      lenis.start();
      // Sections just mounted: recompute every trigger's position.
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [isLoading, lenis]);

  return (
    <main>
      <AnimatePresence mode="wait">
        {isLoading && <Preloader />}
      </AnimatePresence>
      <Header isLoading={isLoading} />
      <HeroSection isLoading={isLoading} />
      {!isLoading && (
        <>
          <AboutSection />
          <ProjectsSection />
          <MoreAboutMeSection />
          <ExperienceSection />
          <ReviewsSection />
          <FooterSection />
        </>
      )}
    </main>
  );
}
