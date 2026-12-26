import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sanity from '@sanity/astro';

// Sanity Project ID is public configuration, so keep it explicit here.
// This prevents the deployed Studio bundle from falling back to a placeholder
// when Netlify build-time environment variables are not exposed to the Studio.
const projectId = '6qln5kfw';
const dataset = 'production';

export default defineConfig({
  site: 'https://www.web-dizajn.com.hr',
  output: 'static',
  integrations: [
    react(),
    sanity({
      projectId,
      dataset,
      apiVersion: '2026-03-01',
      useCdn: false,
      studioBasePath: '/admin',
    }),
  ],
});
