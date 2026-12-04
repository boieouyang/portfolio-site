import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://baoyi-ouyang.vercel.app',
  trailingSlash: 'ignore',
  redirects: {
    '/writing/thirty-seconds-to-explain-a-pipeline': '/writing/presenting-paw-at-the-gallery-walk',
  },
});
