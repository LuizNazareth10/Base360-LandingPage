# Base360 — World-class Landing Page

> **Every conversation, every channel, every lead — in one system.**

A premium, high-conversion landing page for **Base360**, an AI-native platform that unifies
every social comment, DM, and channel into one system, automates the work with AI agents,
and turns each conversation into a tracked lead.

This repository contains the **fully implemented, production-ready landing page** (not a static
mockup) — built with Next.js, TypeScript, Tailwind CSS v4 and Framer Motion.

<p align="center">
  <img src="docs/screenshots/preview-hero.png" alt="Base360 hero section" width="100%" />
</p>

---

## Table of contents

1. [Live preview / screenshots](#screenshots)
2. [Quick start (run it in 3 steps)](#quick-start)
3. [High-level overview](#high-level-overview)
4. [Low-level overview (architecture)](#low-level-overview)
5. [Design system](#design-system)
6. [How the brief is fully covered](#requirements-coverage)
7. [The hero example — the story the page tells](#hero-example)
8. [Project structure](#project-structure)
9. [Accessibility, performance & responsiveness](#quality)
10. [Loom video walkthrough script](#video-script)

---

<a name="screenshots"></a>
## 1. Screenshots

| Section | Preview |
| --- | --- |
| Hero — the "360" orbital system | ![hero](docs/screenshots/preview-hero.png) |
| The problem — scattered channels | ![problem](docs/screenshots/preview-problem.png) |
| Four pillars — what Base360 does | ![pillars](docs/screenshots/preview-pillars.png) |
| The hero example — interactive journey | ![story](docs/screenshots/preview-story.png) |
| Every channel | ![channels](docs/screenshots/preview-channels.png) |
| Impact + testimonial | ![results](docs/screenshots/preview-results.png) |
| Final CTA | ![cta](docs/screenshots/preview-cta.png) |
| Mobile | <img src="docs/screenshots/preview-mobile.png" width="280" /> |

---

<a name="quick-start"></a>
## 2. Quick start

**Prerequisites:** Node.js 18.18+ (tested on Node 24). npm comes bundled.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the URL printed in the terminal (usually http://localhost:3000)
```

### Production build

```bash
npm run build   # compile & type-check
npm run start   # serve the optimized build (http://localhost:3000)
```

That's it — no environment variables, no database, no external services required.

---

<a name="high-level-overview"></a>
## 3. High-level overview

Base360's core promise is **unification**: one system for every conversation. The entire page
is designed around that single idea and is engineered to produce an immediate **"wow"** and
drive conversions.

The narrative funnel, top to bottom:

1. **Hero** — states the promise and visualises "360": every channel orbiting *one system*.
2. **The problem** — makes the pain visceral (messages scattered everywhere, leads slipping).
3. **The four pillars** — what Base360 does: unified inbox · AI agents · CRM · marketing.
4. **The hero example** — the centrepiece: one TikTok comment handled end-to-end by AI,
   told as an **interactive, auto-playing 6-step journey** inside a phone.
5. **Every channel** — proof of breadth + a "2-minute setup" reassurance.
6. **The impact** — animated result metrics and a customer testimonial (social proof).
7. **Final CTA** — a bold, single-minded conversion block.

Every section reinforces the same message and repeatedly offers a clear path to convert
("Start free" / "Get started" / "Book a demo").

---

<a name="low-level-overview"></a>
## 4. Low-level overview (architecture)

**Stack**

| Concern | Choice | Why |
| --- | --- | --- |
| Framework | **Next.js 15 (App Router)** | Fast, SEO-friendly SSR/SSG, industry standard |
| Language | **TypeScript** | Type safety and maintainability |
| Styling | **Tailwind CSS v4** | Token-driven design system, zero-runtime CSS |
| Animation | **Framer Motion** | Declarative, performant, orchestrated motion |
| Icons | **lucide-react** + hand-built brand glyphs | Crisp, consistent, single-color icons |
| Fonts | **Space Grotesk** (display) + **Inter** (body) via `next/font` | Premium, modern, self-hosted, no layout shift |

**Rendering model** — the page is statically prerendered (`○ (Static)`). All interactivity
(nav, the interactive journey, scroll reveals, count-up stats) lives in isolated Client
Components, so the shell is fast and the JS payload is small (~160 kB First Load JS).

**Component composition** — `app/page.tsx` composes independent, self-contained section
components. Shared primitives (`Container`, `SectionTag`, `GradientButton`, `Reveal`) live in
`components/ui.tsx` to keep spacing, motion and styling consistent everywhere.

**Motion strategy**
- `Reveal` — a reusable fade-and-rise wrapper driven by `whileInView` (fires once).
- The **hero example** uses an `IntersectionObserver` + timed state machine to auto-advance
  through 6 steps, pausing on hover and while off-screen; each step swaps a bespoke phone
  screen with `AnimatePresence`.
- Result metrics count up with `useMotionValue` + `animate` when scrolled into view.
- All motion respects `prefers-reduced-motion`.

---

<a name="design-system"></a>
## 5. Design system

Defined once in `app/globals.css` via Tailwind v4 `@theme` tokens:

- **Canvas** — deep "ink" near-black (`#06070d`) with layered surfaces for depth.
- **Signature gradient** — violet `#8b5cff` → cyan `#22d3ee`, used sparingly for emphasis
  (the "360", key words, primary CTAs). This *is* the brand's visual signature: two channels
  merging into one.
- **Accents** — emerald for success/leads, amber for warnings/voice, blue/pink for channels.
- **Typography** — tight, confident display headings; calm, readable body copy.
- **Texture** — fine grids, dot fields, radial glows and subtle glass, all masked so they
  never compete with the content. Minimalist, but with craft.

Reusable helper classes: `.gradient-text`, `.brand-gradient`, `.glass`, `.ring-glow`,
`.bg-grid`, `.bg-dots`, `.mask-fade-b`, `.mask-radial`.

---

<a name="requirements-coverage"></a>
## 6. How the brief is fully covered

**Positioning line** — *"Every conversation, every channel, every lead — in one system."*
is the H1 of the hero.

**What Base360 does (the four things)** — each is a dedicated, visual pillar card:

| Brief | Where |
| --- | --- |
| ① One unified inbox — every comment, DM & channel | Pillar 01, with a live mini multi-channel inbox |
| ② AI agents that do the work | Pillar 02, with an agent task checklist |
| ③ A built-in CRM for sales | Pillar 03, with a lead-intent score + hand-off |
| ④ Marketing & subscribers | Pillar 04, with sign-ups / open / click metrics |

**The problem we solve** — the "problem" section quotes the brief almost verbatim and
dramatises it with a board of scattered, unanswered messages across every channel.

**The hero example (build the page around this)** — implemented as the interactive
centrepiece. All six steps are shown *exactly* as described:

1. Customer comments on a TikTok post — *"how much is this?"*
2. AI replies to the comment publicly, then slides into DMs
3. In the DM, the AI explains the offering and answers questions
4. The contact is added to the CRM as a high-intent lead
5. The AI places a call with an AI voice
6. They're enrolled into marketing emails and nurtured until they buy

…ending on the intended feeling: *a single comment that would normally be missed becomes a
closed customer — automatically, with no one lifting a finger.*

**Channels named in the brief** — Meta, TikTok, Instagram, WhatsApp, SMS, phone calls, email
(+ website capture) all appear in the hero orbit and the channels grid.

**Wow + conversion** — the orbital hero, the animated interactive journey and the count-up
impact metrics create the "wow"; repeated, unmissable CTAs maximise conversion.

**`base360.ai` / tagline** — reinforced in the footer: *"One system for every conversation."*

---

<a name="hero-example"></a>
## 7. The hero example

This is the emotional core of the page and is intentionally the most crafted component
(`components/HeroStory.tsx`). It auto-plays through the six steps with a synced progress bar,
lets visitors click any step, pauses on hover, and renders a unique, on-brand phone screen for
each stage — from the TikTok comment all the way to *"Deal closed — $89. From one comment.
No one lifted a finger."*

---

<a name="project-structure"></a>
## 8. Project structure

```
.
├── app/
│   ├── globals.css        # Design system: tokens, helpers, keyframes
│   ├── layout.tsx         # Fonts, metadata/SEO, root shell
│   └── page.tsx           # Composes all sections
├── components/
│   ├── ui.tsx             # Container, SectionTag, buttons, Reveal
│   ├── Logo.tsx           # Base360 "orbit" logo
│   ├── BrandIcons.tsx     # Instagram / TikTok / WhatsApp / Meta / SMS glyphs
│   ├── Nav.tsx            # Sticky glass nav + mobile menu
│   ├── Hero.tsx           # Hero section
│   ├── OrbitVisual.tsx    # The "360" orbital channels visual
│   ├── Problem.tsx        # The problem (scattered channels)
│   ├── Pillars.tsx        # The four pillars (bento grid)
│   ├── HeroStory.tsx      # ★ Interactive 6-step hero example
│   ├── Channels.tsx       # Every channel + setup reassurance
│   ├── Results.tsx        # Count-up impact metrics + testimonial
│   ├── FinalCTA.tsx       # Conversion block
│   └── Footer.tsx         # Footer
└── docs/screenshots/      # Section previews used in this README
```

---

<a name="quality"></a>
## 9. Accessibility, performance & responsiveness

- **Responsive** from ~360px phones to large desktops; verified layout has zero horizontal
  overflow on mobile (a dedicated mobile menu replaces the desktop nav).
- **Accessible** — semantic landmarks, `aria-label`s on icon buttons, keyboard-focusable
  controls, honours `prefers-reduced-motion`.
- **Performance** — static prerender, self-hosted fonts with `display: swap`, small JS
  footprint, GPU-friendly transforms.
- **SEO** — descriptive `<title>`, meta description, keywords and Open Graph tags in
  `app/layout.tsx`.

---

<a name="video-script"></a>
## 10. Loom video walkthrough script

A full, timed ~5-minute script for recording the Loom is in **[`VIDEO_SCRIPT.md`](VIDEO_SCRIPT.md)**.
