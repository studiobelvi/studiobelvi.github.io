// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Account-independent: the site URL and base path come from the environment.
// Production (studiobelvi.com): SITE_URL=https://studiobelvi.com, BASE_PATH unset.
// Prototype on a project page: SITE_URL=https://<user>.github.io, BASE_PATH=/<repo>.
const site = process.env.SITE_URL || 'https://studiobelvi.com';
const base = process.env.BASE_PATH || '/';

const pageHref = (/** @type {string} */ u) => {
  const url = new URL(u);
  if (/^\/(es|ca)$/.test(url.pathname.replace(base.replace(/\/$/, ''), ''))) url.pathname += '/';
  else if (!url.pathname.endsWith('/') && !url.pathname.endsWith('.html')) url.pathname += '.html';
  return url.href;
};

export default defineConfig({
  site,
  base,
  // 'preserve' keeps today's URLs: sparks.html, faq.html… and es/index.html for /es/
  build: { format: 'preserve' },
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es', ca: 'ca' } },
      // Left out: the back office and the FAQ (removed; the old faq.html only redirects home).
      filter: (page) => !page.includes('/admin/') && !/\/faq(\.html)?\/?$/.test(page),
      // Same URLs as each page's canonical link: sparks.html, es/packs.html, es/ (the integration drops ".html").
      serialize: (item) => ({ ...item, url: pageHref(item.url), links: item.links?.map((l) => ({ ...l, url: pageHref(l.url) })) }),
    }),
  ],
});
