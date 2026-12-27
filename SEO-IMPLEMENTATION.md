# SEO implementation – web-dizajn.com.hr

## Positioning
- Primary commercial focus: SEO optimization services.
- Geographic focus: Zagreb and surroundings as the first local market; remote service across Croatia.
- Audience: tradespeople, small businesses, companies and online stores.
- Avoid publishing near-identical neighborhood pages. Add a location page only when it can contain genuinely useful, distinct local information and accurately describes the service area.

## Phase 1 landing pages

| URL | Primary search intent | Page role |
|---|---|---|
| `/seo-optimizacija/` | SEO optimizacija | Main SEO service hub |
| `/seo-optimizacija-zagreb/` | SEO optimizacija Zagreb | Main local landing page |
| `/lokalni-seo/` | lokalni SEO | Local search and Business Profile service |
| `/tehnicki-seo/` | tehnički SEO, SEO audit | Technical SEO service |
| `/seo-za-web-trgovine/` | SEO za web shop, SEO web trgovine | E-commerce SEO service |
| `/seo-za-obrte-i-male-poduzetnike/` | SEO za obrte, SEO za male poduzetnike | Small-business SEO service |

## Internal linking
- Main SEO page links to all five specialist pages.
- Specialist pages link back to the main SEO page and relevant sibling services.
- Services index and footer link to the SEO cluster.
- Homepage includes a prominent SEO section linking to the main SEO page.

## Technical implementation
- Canonical host: `https://www.web-dizajn.com.hr`.
- `robots.txt` points to `/sitemap.xml`.
- `npm run build` generates `public/sitemap.xml` from static Astro `index.astro` routes before building.
- `/hvala/` and standalone 404 routes are excluded from the sitemap.
- SEO landing pages output unique title/description, canonical URL, Open Graph metadata and `Service` JSON-LD.
- SEO FAQ content is visible HTML; no FAQ rich-result eligibility is promised.

## Before publishing
1. Run `npm install` and `npm run build` with Node.js 22.
2. Review all new pages visually on desktop and mobile.
3. Confirm redirects and HTTPS use the `www` canonical host.
4. Check sitemap and robots.txt on production.
5. Connect Google Search Console as a Domain property where possible, verify ownership, and submit `https://www.web-dizajn.com.hr/sitemap.xml`.
6. Use Search Console query and page data to validate or revise keyword targeting. Search-volume estimates have not yet been verified with a keyword research dataset.

## Later phases
- Publish the first five SEO guides with original examples and useful internal links.
- Consider further local pages only for areas where the business genuinely serves customers and can provide unique local content.
- Add a dedicated SEO audit page and case studies after service scope, pricing and real evidence are defined.
