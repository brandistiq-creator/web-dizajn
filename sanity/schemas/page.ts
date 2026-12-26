import { defineType, defineField } from 'sanity';

export const page = defineType({
  name: 'page', title: 'Stranice', type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Naslov', type: 'string', validation: r => r.required() }),
    defineField({ name: 'slug', title: 'URL slug', type: 'slug', options: { source: 'title', maxLength: 80 }, validation: r => r.required() }),
    defineField({ name: 'seoTitle', title: 'SEO naslov', type: 'string' }),
    defineField({ name: 'seoDescription', title: 'SEO opis', type: 'text', rows: 3 }),
    defineField({ name: 'sections', title: 'Sekcije', type: 'array', of: [{ type: 'heroSection' }, { type: 'richTextSection' }, { type: 'featureGrid' }, { type: 'faqSection' }] }),
    defineField({ name: 'publishedAt', title: 'Datum objave', type: 'datetime' }),
  ],
});
