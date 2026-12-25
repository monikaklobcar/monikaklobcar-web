import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const vSiteUrl = process.env.SITE_URL || 'https://monikaklobcar.com';
const vBasePath = process.env.BASE_PATH || '/';

export default defineConfig({
  site: vSiteUrl,
  base: vBasePath,
  output: 'static',
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
