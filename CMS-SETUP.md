# Sanity CMS – povezivanje i početni sadržaj

Sanity Studio je dostupan na `/admin`. Projekt koristi javni Project ID `6qln5kfw` i dataset `production`.

## Što ova verzija povezuje
- Naslovnicu: nadnaslov, glavni naslov, uvodni tekst i tekstove CTA gumba iz dokumenta `siteSettings`.
- Usluge: objavljene dokumente `service` zamjenjuju početne kartice na `/usluge/` i naslovnici.
- Portfolio: objavljeni dokumenti `project` prikazuju se na `/projekti/` i naslovnici.
- Blog: objavljeni dokumenti `post` prikazuju se na `/blog/`.
- Ako CMS nema sadržaja ili je dohvat nedostupan, stranica koristi postojeći siguran fallback sadržaj.

## 1. Netlify varijable
Postavi `SANITY_PROJECT_ID=6qln5kfw` i `SANITY_DATASET=production` za Production, Deploy Previews i Branch deploys. Nakon izmjene pokreni novi deploy.

## 2. CORS
U Sanity Manage → API → CORS origins dodaj privremeni Netlify URL (npr. `https://ime-projekta.netlify.app`) s uključenim Allow credentials. Kad spojiš vlastitu domenu, dodaj i domenske URL-ove.

## 3. Početno punjenje sadržaja
Skripta `scripts/seed-sanity.mjs` stvara dokumente za postavke, usluge i portfolio. Blog članke namjerno stvara kao nacrte (`isPublished: false`) kako ne bi bili objavljeni bez provjere.

Za pokretanje lokalno:
1. `npm install`
2. Izradi Sanity API token s pravom **write** u Sanity Manage → API → Tokens.
3. Postavi ga samo u lokalnom terminalu kao `SANITY_API_TOKEN` (nikad u GitHub ili javni Netlify build).
4. Pokreni `npm run cms:seed`.

Token ne stavljaj u `.env` koji se commita niti u `PUBLIC_` varijablu. Nakon seedanja možeš ga opozvati.

## 4. Objavljivanje nakon izmjena
Frontend je statički generiran. Nakon objave dokumenta u Sanityju treba pokrenuti novi Netlify build. Za automatizaciju napravi Netlify Build Hook u Site configuration → Build & deploy → Build hooks, a zatim u Sanity Manage → API → Webhooks dodaj webhook na taj URL. Trigger: create/update/delete; filter samo za objavljene dokumente ako želiš da se nacrti ne objavljuju.

## 5. Trenutačna ograničenja
Ova isporuka povezuje osnovni sadržaj naslovnice, usluga, portfolija i popisa bloga. Nisu još dovršeni vizualni Presentation Tool, potpuni page-builder za sve podstranice, dinamičke blog stranice iz Portable Text sadržaja, upload/obrada slika u svim komponentama, kontaktni inbox i automatizirano testiranje produkcijskog builda.
