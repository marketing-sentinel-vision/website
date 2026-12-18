// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://sentinel-vision.com',
  trailingSlash: 'ignore',
  redirects: {
    '/project/fixed-humanoids': '/solutions/humanoids/fixed-humanoids/',
    '/project/mobile-humanoids': '/solutions/humanoids/mobile-humanoids/',
  },
  i18n: {
    locales: ['en', 'pt', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
