import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://minoikigrafi.gr',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
