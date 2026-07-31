# Maryam Fatima — Portfolio (React + TypeScript + Tailwind)

A React rewrite of the original static `simple-portfoliio` site. The design —
emerald-on-near-black, `Space Grotesk` / `Manrope` / `JetBrains Mono`, the
particle constellation, the custom cursor, the typewriter role line — is
preserved 1:1; only the implementation changed.

## Stack

- **React 19** + **TypeScript** (strict)
- **Vite 8**
- **Tailwind CSS v4** — configured in CSS via `@theme`, no `tailwind.config.js`

## Commands

```bash
npm install
npm run dev        # dev server
npm run build      # tsc -b && vite build
npm run typecheck  # types only
npm run preview    # serve the production build
npm run lint       # oxlint
```

## Project layout

```
src/
├─ components/
│  ├─ effects/      CustomCursor, ParticleField, HeroSymbols
│  ├─ layout/       TopBar, Footer
│  ├─ sections/     one file per page section
│  │  ├─ about/         CodeCard, EducationCard
│  │  ├─ certificates/  CertificateCard
│  │  ├─ contact/       ContactDetails, ContactForm
│  │  ├─ experience/    TimelineItem
│  │  ├─ projects/      ProjectCard
│  │  └─ skills/        SkillClusterCard
│  └─ ui/           Button, Field, Icon, Modal, ProfilePhoto, Reveal,
│                   RichText, SectionHead, ShotFrame, SocialRail
├─ data/site.ts     all copy, links and project/skill lists
├─ hooks/           useInView, useTypewriter, useScrollSpy,
│                   useScrolled, useLockBodyScroll, useContactForm
├─ lib/             cn, pointer, scrollToSection
├─ types/           shared interfaces
└─ index.css        design tokens (@theme), base layer, keyframes
```

**To edit content, only `src/data/site.ts` needs touching** — components read
everything from it.

## Design tokens

The original CSS variables map onto Tailwind colours in `src/index.css`:

| Original           | Tailwind class base |
| ------------------ | ------------------- |
| `--bg`             | `base`              |
| `--bg-soft`        | `soft`              |
| `--panel`          | `panel`             |
| `--line`           | `line`              |
| `--emerald`        | `brand`             |
| `--emerald-bright` | `brand-bright`      |
| `--emerald-deep`   | `brand-deep`        |
| `--text`           | `ink`               |
| `--muted`          | `muted`             |
| `--muted-dim`      | `dim`               |

So `background: var(--panel)` becomes `bg-panel`, and so on.

## Assets

Everything lives in `public/` and is referenced from `src/data/site.ts`:

```
public/
├─ favicon.svg
├─ maryam.png                  → profile.photo
├─ Maryam-Fatima-Resume.pdf    → profile.resumeUrl
├─ certificates/               → Certificate.shot
└─ projects/                   → Project.shot
```


## Notes on behaviour

- **Smooth scrolling** is handled in `lib/scrollToSection.ts` rather than by
  `href="#id"` or CSS `scroll-behavior`. It runs its own requestAnimationFrame
  tween, because browsers complete `behavior: 'smooth'` instantly when the OS
  has animations turned off. Targets land clear of the fixed top bar, and any
  manual scroll input cancels the tween. Under `prefers-reduced-motion` the
  animation is shortened (750ms → 300ms) rather than dropped.
  There is deliberately **no** `scroll-behavior: smooth` in `index.css` — it
  would fight the tween.
- **The top bar** is transparent over the hero and fades to a blurred, solid
  surface once the page scrolls.
- **The contact form** has no backend; a valid submission opens the visitor's
  mail client with a prefilled `mailto:` — same as the original site.
- `<html>` is the only scroll container. Do not add `height: 100%` +
  `overflow-x: hidden` to `<body>` as well: that makes the body a second
  scroller, which pins `window.scrollY` at 0 and silently breaks the
  scroll-spy, the sticky-bar state and smooth scrolling.
