# Portfolio 2027: Design Level-Up Plan

**Goal:** a site that loads fast, moves cleanly, and presents me as a **product engineer who ships**. The products are the selling point; the tech stack is how I built them.

---

## 1. Where the site stands today

### What's already good (keep it)
- A distinct identity: warm off-white/charcoal palette, film grain, League Gothic display type, oversized headings.
- Craft touches: magnetic buttons, letter-by-letter reveals, the multilingual preloader.
- An "Engineering Logs" blog that already shows depth of thinking.

### Why it feels slow (measured)

| # | Problem | Evidence | Impact |
|---|---------|----------|--------|
| 1 | **Huge project images, all loaded at once** | `project4.svg` 19 MB, `project2.svg` 9.4 MB (raster images embedded inside SVG), `project3.png` 2.9 MB, `project1.png` 1.5 MB. All marked `priority`, and SVGs skip Next's image optimizer | **~33 MB** downloaded for 4 thumbnails. This is the biggest cause. |
| 2 | **A fixed 2.7–3.3s preloader** | `setTimeout` in `page.tsx`. Not tied to real loading | Every visit waits 3s before seeing any content. Bad for LCP and for recruiters who give a site about 5 seconds. |
| 3 | **Nothing below the hero exists until the preloader ends** | All sections are `dynamic(..., { ssr: false })` and mounted after `isLoading=false` | Content loads in a waterfall after the wait, so it appears late. Search engines see an almost empty page. |
| 4 | **Full-screen SVG noise filter** | `body::before { filter: url(#grainy) }` (feTurbulence) on a fixed layer | The browser repaints a full-screen filter. This is a common cause of janky scrolling, especially on laptops and phones. |
| 5 | **The whole GSAP plugin bundle** | `import { ScrollTrigger } from 'gsap/all'` in 7 files | Ships every GSAP plugin instead of one. |
| 6 | **Three animation systems** | GSAP + framer-motion + Lenis, plus Lenis created 2–3 times and never destroyed | Extra JS, competing animation loops, memory leaks between pages. |
| 7 | **Render-blocking font** | Google Fonts `@import` in `globals.css` | Delays first paint. |
| 8 | **Many ScrollTriggers** | Every heading is split into letter spans and some animate with `scrub` | Hundreds of tweened nodes. Smooth on a fast Mac, not on a mid-range phone. |

### The GIF problem (important before you start uploading)

Your `PolishPromo.gif` is **30 MB** (1920×1080, 30s). I converted it as a test:

| Format | Size |
|--------|------|
| GIF (current) | 30 MB |
| MP4 (H.264, 1280px, no audio) | **765 KB** |

**Rule: never ship GIFs on the site.** Upload the GIF or original video to Cloudinary and let it serve video:

```
https://res.cloudinary.com/<cloud>/video/upload/f_auto,q_auto,w_1280/<id>      ← auto-picks MP4/WebM/AV1
https://res.cloudinary.com/<cloud>/video/upload/so_0,f_auto,q_auto,w_1280/<id>.jpg  ← poster frame
```

Then render it as a muted, looping video that only plays when on screen:

```tsx
<video muted loop playsInline preload="none" poster={posterUrl}>
  <source src={videoUrl} />
</video>
```

Use an `IntersectionObserver` to `play()` when it enters view and `pause()` when it leaves. Respect `prefers-reduced-motion` by showing only the poster.

---

## 2. Positioning: "product engineer", not "knows React"

Current copy sells skills ("React JS, Node JS, MongoDB", "Results-driven software engineer…"). In 2027, with AI writing much of the code, **anyone can list a stack**. What stands out:

1. **I ship real products.** Polish is a released Mac app (v1.0.5, distributed as a DMG). That's worth more than four tutorial-style projects.
2. **I think in problems and outcomes.** Each project answers: *what problem, for whom, what did I decide, what happened.*
3. **I use AI as leverage, deliberately.** Show the workflow (e.g. "promo video made with Claude", AI-assisted build), not as a gimmick but as proof I ship faster.
4. **I write about how things work.** The blog backs up the depth.

### Copy changes

