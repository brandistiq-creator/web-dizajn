import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './sanity/schemas';

// Project ID and dataset are public Sanity configuration values.
// Keep them explicit so the Studio does not compile with a placeholder.
export default defineConfig({
  name: 'web-dizajn',
  title: 'Web Dizajn — administracija',
  projectId: '6qln5kfw',
  dataset: 'production',
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
