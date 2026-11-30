# FusionFad — guide for agents and developers

Read this before you change any UI. FusionFad should read like the work of a senior
fashion-editorial designer. It must never look like a generated template.

## What FusionFad is

- **"The doctor for clothing brands."** Brand building, sales, and Shopify, Wix or custom
  stores for vintage resellers, wholesalers, retailers and independent labels.
- **The Board:** a free visual board where sellers post their work (images and video) and
  every post links back to the seller and their shop.
- **The Journal:** editorial stories for the same audience.

Stack: Next.js (App Router), React 19, Tailwind CSS v4, GSAP (SplitText, ScrollTrigger),
Motion, Lenis smooth scroll, Firebase Auth, MongoDB, Cloudflare R2.

## Design direction

The site follows fashion-house and magazine websites, not SaaS landing pages.

- **Reference sites:** SSENSE, COS, Arket, Acne Studios, The Row, Jacquemus, Our Legacy;
  editorial titles like 032c, System and Highsnobiety.
- **What to take from them:** large photography, a strict grid, a lot of white space,
  one typeface, black on white, and slow, deliberate motion.
- **Market, globally:**
  - **Discovery boards:** Pinterest, Cosmos, Savee, Are.na
  - **Resale marketplaces:** Depop, Vinted, Grailed, Vestiaire Collective, The RealReal
  - **Fashion search:** Lyst
  - **Fashion e-commerce agencies:** for the services side
- **How we differ:** we are fashion-only and the source is always attached. Our design has
  to look calmer and more editorial than all of them.

## Hard rules: what makes a page look AI-made

Do not add any of these:

- Gradients on text, buttons or backgrounds. Glows, blurs, glassmorphism, coloured shadows.
- Accent colours. The palette is ink, paper and greys only. Colour comes from the photographs.
- Additional font families, serif or italic "elegance" accents, or emoji.
- Badge or pill labels above headings ("✨ New", "Trusted by…", "AI-powered").
  The single `sh-label` per section is the only eyebrow.
- Icon-plus-title-plus-text feature card grids, stat counters ("10k+ users"), fake
  testimonials or logo walls.
- Filler copy. Every line must say something specific. Short sentences. No exclamation marks.
  No "unlock", "elevate", "seamless", "revolutionize" or "empower".
- Rounded cards with drop shadows. Corners are square. Only buttons are pills.
- Hover lift, scale or bounce on buttons. Buttons stay still. Text links get an underline
  that draws in (`.ulink`).
- Centred hero copy over a stock gradient.

## Type: one family, one scale

- **Family:** Google Sans Flex, a variable font. Use `font-display` for headings and
  `font-text` for everything else (it's the default). No other families.
- **Weights:** `font-normal` (400) for body, `font-ui` (450) for UI, nav and labels,
  `font-head` (500) for headings. Never use bold (700).
- **Sizes:** use only the Tailwind sizes below. The default Tailwind scale (`text-lg`,
  `text-2xl`…) is turned off on purpose.

| Utility | Size (375px → 1440px) | Use for |
|---|---|---|
| `text-xs` | 12px | captions, meta, numbering |
| `text-sm` | 13 → 14px | UI, nav, labels, buttons, short supporting copy |
| `text-body` | 15 → 16px | body copy |
| `text-lead` | 17 → 20px | intro paragraphs |
| `text-h3` | 18 → 24px | card / list-item titles |
| `text-h2` | 24 → 36px | sub-headlines |
| `text-title` | 28 → 52px | section titles |
| `text-h1` | 34 → 64px | page heads |
| `text-quote` | 22 → 36px | pull quotes |
| `text-statement` | 36 → 112px | home opening statement |
| `text-band` | 40 → 96px | full-width band |

Headings use tight tracking and leading. Use these pairings:

| Size | Leading | Tracking |
|---|---|---|
| `text-title` | `leading-[1.04]` | `tracking-[-.03em]` |
| `text-h2` | `leading-[1.08]` | `tracking-[-.025em]` |
| `text-h3` | `leading-[1.2]` | `tracking-[-.015em]` |

Body and UI text use normal tracking with `leading-[1.5]`–`leading-[1.6]`.

- Keep paragraphs to roughly 34–40ch (`max-w-[36ch]`).
- The hero tagline, tags and footer line match the navbar: `text-sm font-ui`, white with
  `mix-blend-mode: difference`.

## Colour

| Utility | Value | Use for |
|---|---|---|
| `ink` | #0b0b0b | text, primary button, strong rules |
| `ink-2` | #4b4b4b | secondary text |
| `muted` | #8f8f8f | meta, numbering |
| `line` | 10% black | hairlines |
| `line-inv` | 16% white | hairlines on dark |
| `tint` | #f3f3f1 | image placeholders |
| `paper` | #fff | page background |

Example classes: `text-ink`, `text-ink-2`, `border-line`, `bg-tint`, `bg-paper`.

## Layout

- **Grid:** one 12-column grid everywhere. `g12` gives the 12 columns, the page margin
  (`px-pad`) and the gutter (`gap-x-gutter`).
- **Section header:** every section starts with the same header so edges line up down the page.

  ```tsx
  <header className="sh g12">
    <p className="sh-label">Label</p>
    <h2 className="sh-title display">Title</h2>
    <p className="sh-aside">One supporting line.</p>
  </header>
  ```

  `sh-label` spans columns 1–3, `sh-title` columns 4–9 and `sh-aside` columns 10–12.
- **Spacing:**
  - `py-section` between sections (the `.section` class does this).
  - `mt-head-gap` from a section header to its content.
  - Otherwise use multiples of 4px.
- **Breakpoints:** `tablet:` (≤1024px) and `phone:` (≤720px). They match the media queries in
  `globals.css`. Don't mix in `md:`/`lg:` or arbitrary `max-[760px]:` values.
- **Imagery:** use `Media` for every image and video. Corners are square, with `bg-tint`
  behind images while they load.

## Styling: Tailwind first

- Write new styles as **inline Tailwind**, using the tokens above. Use arbitrary values
  (`h-[clamp(480px,48vw,720px)]`) only for one-off measurements, never for colours or font sizes.
- `app/globals.css` keeps only shared primitives: the tokens, the reset, `g12`, the
  `sh-*` header, `btn`, `ulink`, header, preloader and transitions. It also keeps
  styles that GSAP targets by class (the hero, statement and band).
  - Don't add section-specific classes there.
  - When you rework a section, move its CSS inline and delete the old rules.
- Everything in `globals.css` sits inside `@layer components`, so inline utilities always win.
  Keep new rules inside that layer. Rules outside a layer override Tailwind and break it.
- **Buttons:** `btn` (outline) or `btn solid` (filled). Don't restyle buttons per section.

## Motion

- **Library:** GSAP for anything tied to scroll or text. `Reveal` gives masked line reveals
  for headings.
- **Easing:** `expo` or `ease-brand` (`cubic-bezier(.76,0,.24,1)`).
- **Durations:** 0.8–1.6s. Motion should feel deliberate, never bouncy.
- **Reduced motion:** always respect `prefers-reduced-motion`.
