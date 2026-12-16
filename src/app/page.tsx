import IntroProvider from '@/components/intro';
import Header from '@/components/header';
import HeroSection from '@/components/hero-section';
import AboutSection from '@/components/about-section';
import ProjectsSection from '@/components/projects';
import MoreAboutMeSection from '@/components/more-about-me';
import ExperienceSection from '@/components/experience';
import ReviewsSection from '@/components/reviews';
import FooterSection from '@/components/footer';

/**
 * Home page: a server component. Every section is rendered to HTML at build
 * time; interactivity lives in small client islands (<Reveal/>, <HeroMotion/>,
 * Header, Magnetic, ContactCard). IntroProvider plays the preloader on top.
 */
export default function Home() {
  return (
    <IntroProvider>
      <main>
        <Header />
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <MoreAboutMeSection />
        <ExperienceSection />
        <ReviewsSection />
        <FooterSection />
      </main>
    </IntroProvider>
  );
}
