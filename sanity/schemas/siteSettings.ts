import { defineType, defineField } from 'sanity';
export const siteSettings = defineType({
  name: 'siteSettings', title: 'Postavke web stranice', type: 'document',
  fields: [
    defineField({ name: 'siteName', title: 'Naziv stranice', type: 'string' }),
    defineField({ name: 'tagline', title: 'Slogan', type: 'string' }),
    defineField({ name: 'logo', title: 'Logo', type: 'image' }),
    defineField({ name: 'contactEmail', title: 'Kontaktna e-mail adresa', type: 'string' }),
    defineField({ name: 'contactPhone', title: 'Telefon', type: 'string' }),
    defineField({ name: 'socialLinks', title: 'Društvene mreže', type: 'array', of: [{ type: 'object', fields: [{ name: 'label', title: 'Naziv', type: 'string' }, { name: 'url', title: 'URL', type: 'url' }] }] }),
    defineField({ name: 'defaultSeoTitle', title: 'Zadani SEO naslov', type: 'string' }),
    defineField({ name: 'defaultSeoDescription', title: 'Zadani SEO opis', type: 'text', rows: 3 }),
  ],
});
