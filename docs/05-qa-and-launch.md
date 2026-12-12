# QA report and launch gates

**Status: development complete, ready for client review. Not launch-ready.**

## Automated checks (`npm run build && npm run check`)

| Check | Result |
|---|---|
| Build | Pass: 4 pages (home, privacy, terms, 404) plus robots.txt |
| WhatsApp message builder: exact brief template, empty and filled; date and time formatting | Pass |
| One `<h1>` per page | Pass |
| Every `#` anchor and internal link resolves; every asset exists | Pass |
| External `target=_blank` links have `rel=noopener` | Pass |
| Every wa.me link starts `https://wa.me/919972233808?text=` | Pass |
| Banned content (the demo site's fake phone and email, "80 Feet Road", "Est. 20xx", lorem ipsum, "made with") | Pass: none found |

## Browser QA (local preview build, 13 Dec 2026)

| Test | Result |
|---|---|
| No horizontal overflow at 320, 375, 768, 1440 and 1920px | Pass, measured after fixes |
| 1366px | **Not tested separately** (sits between 768 and 1440, both of which pass) |
| Hero "Then take" line fits at 320px | Pass: right edge at 279px of 300 available |
| Booking composer: typed date, time, guests and notes appear in the message and the wa.me link | Pass |
| Manual message edit kept; "Rebuild from fields" restores it | Pass |
| Map loads only on click and shows the Marcopolo pin | Pass |
| Mobile nav: opens, focus moves inside, Esc closes, focus returns, links close it and scroll | Pass |
| Console errors | None |
| Reduced motion | Covered in CSS; not toggled in the browser |

## Lighthouse (local, mobile and desktop)

Accessibility 100, Best Practices 100, SEO 100. The final mobile run had 0 failed audits. A local unthrottled trace gave LCP 268ms and CLS 0.00. **This is not a real-network figure**; re-test on the live host.

Build output: 395 KB in total, 25 KB of CSS, no separate JS bundle. The latin font subset (90 KB, preloaded) is the only font file an English page loads; the latin-ext and Vietnamese subsets load only if those characters appear.

## Not tested

- Sending a WhatsApp message, or whether +91 99722 33808 is on WhatsApp
- Tapping the `tel:` link on a phone
- A screen-reader walkthrough (only automated accessibility checks and a manual keyboard test were run)
- Real devices, Safari and iOS, and real-network speed

## Launch gates

| Gate | Status |
|---|---|
| Owner approves copy and design | Awaiting |
| Hours confirmed by owner (`hours.verified`) | Awaiting; Google hours shown with an "as listed" note |
| Karaoke nights and time confirmed (`karaoke.timeVerified`) | Awaiting; shown as provisional |
| WhatsApp number tested end to end | Awaiting |
| Real photos supplied, with permissions | Awaiting; labelled placeholders in place |
| Official menu supplied | Awaiting; pending state in place |
| Logo files | Awaiting; interim red-disc mark |
| Instagram ownership confirmed (`social.instagram.verified`) | Awaiting; not linked |
| Privacy and terms reviewed (`legal.reviewed`) | Awaiting; draft notice shown |
| Domain registered in the owner's name | **Blocked**: none yet |
| Hosting and HTTPS | **Blocked**: needs domain and owner account |
| `SITE_URL` set (canonical, og:url, sitemap) | **Blocked**: needs domain |
| Google Business Profile links to the site | **Blocked**: needs domain and owner access |
| Real-device and real-network QA | After deploy |

## Deploying (once the gates above are cleared)

1. Set `SITE_URL=https://<domain>` in the host's build environment. This turns on the canonical URL, absolute og:url and og:image, the sitemap, and the robots.txt sitemap line.
2. Build command `npm run build`, output folder `dist`. It is a static site and works on any static host (Netlify, Cloudflare Pages, Vercel, GitHub Pages).
3. Point the domain, then confirm HTTPS.
4. Re-run Lighthouse on the live URL and test WhatsApp and Call on a real phone.
5. Submit the sitemap in Google Search Console and add the URL to the Google Business Profile.
