import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sanity from '@sanity/astro';

// Sanity Studio is mounted at /admin. Add SANITY_PROJECT_ID in your local
// .env file and in Netlify environment variables before using the CMS.
const projectId = process.env.SANITY_PROJECT_ID || 'replace-with-project-id';
const dataset = process.env.SANITY_DATASET || 'production';

export default defineConfig({
  site: 'https://www.web-dizajn.com.hr',
  output: 'static',
  integrations: [
    react(),
    sanity({
      projectId,
      dataset,
      apiVersion: '2026-03-01',
      useCdn: true,
      studioBasePath: '/admin',
    }),
  ],
});
