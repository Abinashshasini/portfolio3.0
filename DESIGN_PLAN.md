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

## 3. Design direction: "award-site craft, 2027 restraint"

The current site comes from the Awwwards-style personal portfolio school: an intro curtain, giant type, magnetic buttons, grain, dark panels sliding over light ones. That **feel** is the brand, so we keep it. What dates it is *how much* of it fires at once and *what* it's showcasing. The 2027 version keeps the craft and changes the subject to the product.

### 3.0 The reference: dennissnellenberg.com

*Studied 2026-12-16: page text of home, /work and /about, plus a hero screenshot.*

**Why it wins (principles to borrow):**
- **Restraint.** A flat mid-grey background, one portrait, one huge thin-weight name sliding as a marquee, white text. Very few elements, each one big.
- **Confident, short copy.** *"Helping brands to stand out in the digital era… No nonsense, always on the cutting edge."* One idea per line, no buzzword lists.
- **Credentials in one line.** "Awwwards International Jury '19–'26" carries more weight than a skills grid.
- **Work as a data table, not cards.** `/work` is a list with columns `Client · Location · Services · Year`, filter tabs with counts (`Development 11`), and "Archive 66". It reads like a studio ledger.
- **Studio details.** A "Located in the Netherlands" pill with a spinning globe, a live local-time footer, "Version 2022 © Edition", "© Code by Dennis". Small touches that make it feel like a living product.
- **Motion lives in transitions.** A greeting loader between pages, a curved menu, and magnetic buttons, in service of navigation rather than decoration.

**How close the current site is (honest read):**

