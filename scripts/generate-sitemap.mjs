import { readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const PAGES_DIR = path.join(ROOT, 'src', 'pages');
const SITE = 'https://www.web-dizajn.com.hr';
const EXCLUDED = new Set(['/404/', '/hvala/']);

async function walk(dir, relative = '') {
  const entries = await readdir(dir, { withFileTypes: true });
  const urls = [];
  for (const entry of entries) {
    if (entry.name.startsWith('_') || entry.name.startsWith('[')) continue;
    const rel = path.join(relative, entry.name);
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      urls.push(...await walk(full, rel));
    } else if (entry.isFile() && entry.name === 'index.astro') {
      const folder = relative.split(path.sep).filter(Boolean).join('/');
      const url = folder ? `/${folder}/` : '/';
      if (!EXCLUDED.has(url)) urls.push(url);
    }
  }
  return urls;
}

const routes = [...new Set(await walk(PAGES_DIR))].sort((a, b) => a.localeCompare(b));
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((route) => `  <url><loc>${SITE}${route}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(path.join(ROOT, 'public', 'sitemap.xml'), xml, 'utf8');
console.log(`Generated sitemap.xml with ${routes.length} static URLs.`);
