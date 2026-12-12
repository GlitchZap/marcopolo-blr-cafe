# Design system

Source of truth: `src/styles/global.css`. This page explains it.

## Concept: café by day, karaoke room by night

Sections alternate between **paper** (daytime: food, location, booking) and **ink** (night: karaoke, the map facade, the footer). The red comes from the red disc in Marcopolo's Instagram avatar. There are no purple gradients, neon, glass or glow. The cafe should read as a friendly room with a mic, not a club.

## Colour

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--paper` | #f3ece1 | Page background | |
| `--paper-2` | #e8ddcc | Placeholder photos, quiet panels | |
| `--ink` | #17120e | Text; night sections | 16:1 on paper |
| `--ink-2` | #241d18 | Night panels | |
| `--red` | #c42318 | Accent, primary buttons, booking section | 5.0:1 on paper |
| `--red-night` | #e8412f | Accent on ink | 4.6:1 on ink |
| `--muted` | #625850 | Secondary text | 5.9:1 on paper, 5.2:1 on paper-2 |
| `--muted-night` | #a89e94 | Secondary text on ink | 7.1:1 on ink |

All text pairs meet WCAG AA. A forced-colours mode falls back to system colours.

## Type

One family: **Archivo variable**, self-hosted. The width axis carries the hierarchy, so there is no second font to load.

| Class | Width | Weight | Size |
|---|---|---|---|
| `.display` | 62% (condensed) | 850 | `clamp(3.5rem, 2.7rem + 10.9vw, 12.5rem)`, tuned so "Then take" fits at 320px |
| `.h2` | 68% | 800 | `clamp(2.75rem, 1.4rem + 5vw, 6rem)` |
| `.h3` | 80% | 750 | `clamp(1.375rem, 1.15rem + 0.9vw, 1.875rem)` |
| `.lead` | 100% | 400 | `clamp(1.125rem, 1rem + 0.45vw, 1.375rem)`, max 34ch |
| `.label` | 115% (expanded) | 600 | 0.75rem, uppercase, tracked |

## Layout

- `--wrap` 82.5rem maximum, `--gutter` `clamp(1.25rem, 4vw, 3rem)`, `--section` `clamp(4.5rem, 10vw, 9rem)`.
- Each section opens with a `.kicker` row (label and rule line), then a 12-column grid.
- Square corners everywhere. There are no rounded pills; the only circle is the red disc from the logo.
- Photos use fixed ratios (4:5, 3:2, 1:1). Until real photos arrive, each slot shows a labelled placeholder with its subject and export size, so nothing fake is ever shown.
- Breakpoints: 960px (nav collapses to a dialog), 760px (mobile booking bar appears).

## Motion

- **One signature move: the lyric sweep.** The hero lines fill from muted to ink, left to right, like karaoke lyrics, in 0.8s each, staggered, and only once. It uses a hard-stop gradient with `background-clip: text`.
- Hover and focus changes use 0.2s colour transitions with `--ease: cubic-bezier(0.2, 0.7, 0.2, 1)`.
- `prefers-reduced-motion`: the sweep is removed and the text shows in its final state, and all transitions drop to 0.01ms.
- There is no parallax, scroll-jacking, cursor effects or counters.

## Components

| Component | File | Notes |
|---|---|---|
| Header and mobile nav | `Header.astro` | Native `<dialog>`; focus moves inside and returns to the menu button; Esc closes |
| Photo | `Photo.astro` | Real `<img>` with width, height and lazy loading, or a labelled placeholder |
| Booking composer | `Book.astro` and `lib/whatsapp.ts` | The fields build an editable WhatsApp message; manual edits are kept; it works as a plain link without JS |
| Map facade | `Location.astro` | No Google request until "Load the map" is tapped |
| Menu | `Menu.astro` and `data/menu.ts` | Pending state while empty; category nav, veg and non-veg marks and ₹ prices once filled |
| Buttons | `.btn-primary`, `.btn-ghost`, `.link` | Minimum height 44px |
