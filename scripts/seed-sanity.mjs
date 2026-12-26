import { createClient } from '@sanity/client';

const projectId = process.env.SANITY_PROJECT_ID || '6qln5kfw';
const dataset = process.env.SANITY_DATASET || 'production';
const token = process.env.SANITY_API_TOKEN;
if (!token) {
  console.error('Nedostaje SANITY_API_TOKEN. Napravi token s pravom write i postavi ga samo lokalno kao environment varijablu.');
  process.exit(1);
}
const client = createClient({ projectId, dataset, token, apiVersion: '2025-02-19', useCdn: false });
const docs = [
  { _id: 'siteSettings', _type: 'siteSettings', siteName: 'Web Dizajn', tagline: 'Digitalni dojam koji radi za vaše poslovanje.', homeEyebrow: 'WEB DIZAJN · RAZVOJ · SEO', homeHeading: 'Vaš posao zaslužuje bolju web stranicu.', homeLead: 'Dizajniramo i izrađujemo brze, moderne web stranice koje jasno predstavljaju vaše poslovanje i pretvaraju posjetitelje u nove upite.', homePrimaryCta: 'Pokrenimo vaš projekt', homeSecondaryCta: 'Istraži projekte', defaultSeoTitle: 'Izrada web stranica i web dizajn u Hrvatskoj', defaultSeoDescription: 'Izrađujemo moderne, brze i SEO optimizirane web stranice, web shopove i digitalna iskustva za obrte i tvrtke u Hrvatskoj.' },
  ...[
    ['service-web-stranice','Poslovne web stranice','izrada-web-stranica','Profesionalna prezentacija koja jasno komunicira vrijednost vašeg poslovanja i potiče upite.',true],
    ['service-web-dizajn','Web dizajn','web-dizajn','Promišljen vizualni identitet, pregledna struktura i iskustvo prilagođeno svakom uređaju.',true],
    ['service-web-shopovi','Web shopovi','izrada-web-shopa','Online trgovine s jasnim korisničkim tokom, upravljanjem proizvodima i prostorom za rast.',true],
    ['service-seo','SEO optimizacija','seo-optimizacija','Tehnička i sadržajna SEO struktura koja olakšava tražilicama razumijevanje vaše ponude.',true],
    ['service-redizajn','Redizajn web stranica','redizajn-web-stranica','Modernizacija zastarjele stranice uz očuvanje važnog sadržaja i korisničke jasnoće.',true],
    ['service-odrzavanje','Održavanje i podrška','odrzavanje-web-stranica','Tehnička briga, sigurnosna ažuriranja i pomoć nakon objave.',true],
  ].map(([id,title,slug,shortDescription,isFeatured])=>({_id:id,_type:'service',title,slug:{_type:'slug',current:slug},shortDescription,isFeatured,isPublished:true})),
  ...[
    ['project-pausal-pro','Paušal PRO','SaaS platforma','Digitalni alat za jednostavnije vođenje paušalnog obrta.'],
    ['project-pro-in-mont','Pro in mont','Poslovna prezentacija','Suvremena prezentacija građevinske djelatnosti.'],
    ['project-digitalna-sigurnost','Digitalna sigurnost','Edukativna platforma','Sadržaj i praktični alati za sigurniji digitalni život.'],
    ['project-driveq','DriveQ','Digitalna usluga','Digitalna platforma za jednostavnije povezivanje korisnika i usluga.'],
  ].map(([id,title,clientType,summary])=>({_id:id,_type:'project',title,slug:{_type:'slug',current:id.replace('project-','')},clientType,summary,isPublished:true})),
  ...[
    ['post-cijena-web-stranice','Koliko košta izrada web stranice u Hrvatskoj?','koliko-kosta-izrada-web-stranice','Planiranje','Koje stavke utječu na cijenu, što je uključeno u ponudu i kako uspoređivati različite izvođače?'],
    ['post-nema-posjetitelja','Zašto web stranica nema posjetitelje s Googlea?','zasto-web-stranica-nema-posjetitelje','SEO','Provjerite tehničku ispravnost, sadržaj, indeksiranje i namjeru pretraživanja.'],
    ['post-web-za-obrt','Web stranica za obrt: što vam stvarno treba?','web-stranica-za-obrt','Obrti','Praktičan pregled ključnih stranica i informacija koje pomažu potencijalnom klijentu da vas odabere.'],
  ].map(([id,title,slug,category,excerpt])=>({_id:id,_type:'post',title,slug:{_type:'slug',current:slug},category,excerpt,isPublished:false,seoTitle:title,seoDescription:excerpt})),
];
for (const doc of docs) await client.createOrReplace(doc);
console.log(`Uspješno pripremljeno ${docs.length} dokumenata u Sanity datasetu ${dataset}. Blog članci su spremljeni kao neobjavljeni nacrti.`);
