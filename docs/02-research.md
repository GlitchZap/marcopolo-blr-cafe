# Design research and component report

## Coverage, stated plainly

The brief asked for 20+ reference sites. **13 were inspected**, at **first-viewport level only** (homepage, one desktop screenshot each, 13 Dec 2026). Inner pages, mobile layouts and booking flows were **not** inspected. Four more were attempted but gave nothing usable:

| Attempted | Result |
|---|---|
| stjohnrestaurant.com | Blank behind a consent banner |
| thepermitroom.in | Domain expired |
| baolondon.com/karaoke | Rendered black |
| dishoom.com/menus/ | 404 |

## What was seen

| Site | Type | First viewport |
|---|---|---|
| Dishoom | Restaurant group | Black page, centred serif quote with a Hindi line above it, small uppercase nav, "Book a table" top right |
| The Bombay Canteen | Indian restaurant | Top bar with opening hours and "Book a table", centred logo, phone icon in the header |
| Lucky Voice | Karaoke bars | Neon wordmark over a photo of people singing; plain line "Private karaoke rooms and late-night cocktail bars in London"; pink "Book now"; cookie banner |
| Ronnie Scott's | Music venue | Dark red header; "Coming up at Ronnie Scott's" listings strip; cookie modal over the hero |
| Hawksmoor | Restaurant | Large "Welcome to Hawksmoor" over a food photo, location tabs below, "Book a table" top right, location and cookie modals |
| BAO | Restaurant group | Consent modal over the page; **Karaoke is a top-level nav item** next to Restaurants and Bookings |
| Flight Club | Social darts | Big condensed uppercase headline over a drinks photo, gold "Book now", cookie banner |
| Toit | Bengaluru brewpub | Full-bleed brewery footage, centred badge logo, "Reservations" in the header |
| Noble Rot | Restaurants and magazine | White page, hand-lettered logo, two plain sentences, three buttons including "Reserve a table" |
| Tartine | Bakery | Announcement bar, "Welcome to Tartine" in monospace, cookie banner |
| Blue Tokai | Coffee retail | E-commerce carousel and category row (retail rather than dining, so of limited use) |
| Big Mamma | Restaurant group | Full-bleed kitchen photo, serif headline, "Book a table", "Private hire" and "Gift vouchers" in the header |
| Puttshack | Bar and mini golf | Eyebrow "Bar. Dining. Indoor mini golf.", "Book now", cookie banner |

## What carried into the build

1. **Booking is always one tap away.** Ten of the 13 keep a booking button in the header. Marcopolo has "Book a table" in the header and, on mobile, a fixed bar with WhatsApp and Call.
2. **One plain line says what the place is.** The clearest examples are Lucky Voice, Puttshack and Noble Rot. Marcopolo's hero states "Karaoke café in Koramangala 5th Block" before any brand voice.
3. **Karaoke gets its own nav item and section**, as on BAO, because it sets the cafe apart.
4. **What to avoid:** Lucky Voice's neon pink and purple reads as nightlife. The brief wants a casual café, so the palette comes from Marcopolo's own red-disc avatar and the warm paper of its doodled walls, not from club lighting.
5. **Condensed display type** works for loud, short lines (Flight Club). Archivo's width axis does the same job with one font file.
6. **Cookie banners covered the first viewport on 7 of the 13.** Marcopolo sets no cookies and runs no analytics, so it needs no banner. Google Maps loads only when someone taps "Load the map".
7. **Hours in a top bar** (Bombay Canteen) was **not** copied. Marcopolo's hours conflict across sources (see `01-verification.md`), so they appear once, attributed, in Location.
8. **An events strip** (Ronnie Scott's) was **not** copied, because there are no confirmed upcoming events. It can be added once the owner provides them.

## Component libraries

**Selected and shipped:**

| Package | Why |
|---|---|
| `astro` 7.5 | Static HTML with no client framework; ships zero JS except three small inline scripts (nav dialog, booking composer, map facade) |
| `@fontsource-variable/archivo` | Self-hosted variable font (width 62 to 125, weight 100 to 900): one file for the whole type system, no Google Fonts request |
| `@lucide/astro` | Icons render to inline SVG at build time, with no runtime |
| `@astrojs/sitemap` | Turns on only when `SITE_URL` is set |

**Evaluated, not adopted:**

| Library | Reason |
|---|---|
| 21st.dev | Searched "restaurant menu section" and "karaoke lyrics text highlight". The menu result was a generic card grid. The highlighter needs React and Motion for an effect done here in about 15 lines of CSS (`.lyric` in `global.css`). |
| Aceternity UI, Magic UI, React Bits | React plus Motion, and most components are banned by the brief (spotlights, gradients, cursor effects, parallax) |
| shadcn/ui | Built on React and Tailwind; the site has no app-like UI that needs it. Native `<dialog>`, `<form>` and `<input type=date>` cover every need. |
| Motion / GSAP | One entrance animation does not justify a runtime |
| Uiverse | Snippets are mostly decorative buttons and loaders, which the brief bans |
| Tailwind | Plain CSS custom properties are smaller here and easier for the next developer to read |
