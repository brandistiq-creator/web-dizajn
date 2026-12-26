import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './sanity/schemas';

export default defineConfig({
  name: 'web-dizajn',
  title: 'Web Dizajn — administracija',
  projectId: process.env.SANITY_PROJECT_ID || 'replace-with-project-id',
  dataset: process.env.SANITY_DATASET || 'production',
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
