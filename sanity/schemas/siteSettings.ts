import { defineType, defineField } from 'sanity';
export const siteSettings = defineType({
  name: 'siteSettings', title: 'Postavke web stranice', type: 'document',
  initialValue: { _id: 'siteSettings', siteName: 'Web Dizajn', tagline: 'Digitalni dojam koji radi za vaše poslovanje.' },
  fields: [
    defineField({ name: 'siteName', title: 'Naziv stranice', type: 'string' }),
    defineField({ name: 'tagline', title: 'Slogan', type: 'string' }),
    defineField({ name: 'logo', title: 'Logo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'contactEmail', title: 'Kontaktna e-mail adresa', type: 'string' }),
    defineField({ name: 'contactPhone', title: 'Telefon', type: 'string' }),
    defineField({ name: 'socialLinks', title: 'Društvene mreže', type: 'array', of: [{ type: 'object', fields: [{ name: 'label', title: 'Naziv', type: 'string' }, { name: 'url', title: 'URL', type: 'url' }] }] }),
    defineField({ name: 'homeEyebrow', title: 'Naslovnica – nadnaslov', type: 'string' }),
    defineField({ name: 'homeHeading', title: 'Naslovnica – glavni naslov', type: 'string' }),
    defineField({ name: 'homeLead', title: 'Naslovnica – uvodni tekst', type: 'text', rows: 3 }),
    defineField({ name: 'homeHeroImage', title: 'Naslovnica – glavna fotografija', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'homePrimaryCta', title: 'Naslovnica – tekst glavnog gumba', type: 'string' }),
    defineField({ name: 'homeSecondaryCta', title: 'Naslovnica – tekst drugog gumba', type: 'string' }),
    defineField({ name: 'defaultSeoTitle', title: 'Zadani SEO naslov', type: 'string' }),
    defineField({ name: 'defaultSeoDescription', title: 'Zadani SEO opis', type: 'text', rows: 3 }),
  ],
});