| Element | Dennis | Current site | Verdict |
|---------|--------|--------------|---------|
| Greeting preloader | Hello, Bonjour, स्वागत हे, Ciao, Olá, おい, Hallå, Guten tag, Hallo | Hello, नमस्ते, ನಮಸ್ಕಾರ, హలో, வணக்கம், Bonjour, Ciao, Olà, やあ, Hallå, ନମସ୍କାର | **Near-identical concept and half the same words.** This is the single most recognizable Snellenberg signature (it's widely recreated from tutorials), so anyone who knows Awwwards will spot it in 2 seconds. |
| Curved side menu with "Navigation" / "Socials" groups | yes | yes, same groupings | Recognizable. |
| Magnetic buttons, live local time in footer | yes | yes | Generic technique, fine to keep. |
| Hero | portrait + giant thin name marquee on grey | League Gothic statement on warm stone + grain | **Already yours.** Different type, palette and texture. |
| Work | data-table list | cards with mockups | Different (and the plan moves further away). |

**Direction:** keep the *principles* (restraint, short confident copy, ledger-style work list, studio details, motion in transitions) and make each *signature* unmistakably Abinash:

1. **Preloader → a personal greeting.** You already have the best part: Indian scripts. Drop the European/Japanese words that overlap with Dennis's list and make it a journey across Indian languages that **lands on Odia `ନମସ୍କାର`** (home), then resolves into your mark. Same craft, your story.
2. **Work list → a product ledger.** Borrow the table idea but with product-engineer columns in the mono face: `Product · Role · Stack · Status · Year`. Status is a live chip in the signal colour (`● Live`, `v1.0.5`, `Archived`). Polish is pinned above it with video (3.3).
3. **Credential line → shipped proof.** One line under the hero, e.g. *"Frontend at Justdial (India's local search) · Shipped Polish for macOS · Writing Engineering Logs"*.
4. **Studio details → engineer details.** Instead of "Version 2022 Edition", a footer build stamp: `v3.0 · built <date> · <short commit sha> · Next 16`, read at build time. Keep the live Bangalore clock. Add a "Based in Bangalore, India" pill, styled your way (stone + grain, not the black pill + globe).
5. **Menu:** keep the curved slide, but restyle it in the stone palette with the mono labels, so it reads as a sibling of your site rather than a copy of his.

### 3.1 Keep: the signature moves (they're what makes it feel premium)

| Signature | Where it is today | 2027 treatment |
|-----------|-------------------|----------------|
| Greeting curtain with curved exit | `preloader` | **Keep the technique, change the words** (3.0): Indian languages landing on Odia. Already 1.7s and once per session. |
| Giant condensed display type (League Gothic) | hero | **Keep and push.** The hero line becomes a full-bleed statement, not a name + title. |
| Grain over a warm stone palette | `globals.css` | **Removed (2026-12-16)** at Abinash's call: flat colour lets the signal orange and the dark panels read cleaner. The light surface is now pure white. |
| Dark rounded panels sliding over the light page | about, more-about-me | **Keep.** Use the light/dark rhythm deliberately: light = story, dark = work. |
| Magnetic buttons and links | `Magnetic` | **Keep, but fewer.** Primary CTAs and socials only, not every nav item. |
| Parenthetical labels `( SERVICES )` and `/` heading terminators | headings | **Keep.** A strong typographic signature that costs nothing. |
| Curved side menu | `menu` | **Keep the motion, restyle it** in the stone palette with mono labels (3.0). |

### 3.2 Retire: what reads as 2021–2023 now

| Dated pattern | Why it dates the site | Replace with |
|---------------|-----------------------|--------------|
| **Every heading animates letter-by-letter** | It was the Awwwards default for years. Repeated 6 times it feels like a template and slows reading. | Letter reveal **only on the hero line**. Section headings use a single **mask/clip reveal** (the whole line wipes up as one). Paragraphs use word reveals, sparingly. |
| Stock-mockup project thumbnails (desert wallpaper + browser screenshot) | Looks like a Dribbble shot, not a shipped product. | **Real product video** in a minimal frame, autoplaying in view (section 1, GIF → video). |
| "Services" cards with giant `01.` `02.` numerals | Agency language ("I design seamless…"). You're not selling services. | **"How I work"** principles, each with a proof point (section 2). |
| Orbiting tech-icon cluster | Skills-as-logos is the least differentiating thing on a 2027 portfolio. | A single **mono-type stack line** per project (e.g. `next.js · r3f · webgl`). |
| Equal-weight 2×2 project grid | Treats a toy quiz app the same as a shipped Mac app. | **Bento**: flagship full width, others sized by importance. |

### 3.3 Add: what makes it feel 2027

1. **Variable-font kinetic type.** `OverusedGrotesk-VF.woff2` is already in `public/assets/fonts` but unused. Animate its weight axis on scroll and hover (e.g. headings go Light → Bold as they enter, nav items thicken on hover). It's subtle and modern. *Checked: the VF has a continuous weight axis from Light to Black, and the single 83 KB file replaces the 4 static weights loaded today (156 KB), so it is also a speed win.*
2. **A mono accent face** (e.g. Geist Mono or JetBrains Mono via `next/font`) for metadata: dates, stacks, status, version numbers, blog read times. It ties the portfolio and "Engineering Logs" together with an engineer's voice. Three faces total: display (League Gothic), text (Overused Grotesk), data (mono).
3. **One signal colour.** The palette is all stone/charcoal today. Add one accent used *only* for "live" things: the Now-building chip, the playing-video indicator, link underlines. A signal orange (`#FF5B1F`-ish) or acid lime works on both the light and dark panels. Used in fewer than 1% of pixels, which is why it'll pop.
4. **Product-first motion.** The big moments move to the work:
   - **Flagship pin:** the Polish section pins while the demo video scales from card to near full-screen as you scroll, then releases.
   - **Media mask reveals:** project videos enter through a rounded clip-path that opens up, instead of fading.
   - **Contextual cursor:** over a project, the cursor becomes a small "▶ Play" / "View" pill. It's a classic award-site detail, done small.
5. **Live signals** that prove momentum: a "● Now building: Polish v1.0.5" chip in the hero (version read from your data, pulse dot in the signal colour), latest blog post title in the footer, and the live Bangalore clock (exists).
6. **Native platform features** where they're ready:
   - **View Transitions** between the home project card and a `/work/[slug]` case study, so the video morphs into the page header.
   - **CSS scroll-driven animations** (`animation-timeline: view()`) for simple reveals as progressive enhancement. Fewer GSAP triggers, smoother on low-end phones.
7. **Case-study pages** (`/work/polish`) in the same editorial style as the blog: problem → decisions → what shipped → what I learned, with the video up top. This is where "product-focused attitude" becomes visible.

### 3.4 Page flow (new)

```
[Curtain: Hello / नमस्ते / …]                                light
HERO          "I BUILD PRODUCTS PEOPLE USE."  (League Gothic, full bleed, letter reveal)
              sub-line + ● Now building: Polish v1.0.5 →  (mono chip, signal dot)
HOW I WORK    4 principles · one-line proof each               dark panel slides over
SELECTED WORK Polish (pinned, video scales up) → bento of 2–3 others   dark
NOW           building / learning / writing (mono, small)       light
EXPERIENCE    Justdial, Thinkzone · impact bullets              light
ENGINEERING LOGS  latest 3 posts → /blogs                       dark panel
WORDS         reviews                                           light
CONTACT       "HAVE SOMETHING IN MIND /" · form · socials · live clock   dark
```

The light/dark alternation keeps the slide-over-panel signature, and every dark panel is "work".

### 3.5 Guardrails

- **One hero moment per section.** If two things animate at once, cut one.
- **Motion budget:** fewer than ~15 ScrollTriggers on the page (it's around 20 today, plus the letter-span count drops a lot).
- **Video:** `preload="none"`, poster frames, play only in view, under 1.5 MB each (section 1).
- **Everything degrades** under reduced motion (already wired in Phase 2).
- **Inspired by, not copied:** keep the *techniques* of the reference site (curtain, magnetic, slide-over panels), but the content, copy, accent colour and layout of the work section should be unmistakably yours.

### 3.6 Motion system (implemented in Phase 2)

| Use | Tool | Rule |
|-----|------|------|
| Smooth scroll | **Lenis** (`lenis` package), one instance in a root provider, synced to GSAP's ticker | Created once, destroyed on unmount |
| Scroll reveals, pinned sections, hero | **GSAP + ScrollTrigger** via `<Reveal>` presets (`components/motion/reveal.tsx`) | Animate only `transform`, `opacity`, `clip-path` and the font weight axis. Phase 3 adds a `mask` (line wipe) preset and retires `letters` on section headings. |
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

### Phase 3: in progress (2026-12-16)

**Decided:** accent = **signal orange `#ff4f00`** (warm family, matches the stone palette; used only for "live" dots). Old projects removed; real projects to be added later.

| Done | Notes |
|------|-------|
| Signal colour + Geist Mono data face | `--signal`, `.mono`, `.live-dot` in `globals.css`; mono via `next/font` |
| Preloader: Indian-language journey ending on Odia | Hello → नमस्ते → ನಮಸ್ಕಾರ → வணக்கம் → నమస్కారం → നമസ്കാരം → নমস্কার → નમસ્તે → ନମସ୍କାର (1.5s) |
| Hero: "I BUILD PRODUCTS / PEOPLE USE." + one-paragraph intro + `● now building · Polish v1.0.5 →` chip | Chip reads from the featured product |
| Selected Work: Polish video showcase (mask-expand reveal, plays only in view, reduced-motion = poster + controls) + product ledger | `productsData`: Polish, Engineering Logs, Portfolio v3 + 2 "lab" placeholder rows |
| Polish media | `polish.mp4` 765 KB (from the 30 MB GIF), poster 16 KB |
| Removed old project images and unused tech-icon SVGs | |
| What I do: 6 capability cards (mono index, icon tile, tag row); "AI-native products" card carries the signal border + `● now exploring` badge | Replaces the sticky Web/API/App service cards. Card-grid pattern borrowed from a peer's site, restyled to this palette |
| Experience: timeline (live dot on the current role, mono date pills, impact bullets) + sticky dark "at a glance" card (5+ yrs · 30% faster · 02 products live) | Dates and the 30% figure come from the site's own earlier copy (git history). Orbiting tech-icon SVG retired. Curtain reveal now pins by the top edge, so it works at any panel height |
| Hero rebuilt in the site's language: mono eyebrow + plain lede (no italics), dark "now building" card with the Polish poster, giant Grotesk headline pinned to the bottom (`(since 2021)` note like the section counts), mono meta strip with live Bangalore time | Blurry circle, blob logo, circle arrow and League Gothic headline retired. Header: `© Abinash Shasini` wordmark, signal-dot hover on nav, menu button always visible on phones. `navItems` now point at real ids |
| Grain overlay removed (home + blog) and `noise.png` deleted | Flat colour; orange and dark panels read cleaner |
| Light surface → pure white: `--bg-primary #ffffff`, `--bg-tertiary #f4f4f4` (neutral card fill); menu button now near-black with white bars | Replaces the warm stone `#e8e8e3`. Dark panels and signal orange carry the contrast |
| Polish de-emphasised: hero card now shows the **latest engineering log** (post count tile, title, date, read time; read from velite at build time); hero intro and the AI card no longer name Polish | Polish stays only in Selected Work. A new post updates the hero on the next build |
| Contact rebuilt: channel list (email with copy, call, resume, local time) + dark composer card ("new message · to Abinash", topic chips sent in the subject, numbered fields, inline errors, textarea + counter, ⌘/Ctrl+Enter, "Thanks, {name}." sent state); bottom bar with socials | Toast component deleted (also fixes its module-level interval) |
| Engineering Logs rewritten: 4 old posts replaced by 6 new ones (portfolio rebuild case study, AI coding agents, React 19, shipping small AI products, CSS that replaced JS, INP in practice), Aug–Dec 2026 | Grounded in real work and numbers; browser-support claims hedged. Newest post feeds the hero card |
| CueClarity added as the featured project (client lead-gen site: GA4 + GTM + Google Ads, WhatsApp-first). Poster-only until a video exists; Polish moved to the ledger | `TProduct` gains `client`, `highlights`, `ctaLabel`; featured block falls back to the poster when there's no `video`. "Own products live" stat excludes client work |
| Selected Work = three full showcases (CueClarity, Polish, JS Engine Visualizer), each with a motion-graphics video in one shared style; ledger and placeholder rows removed | Each media block opens on scroll (`mediaExpand`, per item) and its video plays only in view. Order = `productsData` order |
| Selected Work → stacked cards: each project is a card (copy left, video right) that pins and stacks over the previous one, which shrinks and dims | Three full-height showcases with three playing videos felt long and repetitive. Now only the top card's video plays; description and the 4th highlight moved off the card to keep it one screen tall |
| About me rebuilt: sticky portrait (greyscale, colour on hover), first-person intro, "how I work" (3 numbered principles), quick facts; "ALITTLE" typo and arrow icon gone | Keeps z-index 2 and the rounded bottom so the experience curtain still slides out from under it |
| Reviews restyled as quote cards: "Kind words /" heading, signal quote mark, index, author with role · company | Same heading pattern as the other sections. Stray dash in the second quote fixed |
| Side menu restyled: dark panel over a dimmed, blurred page; numbered links with a signal dot; email, local time and socials at the bottom | Escape and click-outside close it, focus moves in, `aria-controls` resolves. Socials no longer overflow. Email/socials now one shared list |
| `--text-muted: #6b6762` for secondary text on white (5.6:1); `--text-secondary` stays for dark panels | `#a29e9a` was tuned for the old stone surface and is ~2.6:1 on pure white |
| Link previews in the site's own look: League Gothic title + Geist Mono meta on near-black with a faint signal glow | Generated at build time for home, the blog index and every post |
| Blog title letter reveals moved from GSAP to CSS keyframes | They're the LCP element; on slow phones the JS version left the title blank until hydration |
| Styled 404 ("This page took a different route /") with a faded League Gothic 404 | Retired post URLs redirect to /blogs instead |

**Next in Phase 3:** a Now block, latest posts on home, footer build stamp, `mask` preset to retire letter reveals on section headings, and a motion-graphics pass for any new project.

## 6. Open decisions

- **Which projects stay?** Polish is the flagship. Keep JS Event-loop Sim and Network 3D (good "how things work" story that matches the blog). Archive or drop Trivia Quiz and LeetCode clone?
- **Project detail pages** (`/work/polish`) or cards only? Detail pages give room for the problem → decision → outcome story.
- **Keep framer-motion** for the side menu, or rebuild the menu with GSAP/CSS and drop the dependency?
- **Preloader:** keep a shortened version (it's part of the personality), or replace it with a hero intro?
