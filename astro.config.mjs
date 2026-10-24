// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Set SITE_URL in Cloudflare Pages once the custom domain is live; no code change needed.
  site: process.env.SITE_URL || 'https://ilhamfebrianar.pages.dev',
  integrations: [react()],

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'id'],
    routing: { prefixDefaultLocale: false }
  },

  vite: {
    plugins: [tailwindcss()]
  }
});
