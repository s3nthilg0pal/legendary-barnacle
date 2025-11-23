import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://boxingdaydeal.co.nz',
  integrations: [sitemap()],
});
