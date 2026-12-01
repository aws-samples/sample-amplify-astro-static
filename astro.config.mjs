import { defineConfig } from 'astro/config';

// Static output: every page is built at build time.
export default defineConfig({
  output: 'static',
  site: 'https://example.com',
});
