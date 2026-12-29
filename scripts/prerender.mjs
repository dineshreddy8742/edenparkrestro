// Runs after `vite build`. Writes every page as real HTML, so Google and AI bots can read it
// without running JavaScript, plus sitemap.xml and llms.txt.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const out = resolve(process.argv[2] ?? 'dist');
const ssr = resolve('dist-ssr');
const { PAGES, SITE, llmsText, render, structuredData } = await import(pathToFileURL(resolve(ssr, 'entry-server.js')).href);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const template = readFileSync(resolve(out, 'index.html'), 'utf8');
const HEAD = /<!--page-head-->[\s\S]*<!--\/page-head-->/;
const ROOT = '<div id="root"></div>';
if (!HEAD.test(template) || !template.includes(ROOT)) throw new Error('index.html has lost its page-head markers or #root');

const head = (page) => {
  const { title, description, keywords, path } = PAGES[page];
  if (description.length < 25 || description.length > 160) throw new Error(`${page}: description is ${description.length} characters, search engines want 25 to 160`);
  const t = esc(title), d = esc(description), url = SITE + path, image = `${SITE}/assets/images/share.jpg`;
  if (page === 'notFound') return `<title>${t}</title>\n    <meta name="description" content="${d}" />\n    <meta name="robots" content="noindex" />`;
  const data = JSON.stringify(structuredData(page)).replace(/</g, '\\u003c');
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    `<meta name="keywords" content="${esc(keywords)}" />`,
    '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />',
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="The Eden Park" />',
    '<meta property="og:locale" content="en_IN" />',
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${data}</script>`,
  ].join('\n    ');
};

for (const page of Object.keys(PAGES)) {
  const html = template.replace(HEAD, () => head(page)).replace(ROOT, () => `<div id="root">${render(page)}</div>`);
  const file = PAGES[page].path === '/' ? 'index.html' : `${PAGES[page].path.slice(1)}.html`;
  writeFileSync(resolve(out, file), html);
  console.log(`prerendered ${file} (${Math.round(html.length / 1024)} KB)`);
}

const urls = Object.keys(PAGES).filter((p) => p !== 'notFound').map((p) => `  <url><loc>${SITE}${PAGES[p].path}</loc></url>`);
writeFileSync(resolve(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
writeFileSync(resolve(out, 'llms.txt'), llmsText());
rmSync(ssr, { recursive: true, force: true });