| Section | Now | Direction |
|---------|-----|-----------|
| Hero | "HI! I'M ABINASH / CS ENGINEER" | One sharp line of positioning, e.g. **"I build products people actually use."** Sub-line: *Frontend engineer at Justdial by day. Shipping my own apps by night.* Plus a live "Now building: Polish →" chip. |
| What I do | 3 service cards (Web / API / App) | Replace with **"How I work"**: 3–4 principles (*Ship small, ship often* · *Performance is a feature* · *AI-accelerated, human-judged* · *Own it end to end*). Each comes with a concrete proof point. |
| Projects | 4 equal cards, image + tech icons | **Products**: Polish is the flagship, full width with video. Others are case-study cards with problem → role → outcome. Tech becomes small text tags, not the headline. Drop or archive weaker projects (Trivia quiz). |
| Experience | Short descriptions | Impact bullets with numbers where possible (users, perf gains, migrations shipped). |
| New: "Now" | – | A small block: what I'm building, learning, writing. Updated monthly. Signals momentum. |
| Blog | Separate page | Show the latest 2–3 posts on the home page too. |

---

## 3. Design direction

Keep the identity and make it **sharper, calmer, faster**.

- **Typography-led.** League Gothic for display, Overused Grotesk for body. Self-host League Gothic via `next/font` and drop the `@import`.
- **Fewer, bigger moments.** Instead of animating every heading letter, give each section one clear reveal. Motion should guide attention, not decorate.
- **Video as the hero of each project.** Product demos autoplay muted when in view, in a clean device or browser frame.
- **Grain stays, but cheaper.** Replace the live `feTurbulence` filter with a tiny pre-rendered noise PNG (~10–20 KB) tiled with `background-image`. It looks the same at near-zero cost.
- **Layout.** Bento-style project grid on desktop (flagship spans 2 columns), stacked on mobile. Generous whitespace and consistent spacing using the existing `clamp()` tokens.
- **Dark mode optional.** The blog is already dark. A unified theme toggle is a nice-to-have later, not a priority.

### Motion system (one set of rules)

| Use | Tool | Rule |
|-----|------|------|
| Smooth scroll | **Lenis** (`lenis` package), one instance in a root provider, synced to GSAP's ticker | Created once, destroyed on unmount |
| Scroll reveals, pinned sections, hero | **GSAP + ScrollTrigger** (`import { ScrollTrigger } from 'gsap/ScrollTrigger'`) | Animate only `transform` and `opacity`. Word-level splits for paragraphs, letter-level only for the hero title. |
| Mount/unmount (menu, toasts, route changes) | **motion** (formerly framer-motion), or the View Transitions API | Keep it if the menu needs it; otherwise remove it and save the bundle. |
| Accessibility | `prefers-reduced-motion` | All reveals become instant and videos show posters. |

Shared timings: durations of 0.4 / 0.6 / 0.9s and **one** easing curve (`[0.76, 0, 0.24, 1]` is already used, so standardize on it).

---

## 4. Performance plan

Target: **Lighthouse Performance ≥ 95 on mobile, LCP < 1.8s, CLS ≈ 0, JS < 150 KB gz on first load.**

1. **Media → Cloudinary.**
   - Images: `next/image` with a Cloudinary loader (or `remotePatterns` for `res.cloudinary.com`), `f_auto,q_auto`, a correct `sizes`, and `priority` only on the hero image.
   - Projects: video as described in section 1, `preload="none"`, poster images, play only in view.
   - Delete the 19 MB / 13 MB / 9 MB SVGs from `public/`.
2. **Kill the fake wait.** Show the preloader **once per session** (`sessionStorage`), cut it to about 1.2s, and render the page underneath it so content is ready when it lifts. Or replace it with a fast intro animation on the hero itself.
3. **Server-render the content.** Turn `page.tsx` into a **server component**. Each section becomes a server component with a small client "animator" wrapper. Remove `ssr: false`. The HTML arrives complete, which helps SEO, LCP and no-JS visitors.
4. **Cheaper grain.** Use a static noise texture instead of the SVG filter.
5. **Trim the JS.** Import GSAP plugins directly, use one Lenis, and drop framer-motion if it's no longer needed. Remove unused deps (`scss`, `@tailwindcss/typography`, `sharp`).
6. **Fonts.** Load both fonts through `next/font` with `display: swap`, and preload only the weights used above the fold.
7. **Measure.** Take a Lighthouse + WebPageTest baseline before starting, re-run after each phase, and keep Vercel Speed Insights on for real-user data.

---

## 5. Roadmap

### Phase 1: done (2026-12-16)

