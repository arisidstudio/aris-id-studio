// Writes public/sitemap.xml from the site's indexable routes. Runs before every build.
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE_URL = 'https://www.arisidstudio.com';

const { PROJECTS, SERIES } = await import(pathToFileURL(path.join(root, 'src/site/data.js')).href);

const routes = [
  '/',
  '/design',
  '/design/projets',
  ...PROJECTS.map((p) => `/design/projets/${p.slug}`),
  '/design/services',
  '/design/contact',
  '/photo',
  '/photo/series',
  ...SERIES.map((s) => `/photo/series/${s.slug}`),
  '/photo/seances',
  '/photo/reserver',
  '/a-propos',
  '/mentions-legales',
];

const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${SITE_URL}${r}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;

await writeFile(path.join(root, 'public/sitemap.xml'), xml);
console.log(`sitemap.xml : ${routes.length} URL`);
