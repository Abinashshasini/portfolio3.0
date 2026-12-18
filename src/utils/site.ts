import type { Metadata } from 'next';

/**
 * Canonical address, used for metadata, the sitemap, RSS and JSON-LD.
 * Set NEXT_PUBLIC_SITE_URL when the site moves to a custom domain.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio3-0-gold.vercel.app'
).replace(/\/+$/, '');
export const SITE_HOST = new URL(SITE_URL).host;

export const SITE_NAME = 'Abinash Shasini';
/** One positioning line, used in the hero, the page title and the JSON-LD */
/** Real job title (JSON-LD jobTitle); keep it matching the experience entry */
export const SITE_ROLE = 'Software Development Engineer';
export const SITE_HEADLINE = 'Senior engineer who ships products end to end.';
/** What I'm looking for, shown near the top of the home page */
export const OPEN_TO = 'Open to senior product engineering roles, Bangalore or remote.';
export const RESUME_PATH = '/assets/images/abinash-shasini-resume.pdf';

export const SITE_TITLE = `Abinash Shasini · ${SITE_HEADLINE.replace(/\.$/, '')}`;
export const SITE_DESCRIPTION =
  'Engineer at Justdial in Bangalore who ships products end to end: fast front ends, APIs and data. Open to senior product engineering roles.';
export const TWITTER_HANDLE = '@ShasiniAbinash';

export const BLOG_TITLE = 'Engineering Logs';
export const BLOG_DESCRIPTION =
  'Notes from building for the web: performance, React, CSS, motion and shipping small AI products.';
export const RSS_PATH = '/blogs/rss.xml';

/**
 * Per-page metadata. Each page sets its own canonical, Open Graph and Twitter
 * fields, because a child's openGraph/twitter object replaces the parent's
 * instead of merging with it. Preview images come from opengraph-image files.
 */
export function pageMetadata({
  path,
  title,
  description,
  publishedTime,
}: {
  path: string;
  title?: string;
  description: string;
  publishedTime?: string;
}): Metadata {
  const socialTitle = title ?? SITE_TITLE;
  return {
    ...(title && { title }),
    description,
    alternates: {
      canonical: path,
      types: { 'application/rss+xml': [{ url: RSS_PATH, title: BLOG_TITLE }] },
    },
    openGraph: publishedTime
      ? {
          type: 'article',
          publishedTime,
          authors: [SITE_NAME],
          siteName: SITE_NAME,
          locale: 'en_IN',
          url: path,
          title: socialTitle,
          description,
        }
      : {
          type: 'website',
          siteName: SITE_NAME,
          locale: 'en_IN',
          url: path,
          title: socialTitle,
          description,
        },
    twitter: {
      card: 'summary_large_image',
      creator: TWITTER_HANDLE,
      title: socialTitle,
      description,
    },
  };
}

/** Serialise JSON-LD for a <script> tag; escaping "<" keeps it from closing the tag */
export const toJsonLd = (data: object) =>
  JSON.stringify(data).replace(/</g, '\\u003c');
