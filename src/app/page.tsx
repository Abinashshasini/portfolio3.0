import type { Metadata } from 'next';
import IntroProvider from '@/components/intro';
import Header from '@/components/header';
import HeroSection from '@/components/hero-section';
import AboutSection from '@/components/about-section';
import ProjectsSection from '@/components/projects';
import MoreAboutMeSection from '@/components/more-about-me';
import ExperienceSection from '@/components/experience';
import ReviewsSection from '@/components/reviews';
import FooterSection from '@/components/footer';
import { AbinashImage, socialLinks } from '@/utils';
import {
  pageMetadata,
  SITE_DESCRIPTION,
  SITE_HEADLINE,
  SITE_NAME,
  SITE_ROLE,
  SITE_URL,
  toJsonLd,
} from '@/utils/site';

export const metadata: Metadata = pageMetadata({
  path: '/',
  description: SITE_DESCRIPTION,
});

/** Who this site is about, for search engines (schema.org Person + WebSite) */
const personJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}${AbinashImage.src}`,
      jobTitle: SITE_ROLE,
      description: SITE_HEADLINE,
      worksFor: {
        '@type': 'Organization',
        name: 'Justdial',
        url: 'https://www.justdial.com',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bangalore',
        addressCountry: 'IN',
      },
      sameAs: socialLinks.map((social) => social.href),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      author: { '@id': `${SITE_URL}/#person` },
    },
  ],
};

/**
 * Home page: a server component. Every section is rendered to HTML at build
 * time; interactivity lives in small client islands (<Reveal/>, <HeroMotion/>,
 * Header, Magnetic, ContactCard). IntroProvider plays the preloader on top.
 */
export default function Home() {
  return (
    <IntroProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(personJsonLd) }}
      />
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
