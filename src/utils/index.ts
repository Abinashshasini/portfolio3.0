import { TCapability, TExperienceData, TProduct, TReviewsData } from '@/types';
import ShubhamPhoto from '../../public/assets/images/shubham.png';
import AsutoshPhoto from '../../public/assets/images/ashutosh.jpeg';
import AbinashPhoto from '../../public/assets/images/abinash.jpg';

import polishPoster from '../../public/assets/images/polish-poster.webp';
import cueclarityPoster from '../../public/assets/images/cueclarity-poster.webp';
import jsEnginePoster from '../../public/assets/images/js-engine-poster.webp';
import holidayPlannerPoster from '../../public/assets/images/holiday-planner-poster.webp';
import emailPic from '../../public/assets/images/email.png';

export const AbinashImage = AbinashPhoto;
export const AbinashEmailPic = emailPic;

/**
 * "What I do" grid. Six cards; the `highlight` one gets the signal accent
 * and a badge, so keep exactly one.
 */
export const capabilitiesData: TCapability[] = [
  {
    id: '01',
    title: 'Product frontends',
    description:
      'Consumer and business web apps used at Justdial scale. I own features from the first sketch to the metrics after launch.',
    tags: ['react', 'next.js', 'typescript'],
    icon: 'interface',
  },
  {
    id: '02',
    title: 'Performance',
    description:
      'Speed is a feature. Small bundles, server rendering and a close eye on Core Web Vitals, because slow pages lose people.',
    tags: ['web vitals', 'rsc', 'profiling'],
    icon: 'speed',
  },
  {
    id: '03',
    title: 'Interface & motion',
    description:
      'Interfaces that feel considered: motion with a purpose, accessible by default, and calm when you ask for less.',
    tags: ['gsap', 'css', 'a11y'],
    icon: 'motion',
  },
  {
    id: '04',
    title: 'Desktop & mobile apps',
    description:
      'The same craft outside the browser. Electron on the desktop, React Native on phones, one codebase where it makes sense.',
    tags: ['electron', 'react native', 'expo'],
    icon: 'apps',
  },
  {
    id: '05',
    title: 'APIs, end to end',
    description:
      'Whole products, not just screens: APIs, Postgres data models, auth, webhooks and the glue between them.',
    tags: ['node.js', 'postgres', 'supabase'],
    icon: 'backend',
  },
  {
    id: '06',
    title: 'AI-native products',
    description:
      'LLM features that do one job well and stay out of the way. Small, useful tools first; the lab has more on the way.',
    tags: ['llm apis', 'prompting', 'ollama'],
    icon: 'ai',
    highlight: 'now exploring',
  },
];

/**
 * Selected work, in display order. Every project gets the full showcase:
 * video (or poster), story, highlights, meta and links.
 */
