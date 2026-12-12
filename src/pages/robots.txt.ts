import type { APIRoute } from 'astro';

// The sitemap line only appears once SITE_URL is set (see astro.config.mjs).
export const GET: APIRoute = ({ site }) =>
  new Response(['User-agent: *', 'Allow: /', site ? `Sitemap: ${new URL('sitemap-index.xml', site).href}` : ''].join('\n').trim() + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
