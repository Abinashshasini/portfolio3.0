import { StaticImageData } from 'next/image';

export type TCapabilityIcon =
  | 'interface'
  | 'speed'
  | 'motion'
  | 'apps'
  | 'backend'
  | 'ai';

/** One card in the "What I do" grid */
export type TCapability = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: TCapabilityIcon;
  /** Accent card: what I'm pushing into right now */
  highlight?: string;
};

export type TProductStatus = 'live' | 'building' | 'lab';

export type TProduct = {
  id: string;
  name: string;
  tagline: string;
  /** Longer copy under the tagline */
  description?: string;
  role: string;
  stack: string[];
  status: TProductStatus;
  version?: string;
  year: number;
  href?: string;
  video?: string;
  poster?: StaticImageData;
  /** Built for a client; the code is private */
  client?: boolean;
  /** "What I built" bullets */
  highlights?: string[];
  /** Primary CTA label, e.g. "Visit the live site" */
  ctaLabel?: string;
  /** Public source code, shown as a secondary link */
  repo?: string;
};

export type TExperienceData = {
  id: string;
  company: string;
  position: string;
  location?: string;
  href?: string;
  description: string;
  /** e.g. '2023 — now'. Omitted: the pill falls back to current/previous */
  period?: string;
  current?: boolean;
  stack: string[];
  /** Impact bullets, one line each, ideally with a number */
  highlights?: string[];
};

export type TNavData = {
  id: string;
  title: string;
  href: string;
  index?: number;
};

export type TReviewsData = {
  id: string;
  review: string;
  name: string;
  role: string;
  company: string;
  /** Static import, or a remote URL (res.cloudinary.com is allowed in next.config) */
  photo: StaticImageData | string;
  href: string;
  /** false: drafted but not yet approved by the reviewer, so it isn't shown */
  approved?: boolean;
};
