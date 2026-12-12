// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://oliver.ilczuk.com',
  output: 'static',
  integrations: [mdx()],
  // one page, one request: the CSS ships inside the HTML
  build: { inlineStylesheets: 'always' },
});