export const productsData: TProduct[] = [
  {
    id: 'holiday-planner',
    name: 'Holiday Planner',
    tagline: 'A travel agency site with a lead pipeline behind every enquiry.',
    description:
      'I built the website for a Bhubaneswar tour operator that sells Odisha trips, and the lead system behind it. Every enquiry, from a WhatsApp or call button, the trip form or a Google or Meta ad form, is validated, de-duplicated by phone number and saved in Postgres, and the team gets a Telegram alert straight away.',
    highlights: [
      'One lead pipeline for site buttons, the trip form and Google and Meta ad lead webhooks',
      'Zod validation, rate limiting, a honeypot and phone de-duplication; failed ad saves return 503 so the sender retries',
      'Admin dashboard behind Supabase Auth: every lead, its UTM source and every tap on the site',
      'Packages and destinations edited by the team in Sanity CMS',
    ],
    role: 'Design · Full stack · Ship',
    stack: ['next.js', 'postgres', 'drizzle', 'supabase', 'sanity'],
    status: 'live',
    year: 2026,
    href: 'https://www.holidayplanner.agency',
    ctaLabel: 'Visit the live site',
    client: true,
    video: '/assets/videos/holiday-planner.mp4',
    poster: holidayPlannerPoster,
  },
  {
    id: 'cueclarity',
    name: 'CueClarity',
    tagline: 'A WordPress site rebuilt from scratch to help a business grow.',
    description:
      'I took a career-counselling practice in Navi Mumbai off its old WordPress site and rebuilt it in Next.js, so the business can bring in more students. Every page now leads visitors from a Google Ads click to a free WhatsApp consultation, and every step is measured.',
    highlights: [
      'A landing page per audience: school students, graduates, professionals and study abroad',
      'WhatsApp-first calls to action on every screen, desktop and mobile',
      'GA4 and Google Tag Manager events feeding Google Ads conversion tracking',
      'Next.js front end with images served from Cloudinary',
    ],
    role: 'Design · Build · Analytics',
    stack: ['next.js', 'ga4', 'gtm', 'google ads'],
    status: 'live',
    year: 2026,
    href: 'https://www.cueclarity.com',
    ctaLabel: 'Visit the live site',
    client: true,
    video: '/assets/videos/cueclarity.mp4',
    poster: cueclarityPoster,
  },
  {
    id: 'polish',
    name: 'Polish',
    tagline: 'Fix grammar and tone in any app, with one shortcut.',
    description:
      'A desktop writing assistant for Mac & Windows. Select text anywhere, pick a tone, replace. Bring your own model (OpenAI, Claude or Ollama), with keys encrypted on your device.',
    highlights: [
      'Works in any app: select text, press a shortcut, replace',
      'Casual, Professional and Fun tones in one click',
      'Result and Changes views, so every edit is easy to review',
      'Bring your own OpenAI, Claude or Ollama key, encrypted on device',
    ],
    role: 'Design · Build · Ship',
    stack: ['electron', 'llm apis', 'macos', 'windows'],
    status: 'live',
    version: 'v1.0.5',
    year: 2026,
    href: 'https://github.com/Abinashshasini/polish',
    ctaLabel: 'View on GitHub',
    video: '/assets/videos/polish.mp4',
    poster: polishPoster,
  },
  {
    id: 'js-engine',
    name: 'JS Engine Visualizer',
    tagline: 'See how JavaScript really runs, one step at a time.',
    description:
      'An interactive visualizer for the JavaScript engine and event loop. Step through 16+ scenarios and watch execution contexts, memory, the call stack and the task queues change line by line, with an explanation for every step.',
    highlights: [
      'Call stack, memory, Web APIs and both task queues, animated side by side',
      'Scenarios for hoisting, TDZ, closures, promises, async/await and garbage collection',
      'Keyboard-driven: Space to step, P to play, R to reset',
      'React 19 with the React Compiler, Vite, Tailwind CSS 4 and Framer Motion',
    ],
    role: 'Design · Build',
    stack: ['react 19', 'vite', 'tailwind 4', 'framer motion'],
    status: 'live',
    year: 2026,
    href: 'https://js-engine-simulation.vercel.app',
    ctaLabel: 'Try it live',
    repo: 'https://github.com/Abinashshasini/JS-engine-simulation',
    video: '/assets/videos/js-engine.mp4',
    poster: jsEnginePoster,
  },
];

