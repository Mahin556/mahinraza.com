import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://mahinraza.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap(),
  ],
  build: {
    format: 'directory',
  },
});
