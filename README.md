# Web-dizajn.com.hr — Premium Web Studio

Početna verzija nove prezentacijske stranice, pripremljena za GitHub + Netlify i Sanity CMS.

## Tehnologije
- Astro 7 + TypeScript (statičko generiranje, brz HTML)
- Sanity Studio (CMS na `/admin`)
- Netlify (deploy iz GitHub repozitorija)

## Lokalno pokretanje

1. Instaliraj Node.js 22 ili noviji.
2. Kopiraj `.env.example` u `.env` i unesi `SANITY_PROJECT_ID`.
3. Instaliraj ovisnosti: `npm install`
4. Pokreni razvojni server: `npm run dev`
5. Otvori `http://localhost:4321`.

## Sanity CMS — aktivacija

1. Otvori https://www.sanity.io/manage i napravi projekt.
2. Kreiraj dataset `production`.
3. Kopiraj Project ID u `.env` i Netlify → Site configuration → Environment variables.
4. U Sanity postavkama API → CORS origins dodaj `http://localhost:4321` i `https://www.web-dizajn.com.hr`; za Studio označi Allow credentials.
5. Pokreni `npm run studio` za lokalni zasebni Studio ili koristi ugrađeni `/admin` nakon builda.
6. U `sanity.config.ts` i `sanity/schemas` definirani su početni tipovi sadržaja.

Napomena: početna frontend verzija koristi ugrađene početne podatke, tako da se stranica može pregledati i prije povezivanja CMS-a. Sljedeći razvojni korak je povezivanje svih polja i sekcija s dokumentima u Sanityju, uključujući vizualno uređivanje i objavljivanje webhookom.

## Netlify deploy

1. Kreiraj novi GitHub repozitorij `web-dizajn` pod svojim računom.
2. Pošalji sadržaj ovog projekta u repozitorij.
3. U Netlifyju odaberi Add new site → Import an existing project → GitHub.
4. Build command: `npm run build`; publish directory: `dist` (već postavljeno u `netlify.toml`).
5. Dodaj `SANITY_PROJECT_ID` i `SANITY_DATASET` u Environment variables.
6. U Domain management dodaj `web-dizajn.com.hr` i `www.web-dizajn.com.hr`; odaberi jednu kanonsku varijantu i preusmjeri drugu.

## Važno prije javne objave
- Zamijeniti demonstracijske projekte stvarnim radovima i točnim opisima.
- Unijeti poslovne kontaktne podatke, cijene i uvjete.
- Povezati GA4 i Google Search Console.
- Provjeriti DNS zapise domene i HTTPS.
- Dodati stvarnu politiku privatnosti i cookie consent ako se uključi analitika/marketing kolačići.
- Postaviti Netlify Forms obavijesti za kontaktne upite.

## Struktura
- `src/pages` — javne stranice
- `src/components` — zajedničke komponente
- `src/styles` — dizajn sustav
- `sanity` — CMS konfiguracija i sheme
- `public` — statički resursi


## Sanity CMS
Pogledaj `CMS-SETUP.md` za povezivanje CMS-a, seedanje početnog sadržaja i Netlify build hook. CMS dohvat za naslovnicu, usluge, portfolio i blog popis je implementiran uz fallback sadržaj.
