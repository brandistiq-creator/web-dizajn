import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sanity from '@sanity/astro';

// Sanity projectId and dataset are public identifiers, not secrets.
const projectId = process.env.SANITY_PROJECT_ID || '6qln5kfw';
const dataset = process.env.SANITY_DATASET || 'production';

export default defineConfig({
  site: 'https://www.web-dizajn.com.hr',
  output: 'static',
  integrations: [
    react(),
    sanity({ projectId, dataset, apiVersion: '2025-02-19', useCdn: false, studioBasePath: '/admin' }),
  ],
});
