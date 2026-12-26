# CMS / Sanity povezivanje

Trenutno su uključeni početni tipovi sadržaja za stranice, blog, portfolio, usluge i globalne postavke. Ugrađeni Studio je konfiguriran na `/admin`.

**Preostalo prije aktivnog uređivanja cijelog weba:**
1. Otvoriti Sanity projekt i upisati `SANITY_PROJECT_ID`.
2. Provjeriti da `@sanity/astro` montira Studio na `/admin` u produkcijskom buildu.
3. Povezati GROQ upite na blog i portfolio komponente te implementirati builder za stranice.
4. Dodati Netlify build hook u Sanity webhook (trigger on publish) jer je frontend statički generiran.
5. Dodati draft preview / Presentation Tool u zasebnom preview načinu ako želiš vizualno uređivanje uživo.

Nemoj dijeliti Sanity write token u frontend varijablama ili javnom repozitoriju. Za javni build koristi samo project ID i javni dataset; tajni token nije potreban za čitanje javnih objava.
