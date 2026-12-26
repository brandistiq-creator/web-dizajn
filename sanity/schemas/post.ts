import { defineType, defineField } from 'sanity';
export const post = defineType({
  name: 'post', title: 'Blog članci', type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Naslov', type: 'string', validation: r => r.required() }),
    defineField({ name: 'slug', title: 'URL slug', type: 'slug', options: { source: 'title' }, validation: r => r.required() }),
    defineField({ name: 'excerpt', title: 'Kratki opis', type: 'text', rows: 3 }),
    defineField({ name: 'coverImage', title: 'Naslovna fotografija', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'body', title: 'Sadržaj', type: 'array', of: [{ type: 'block' }, { type: 'image', options: { hotspot: true } }] }),
    defineField({ name: 'category', title: 'Kategorija', type: 'string' }),
    defineField({ name: 'isPublished', title: 'Objavljeno', type: 'boolean', initialValue: false }),
    defineField({ name: 'publishedAt', title: 'Datum objave', type: 'datetime' }),
    defineField({ name: 'seoTitle', title: 'SEO naslov', type: 'string' }),
    defineField({ name: 'seoDescription', title: 'SEO opis', type: 'text', rows: 3 }),
  ],
});
