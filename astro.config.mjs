import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// No domain exists yet. Set SITE_URL (e.g. https://example.in) at build time once the owner's domain
// is connected; canonical URLs, og:url and the sitemap are only emitted when it is set.
const site = process.env.SITE_URL || undefined;

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: site ? [sitemap()] : [],
});
