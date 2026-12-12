// One-off generator for favicon PNGs and the Open Graph image. Run: node scripts/make-images.mjs
// Uses sharp, which Astro already installs. Outputs are committed to /public.
// shortcut: interim marks only (red disc, Impact-style type); regenerate from the official logo when supplied.
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const out = (f) => fileURLToPath(new URL(`../public/${f}`, import.meta.url));
const disc = (size, pad, bg) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    ${bg ? `<rect width="100%" height="100%" fill="${bg}"/>` : ''}
    <circle cx="${size / 2}" cy="${size / 2}" r="${size / 2 - pad}" fill="#c42318"/></svg>`);

await sharp(disc(32, 1)).png().toFile(out('favicon-32.png'));
await sharp(disc(180, 30, '#f3ece1')).png().toFile(out('apple-touch-icon.png'));

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#17120e"/>
  <circle cx="1060" cy="140" r="70" fill="#e8412f"/>
  <text x="80" y="330" font-family="Impact, 'Arial Narrow', sans-serif" font-size="190" fill="#f3ece1" letter-spacing="1">Marcopolo</text>
  <text x="80" y="420" font-family="Impact, 'Arial Narrow', sans-serif" font-size="84" fill="#e8412f">Eat well. Then take the mic.</text>
  <text x="82" y="540" font-family="Arial, sans-serif" font-size="26" fill="#a89e94">Café, restaurant and karaoke · 4th B Cross Rd, Koramangala 5th Block, Bengaluru</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile(out('og.png'));
console.log('wrote favicon-32.png, apple-touch-icon.png, og.png');
