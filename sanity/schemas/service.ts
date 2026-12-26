import { defineType, defineField } from 'sanity';
export const service = defineType({
  name: 'service', title: 'Usluge', type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Naziv usluge', type: 'string', validation: r => r.required() }),
    defineField({ name: 'slug', title: 'URL slug', type: 'slug', options: { source: 'title' }, validation: r => r.required() }),
    defineField({ name: 'shortDescription', title: 'Kratki opis', type: 'text', rows: 3 }),
    defineField({ name: 'description', title: 'Detaljan opis', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'startingPrice', title: 'Početna cijena (EUR)', type: 'number' }),
    defineField({ name: 'isPublished', title: 'Objavljeno', type: 'boolean', initialValue: true }),
    defineField({ name: 'isFeatured', title: 'Istaknuta usluga', type: 'boolean', initialValue: false }),
    defineField({ name: 'seoTitle', title: 'SEO naslov', type: 'string' }),
    defineField({ name: 'seoDescription', title: 'SEO opis', type: 'text', rows: 3 }),
  ],
});