/** Experience timeline, newest first. The `current` role gets the live dot. */
export const experienceData: TExperienceData[] = [
  {
    id: '#01',
    company: 'justdial.com',
    position: 'Software Development Engineer',
    location: 'Bangalore, India',
    href: 'https://www.justdial.com',
    period: 'Feb 2022 — now',
    current: true,
    description:
      'Product engineer on B2C and B2B e-commerce surfaces for one of India\'s largest local-search platforms. I own features from spec to production on React and Next.js, working directly with product, design and backend.',
    highlights: [
      'Drove the business-leads product, a core part of the business: lead generation up 40% and daily user logins up 25%.',
      'Led web-vitals work across the app that made it nearly 30% faster.',
      'Ship with AI coding agents every day: I scope and review the work, so features go out faster without lowering the bar.',
      'Recognised as a top performer in Q2 and Q3 of FY 2022–23.',
    ],
    stack: ['react', 'next.js', 'javascript', 'web vitals', 'ai agents'],
  },
  {
    id: '#02',
    company: 'thinkzone.in',
    position: 'Software Developer',
    location: 'Bhubaneswar, India',
    href: 'https://thinkzone.in',
    period: 'Feb 2021 — Jan 2022',
    description: 'Cross-platform mobile apps and data-heavy web tools.',
    highlights: [
      'Migrated a complete Ionic/Angular app to React Native, keeping every core flow intact.',
      'Led a React reporting site with interactive data visualisations.',
      'Named Top Performer of the Year.',
    ],
    stack: ['react native', 'react', 'ionic'],
  },
  {
    id: '#03',
    company: 'Exposys Data Labs',
    position: 'Software Development Intern',
    location: 'Hyderabad, India',
    period: 'Dec 2020 — Jan 2021',
    description: 'Where I learned React, and shipped my first real app.',
    highlights: [
      'Built a translator for 30+ languages on IBM Watson, Next.js and Express, deployed on Vercel.',
    ],
    stack: ['next.js', 'node.js', 'express'],
  },
];

/** Contact channels, shared by the footer, the side menu and the page's JSON-LD */
export const contactEmail = 'abinashshasini125@gmail.com';

export const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abinash-shasini/' },
  { label: 'GitHub', href: 'https://github.com/Abinashshasini' },
  { label: 'Twitter', href: 'https://twitter.com/ShasiniAbinash' },
];

export const navItems = [
  { id: '#01@', title: 'Work', href: '/#work' },
  { id: '#02@', title: 'What I do', href: '/#skills' },
  { id: '#03@', title: 'Experience', href: '/#experience' },
  { id: '#04@', title: 'Blog', href: '/blogs' },
  { id: '#05@', title: 'Contact', href: '/#contact' },
];

export const reviewsData: TReviewsData[] = [
  {
    id: '#01',
    review:
      "Abinash is a fantastic addition to any team. We've worked together at Justdial on multiple projects, and I can vouch for his dedication and willingness to go the extra mile whenever needed. His contributions are consistently valuable, and I highly recommend collaborating with someone as reliable and hardworking as Abinash.",
    name: 'Shubham Singla',
    role: 'Ex-Product Manager',
    company: 'Justdial',
    photo: ShubhamPhoto,
    href: 'https://shubhamsingla807.github.io',
  },
  {
    id: '#02',
    review:
      "Collaborating with Abinash at Justdial was seamless. His knack for bug-solving and time management made our projects run like clockwork. I highly recommend Abinash as a reliable and diligent developer who elevates any team he's a part of.",
    name: 'Ashutosh Verma',
    role: 'Solution Architect',
    company: 'Justdial',
    photo: AsutoshPhoto,
    href: 'https://www.linkedin.com/in/ashutosh-is-here/',
  },
  {
    id: '#03',
    // Drafted for Sunil's approval; hidden until he signs off.
    // Set `approved: true` once he has (swap in his own words if he edits it).
    approved: false,
    review:
      'Abinash built the CueClarity website from the ground up. Every group we counsel, from school students to working professionals, has its own page, and visitors can reach us on WhatsApp in one tap. He also set up GA4 and Google Ads tracking, so I can see which campaigns bring in enquiries. Patient, quick with changes, and easy to work with. I’d happily recommend him.',
    name: 'Sunil Kumar Panda',
    role: 'Founder',
    company: 'CueClarity',
    photo:
      'https://res.cloudinary.com/dy7okgtgd/image/upload/c_thumb,g_face,z_0.6,w_240,h_240/v1775225982/f4dc0f1d-dfb4-4086-a28d-abe1842aae68.JPG_1_la51u1_mv1a2f.jpg',
    href: 'https://www.linkedin.com/in/sunil-kumar-panda-consultant/',
  },
];
