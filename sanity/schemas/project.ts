import { defineType, defineField } from 'sanity';
export const project = defineType({
  name: 'project', title: 'Portfolio projekti', type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Naziv projekta', type: 'string', validation: r => r.required() }),
    defineField({ name: 'slug', title: 'URL slug', type: 'slug', options: { source: 'title' }, validation: r => r.required() }),
    defineField({ name: 'clientType', title: 'Vrsta klijenta', type: 'string' }),
    defineField({ name: 'summary', title: 'Kratki opis', type: 'text', rows: 3 }),
    defineField({ name: 'challenge', title: 'Izazov', type: 'text', rows: 4 }),
    defineField({ name: 'solution', title: 'Rješenje', type: 'text', rows: 4 }),
    defineField({ name: 'coverImage', title: 'Naslovna slika', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'gallery', title: 'Galerija', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] }),
    defineField({ name: 'websiteUrl', title: 'Poveznica na stranicu', type: 'url' }),
    defineField({ name: 'isPublished', title: 'Objavljeno', type: 'boolean', initialValue: true }),
    defineField({ name: 'publishedAt', title: 'Datum objave', type: 'datetime' }),
  ],
});
