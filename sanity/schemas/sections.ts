import { defineType, defineField } from 'sanity';
export const heroSection = defineType({ name: 'heroSection', title: 'Hero sekcija', type: 'object', fields: [
  defineField({ name: 'eyebrow', title: 'Nadnaslov', type: 'string' }),
  defineField({ name: 'heading', title: 'Glavni naslov', type: 'string', validation: r => r.required() }),
  defineField({ name: 'text', title: 'Opis', type: 'text', rows: 3 }),
  defineField({ name: 'image', title: 'Slika', type: 'image', options: { hotspot: true } }),
  defineField({ name: 'buttonLabel', title: 'Tekst gumba', type: 'string' }),
  defineField({ name: 'buttonUrl', title: 'Poveznica gumba', type: 'string' }),
] });
export const richTextSection = defineType({ name: 'richTextSection', title: 'Tekstualna sekcija', type: 'object', fields: [
  defineField({ name: 'heading', title: 'Naslov', type: 'string' }),
  defineField({ name: 'body', title: 'Tekst', type: 'array', of: [{ type: 'block' }] }),
] });
export const featureGrid = defineType({ name: 'featureGrid', title: 'Mreža prednosti', type: 'object', fields: [
  defineField({ name: 'heading', title: 'Naslov', type: 'string' }),
  defineField({ name: 'items', title: 'Stavke', type: 'array', of: [{ type: 'object', fields: [{ name: 'title', title: 'Naslov', type: 'string' }, { name: 'text', title: 'Opis', type: 'text', rows: 2 }] }] }),
] });
export const faqSection = defineType({ name: 'faqSection', title: 'Česta pitanja', type: 'object', fields: [
  defineField({ name: 'heading', title: 'Naslov', type: 'string' }),
  defineField({ name: 'items', title: 'Pitanja', type: 'array', of: [{ type: 'object', fields: [{ name: 'question', title: 'Pitanje', type: 'string' }, { name: 'answer', title: 'Odgovor', type: 'text', rows: 3 }] }] }),
] });