| Change | Result |
|--------|--------|
| Project images → 1200px WebP via `next/image` (static imports, `sizes`, blur placeholder, no `priority`) | **~33 MB → ~360 KB** source; served as AVIF (e.g. project4 at w=1080: 97 KB) |
| Deleted `project2 copy.svg`, `project2.svg`, `project4.svg`, `project1.png`, `project3.png` | Originals remain in git history |
| Live SVG `feTurbulence` grain → 8.5 KB tiled `noise.png` at 7% (visually matched side by side) | No full-screen filter repaint on scroll |
| Preloader 2.7–3.3s → **1.7s, once per session**. Section chunks prefetched during the intro. Header delay tied to the preloader | Returning visitors skip the wait |
| One app-wide Lenis (`lenis/react` `ReactLenis root`) synced to ScrollTrigger. Removed the 3 ad-hoc instances. Menu uses `lenis.stop()/start()` | No leaked instances or rAF loops |
| `gsap/all` → `gsap/ScrollTrigger` (7 files) | Only the plugin we use ships |
| League Gothic via `next/font/google` (self-hosted) | No render-blocking Google Fonts request |
| Removed deps `@studio-freight/lenis`, `scss`, `@tailwindcss/typography`. `sharp` pinned to ^0.34 (what Next expects) | |
| `next.config.mjs`: AVIF/WebP + `res.cloudinary.com` allowed for `next/image` | Ready for Cloudinary URLs |
| `.gitignore` fixed so new files in `public/assets` are committed | |
| Fixes: duplicate project id, Magnetic listener cleanup, stray tween-level `scrub` (GSAP warnings) | Zero console warnings |

Home page initial JS is 277 KB gzipped. Framer-motion + GSAP + React are the bulk, which Phase 2 targets.

### Phase 2: done (2026-12-16)

| Change | Result |
|--------|--------|
| `page.tsx` and every section are **server components**. Animation moved to client islands (`<Reveal>`, `HeroMotion`) | Full content in the prerendered HTML (SEO, link previews, no load waterfall) |
| `IntroProvider` context replaces prop drilling. The preloader is SSR'd so it covers the page before JS runs | No flash of unstyled content |
| Preloader exit rewritten in GSAP. Reviews `useInView` → `<Reveal each>`. Blog nav/entrances → CSS keyframes | **framer-motion off the critical path** (lazy-loaded with the side menu only) |
| zod (17 KB) replaced by a 10-line validator | One fewer dependency and no zod 4 migration |
| Blog list + post pages are server components | Post content no longer bundled into JS |
| `prefers-reduced-motion`: Reveal/Hero show final state, preloader skipped, Lenis native, global CSS rule | Accessible motion |
| Motion presets in one place (`components/motion/reveal.tsx`), CSS easing tokens in `globals.css` | Consistent motion |
| Fixes: blog card hover lift was blocked by GSAP's inline transform (now uses `translate`). `transition: all` removed. Footer clock was frozen at build time (now live, Asia/Kolkata). Contact button stuck loading on network error. `aria-expanded` now reflects the menu | |

**Initial JS (gzip):** home **277 → 230 KB**, `/blogs` 220 KB. The remaining bulk is React + Next runtime (~145 KB, fixed cost), GSAP + ScrollTrigger (~40 KB) and Lenis (8 KB).



| Phase | Scope | Outcome |
|-------|-------|---------|
| **0. Baseline** (½ day) | Lighthouse mobile/desktop scores and bundle size recorded here | Numbers to beat |
| **1. Speed fixes** (1–2 days) | Cloudinary images, delete huge SVGs, static grain, GSAP imports, single Lenis, preloader once per session, `next/font` for League Gothic | The biggest perceived speed win with no visual change |
| **2. Architecture** (2–3 days) | Server-component page, sections server-rendered, client animator wrappers, motion system + reduced-motion | Fast first paint, SEO, cleaner code |
| **3. Content & positioning** (2–3 days) | New hero copy, "How I work", "Now", impact-led experience, latest blog posts on the home page | The product-engineer story |
| **4. Products showcase** (2–3 days) | Polish flagship with video, case-study cards, Cloudinary videos for all projects, optional project detail pages (`/work/[slug]`, which could reuse velite like the blog) | Projects that sell themselves |
| **5. Polish** (1–2 days) | Route transitions (View Transitions), OG images per page, meta/SEO, final perf pass | Finished, shareable |

Do Phase 1 first. It's mostly deletions and config, it's low risk, and the site will feel noticeably faster before any redesign work starts.

---

## 6. Open decisions

- **Which projects stay?** Polish is the flagship. Keep JS Event-loop Sim and Network 3D (good "how things work" story that matches the blog). Archive or drop Trivia Quiz and LeetCode clone?
- **Project detail pages** (`/work/polish`) or cards only? Detail pages give room for the problem → decision → outcome story.
- **Keep framer-motion** for the side menu, or rebuild the menu with GSAP/CSS and drop the dependency?
- **Preloader:** keep a shortened version (it's part of the personality), or replace it with a hero intro?
