#!/usr/bin/env node
import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const site = 'https://scansportscards.com';
let failed = 0;

function fail(msg) {
  failed += 1;
  console.error('FAIL', msg);
}

function decode(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function ok(msg) {
  console.log('OK  ', msg);
}

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

async function walkHtml(dir, acc = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) await walkHtml(p, acc);
    else if (e.name.endsWith('.html')) acc.push(p);
  }
  return acc;
}

function locToFile(loc) {
  const u = new URL(loc);
  let path = u.pathname;
  if (path === '/') return join(dist, 'index.html');
  if (path.endsWith('/')) path = path.slice(0, -1);
  return join(dist, path.replace(/^\//, ''), 'index.html');
}

function isRedirectHtml(html) {
  return /http-equiv=["']refresh["']/i.test(html);
}

const allHtml = await walkHtml(dist);
const htmlFiles = [];
for (const file of allHtml) {
  const html = await readFile(file, 'utf8');
  if (isRedirectHtml(html)) continue;
  htmlFiles.push(file);
}
if (htmlFiles.length === 0) {
  fail('no HTML in dist/');
  process.exit(1);
}

const homepage = join(dist, 'index.html');
const homeHtml = await readFile(homepage, 'utf8');

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const rel = file.slice(dist.length);
  const h1s = html.match(/<h1\b[^>]*>/g) || [];
  if (h1s.length !== 1) fail(`${rel} has ${h1s.length} H1s`);

  const levels = [...html.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  let prev = 0;
  for (const lvl of levels) {
    if (prev && lvl > prev + 1) {
      fail(`${rel} skipped heading level h${prev} -> h${lvl}`);
      break;
    }
    prev = lvl;
  }

  const title = decode((html.match(/<title>([^<]*)<\/title>/i) || [])[1] || '');
  if (!title) fail(`${rel} missing title`);
  else if ([...title].length > 60) fail(`${rel} title ${[...title].length} > 60: ${title}`);

  const meta = decode((html.match(/<meta name="description" content="([^"]*)"/i) || [])[1] || '');
  if (!meta) fail(`${rel} missing meta description`);
  else if ([...meta].length > 155) fail(`${rel} meta ${[...meta].length} > 155: ${meta}`);

  const canon = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!canon) fail(`${rel} missing canonical`);
  else if (!canon[1].startsWith(site)) fail(`${rel} canonical off-domain ${canon[1]}`);

  const jsonBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  for (const [, raw] of jsonBlocks) {
    try {
      JSON.parse(raw);
    } catch {
      fail(`${rel} JSON-LD parse error`);
    }
  }

  if (html.includes('\u2014')) fail(`${rel} contains em dash`);
}

ok(`${htmlFiles.length} HTML files: one H1, heading order, title <=60, meta <=155, canonical, JSON-LD parse, no em dash`);

const summaries = [...homeHtml.matchAll(/<summary>([^<]+)<\/summary>/g)].map((m) => m[1].trim());
const faqBlock = [...homeHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map((m) => JSON.parse(m[1]))
  .find((j) => j['@type'] === 'FAQPage');
if (!faqBlock) fail('homepage missing FAQPage JSON-LD');
else {
  const names = faqBlock.mainEntity.map((q) => q.name);
  if (summaries.length !== names.length) fail(`homepage FAQ count HTML ${summaries.length} vs JSON-LD ${names.length}`);
  for (let i = 0; i < names.length; i += 1) {
    if (summaries[i] !== names[i]) fail(`FAQ mismatch: HTML "${summaries[i]}" vs JSON-LD "${names[i]}"`);
  }
  ok(`homepage FAQ ${names.length} questions match JSON-LD`);
}

const skipExt = new Set(['http:', 'https:', 'mailto:', 'tel:']);
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const rel = file.slice(dist.length);
  const refs = [...html.matchAll(/\b(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (ref.startsWith('#') || ref.startsWith('data:') || skipExt.has(new URL(ref, site).protocol)) continue;
    if (ref.startsWith('http') && !ref.startsWith(site)) continue;
    const url = ref.startsWith('http') ? new URL(ref) : new URL(ref, site);
    let disk;
    if (url.pathname === '/') disk = join(dist, 'index.html');
    else if (url.pathname.includes('.')) disk = join(dist, url.pathname.replace(/^\//, ''));
    else disk = join(dist, url.pathname.replace(/^\//, ''), 'index.html');
    if (!(await exists(disk))) fail(`${rel} broken ${ref} -> ${disk.slice(dist.length)}`);
  }
}
ok('internal href/src resolve');

const sitemapFiles = ['sitemap-index.xml', 'sitemap-0.xml'].map((f) => join(dist, f));
for (const f of sitemapFiles) {
  if (!(await exists(f))) fail(`missing ${f.slice(dist.length)}`);
}
const sm = await readFile(join(dist, 'sitemap-0.xml'), 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const loc of locs) {
  const disk = locToFile(loc);
  if (!(await exists(disk))) fail(`sitemap loc missing file ${loc}`);
}
const requiredLocs = [
  `${site}/baseball-cards-worth-money`,
  `${site}/football-cards-worth-money`,
  `${site}/card-grading-app`,
  `${site}/rookie-card-values`,
  `${site}/rookie-card-values/aaron-judge`,
  `${site}/rookie-card-values/mike-trout`,
  `${site}/rookie-card-values/michael-jordan`,
  `${site}/rookie-card-values/babe-ruth`,
];
for (const loc of requiredLocs) {
  if (!locs.includes(loc)) fail(`sitemap missing ${loc}`);
}
ok(`sitemap ${locs.length} locs exist on disk`);

for (const [, loc, lastmod] of sm.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)) {
  if (!lastmod) {
    fail(`sitemap ${loc} has no lastmod`);
    continue;
  }
  const page = await readFile(locToFile(loc), 'utf8');
  const modified = (page.match(/"dateModified":"([^"]+)"/) || [])[1];
  if (modified && !lastmod.startsWith(modified)) fail(`sitemap ${loc} lastmod ${lastmod} differs from page dateModified ${modified}`);
}
ok('sitemap lastmod matches dateModified on each page');

const astroCfg = await readFile(join(root, 'astro.config.mjs'), 'utf8');
const vercelCfg = await readFile(join(root, 'vercel.json'), 'utf8');
if (!astroCfg.includes("'/sitemap.xml'")) fail('astro.config.mjs missing /sitemap.xml redirect');
if (!vercelCfg.includes('/sitemap.xml')) fail('vercel.json missing /sitemap.xml redirect');
else ok('/sitemap.xml redirects to /sitemap-index.xml');

if (!(await exists(join(dist, 'robots.txt')))) fail('robots.txt missing');
else ok('robots.txt present');

const usedImages = new Set();
// Tool pages are web apps, not articles: they carry WebApplication schema and no feature image.
const toolPages = ['card-grading-calculator'];
const isToolPage = (f) => toolPages.some((slug) => f.slice(dist.length) === `/${slug}/index.html`);
const guidePages = htmlFiles.filter((f) => {
  const rel = f.slice(dist.length);
  return rel !== '/index.html' && !rel.endsWith('/404.html') && rel.endsWith('/index.html') && !isToolPage(f);
});
for (const page of guidePages) {
  const slug = page.slice(dist.length).replace(/^\//, '').replace(/\/index\.html$/, '');
  const html = await readFile(page, 'utf8');
  const og = html.match(/property="og:image" content="([^"]+)"/);
  const tw = html.match(/name="twitter:image" content="([^"]+)"/);
  const article = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((m) => JSON.parse(m[1]))
    .find((j) => j['@type'] === 'Article');
  if (!og) fail(`${slug} missing og:image`);
  if (!tw) fail(`${slug} missing twitter:image`);
  if (og && tw && og[1] !== tw[1]) fail(`${slug} og/twitter image mismatch`);
  if (!article) fail(`${slug} missing Article JSON-LD`);
  else if (og && article.image !== og[1]) fail(`${slug} Article.image ${article.image}`);
  const imgPath = og ? new URL(og[1]).pathname : '';
  if (imgPath) {
    if (usedImages.has(imgPath)) fail(`${slug} reuses feature image ${imgPath}`);
    usedImages.add(imgPath);
    const srcDisk = join(root, 'public', imgPath.replace(/^\//, ''));
    const built = join(dist, imgPath.replace(/^\//, ''));
    if (!(await exists(srcDisk)) && !(await exists(built))) fail(`${slug} missing image file ${imgPath}`);
    const width = Number(html.match(/class="article-hero__image"[^>]*width="(\d+)"/)?.[1]);
    const height = Number(html.match(/class="article-hero__image"[^>]*height="(\d+)"/)?.[1]);
    if (!width || !height) fail(`${slug} feature img missing width/height`);
    else if (!(width > height)) fail(`${slug} feature image not landscape (${width}x${height})`);
  }
}
ok(`${guidePages.length} guides have unique landscape feature images wired to hero/OG/Twitter/Article`);

for (const slug of toolPages) {
  const file = join(dist, slug, 'index.html');
  if (!(await exists(file))) {
    fail(`tool page /${slug} missing from dist`);
    continue;
  }
  const html = await readFile(file, 'utf8');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) =>
    JSON.parse(m[1]),
  );
  for (const type of ['WebApplication', 'FAQPage', 'BreadcrumbList']) {
    if (!blocks.some((b) => b['@type'] === type)) fail(`${slug} missing ${type} JSON-LD`);
  }
  const app = blocks.find((b) => b['@type'] === 'WebApplication');
  if (app && app.url !== `${site}/${slug}`) fail(`${slug} WebApplication.url ${app.url}`);
  const faq = blocks.find((b) => b['@type'] === 'FAQPage');
  const faqHtml = html.slice(html.indexOf('<div class="faq"'));
  const shown = [...faqHtml.matchAll(/<summary>([^<]+)<\/summary>/g)].map((m) => decode(m[1].trim()));
  const names = faq ? faq.mainEntity.map((q) => q.name) : [];
  if (shown.length !== names.length) fail(`${slug} FAQ count HTML ${shown.length} vs JSON-LD ${names.length}`);
  for (let i = 0; i < names.length; i += 1) {
    if (shown[i] !== names[i]) fail(`${slug} FAQ mismatch: HTML "${shown[i]}" vs JSON-LD "${names[i]}"`);
  }
  const canon = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!canon || canon[1] !== `${site}/${slug}`) fail(`${slug} canonical ${canon?.[1]}`);
  const og = html.match(/property="og:image" content="([^"]+)"/);
  if (!og || !(await exists(join(dist, new URL(og[1]).pathname.replace(/^\//, ''))))) fail(`${slug} og:image missing`);
  if (!locs.includes(`${site}/${slug}`)) fail(`sitemap missing ${site}/${slug}`);
  if (!homeHtml.includes(`href="/${slug}"`)) fail(`homepage does not link /${slug}`);
  const linkers = [];
  for (const other of guidePages) {
    const body = (await readFile(other, 'utf8')).split('<footer')[0];
    if (body.includes(`href="/${slug}`)) linkers.push(other.slice(dist.length));
  }
  if (linkers.length === 0) fail(`no guide links to /${slug} in its body`);
  ok(`tool /${slug}: WebApplication + FAQPage + BreadcrumbList, FAQ ${names.length} match, canonical, og:image, sitemap, ${linkers.length} in-body guide links`);
}

if (failed) {
  console.error(`\n${failed} failure(s)`);
  process.exit(1);
}
console.log('\nvalidate-site: all checks passed');
