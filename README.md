# Marcopolo Cafe Koramangala website

A static Astro site for a karaoke café at 43, 4th B Cross Rd, Koramangala 5th Block, Bengaluru.

**Status:** development complete, ready for client review. Not launch-ready; see [docs/05-qa-and-launch.md](docs/05-qa-and-launch.md).

## Run

```
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
npm run preview    # serves dist/
npm run check      # run after build: tests the WhatsApp message and scans every page
```

## Editing content

All business facts live in **`src/data/site.ts`**. Change them there, never in components.

| To | Do |
|---|---|
| Confirm hours | Edit `hours.days` and set `hours.verified: true` (this drops the "as listed on Google Maps" note) |
| Confirm the karaoke time | Edit `karaoke` and set `timeVerified: true` |
| Link Instagram | Set `social.instagram.verified: true` (it appears in the footer) |
| Hide the Google rating | `rating.show: false`; update `value`, `count` and `checked` when refreshing it |
| Publish the legal pages | Set `legal.reviewed: true` after review (this removes the draft notice) |
| Add the menu | Fill `menu` in `src/data/menu.ts`; every item needs a `price` and a `diet` |
| Add a photo | Put the file in `public/photos/` and add `src: '/photos/<file>.jpg'` to its entry in `shots` |
| Add gallery photos | Add entries to `gallery` |

Never add a dish, price, review, event or amenity the owner has not confirmed. `npm run check` fails if known fake details from the old demo site appear.

## Deploying

Set `SITE_URL=https://<domain>` in the build environment. This turns on the canonical URL, absolute social image URLs and the sitemap. See the deploy steps in [docs/05-qa-and-launch.md](docs/05-qa-and-launch.md).

`node scripts/make-images.mjs` regenerates the interim favicon and share image. Replace them with the real logo when it arrives.

## Docs

- [01 Verification sheet](docs/01-verification.md): what is confirmed, reported or awaiting the owner
- [02 Research and components](docs/02-research.md)
- [03 Design system](docs/03-design-system.md)
- [04 Client asset requirements](docs/04-client-assets.md)
- [05 QA report and launch gates](docs/05-qa-and-launch.md)
