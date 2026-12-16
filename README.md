# Abinash Shasini · Portfolio

My personal site: selected work, what I do, experience, and **Engineering Logs**, a blog about building for the web.

**Live:** https://portfolio3-0-gold.vercel.app

## Stack

- **Next.js 16** (App Router, Turbopack) and **React 19**. Pages are server components, with small client islands for motion and forms.
- **GSAP + ScrollTrigger** for scroll reveals, **Lenis** for smooth scrolling, **Framer Motion** for the side menu. All of it respects `prefers-reduced-motion`.
- **Velite** turns the MDX posts in `src/content/blog` into typed data at build time; **rehype-pretty-code** highlights code.
- **Sass modules** for styling; fonts are self-hosted with `next/font`.
- Deployed on **Vercel**, with Vercel Analytics.

## Getting started

Requires Node 20+ and npm.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Script          | What it does                                      |
| --------------- | ------------------------------------------------- |
| `npm run dev`   | Builds the posts with Velite, then starts dev     |
| `npm run build` | Builds the posts, then the production build       |
| `npm run start` | Serves the production build                       |
| `npm run lint`  | ESLint (flat config with the Next.js rules)       |

Velite runs once at startup, so restart `npm run dev` after adding or editing a post.

## Common changes

**Add a blog post.** Create `src/content/blog/<slug>.mdx`:

```mdx
---
title: 'Post title'
date: '2027-01-15'
description: 'One or two sentences for the list, link previews and RSS.'
---

Write the post in MDX.
```

The file name becomes the URL (`/blogs/<slug>`). The post shows up on the blog, in the hero's "latest log" card, in the sitemap and in the RSS feed, and it gets its own link-preview image.

**Add or reorder a project.** Edit `productsData` in `src/utils/index.ts`. Selected Work follows that order. Each entry can have a video (`public/assets/videos/*.mp4`, 1280×720, muted loop) and a poster (`public/assets/images/*.webp`, imported at the top of the file). Set `client: true` for client work with private code, and `repo` for a public GitHub link.

**Change contact details or socials.** `contactEmail` and `socialLinks` in `src/utils/index.ts` feed the footer, the side menu and the structured data.

## Configuration

| Variable               | Default                                  | Used for                                       |
| ---------------------- | ---------------------------------------- | ---------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | `https://portfolio3-0-gold.vercel.app`   | Canonical URLs, link previews, sitemap, RSS    |

Set it when the site moves to a custom domain.

## Project docs

- [ARCHITECTURE.md](ARCHITECTURE.md): how the app is put together, section by section, plus the upgrade guide.
- [DESIGN_PLAN.md](DESIGN_PLAN.md): the design direction and the decisions behind each change.
