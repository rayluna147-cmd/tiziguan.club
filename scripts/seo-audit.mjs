import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'out');

function walkHtml(dir, base = '') {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('_') || entry.name === 'pagefind') continue;
    const full = path.join(dir, entry.name);
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...walkHtml(full, rel));
    } else if (entry.name === 'index.html') {
      results.push({ route: base ? `/${base}/` : '/', file: full });
    }
  }
  return results;
}

const pages = walkHtml(OUT).filter((p) => !p.route.includes('/404/'));
const titles = new Map();
const descs = new Map();
const issues = [];

for (const p of pages) {
  const html = fs.readFileSync(p.file, 'utf8');
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;

  const title = titleMatch ? titleMatch[1].trim() : '';
  const desc = descMatch ? descMatch[1].trim() : '';

  if (!title) issues.push(`Missing <title>: ${p.route}`);
  if (!desc) issues.push(`Missing meta description: ${p.route}`);
  if (h1Count !== 1) issues.push(`Expected 1 <h1>, found ${h1Count}: ${p.route}`);
  if (!canonicalMatch) issues.push(`Missing canonical: ${p.route}`);

  if (title) {
    if (titles.has(title)) issues.push(`Duplicate title "${title}" on ${p.route} and ${titles.get(title)}`);
    titles.set(title, p.route);
  }
  if (desc) {
    if (descs.has(desc)) issues.push(`Duplicate description on ${p.route} and ${descs.get(desc)}`);
    descs.set(desc, p.route);
  }

  // Check affiliate links have rel="nofollow sponsored noopener"
  const affLinks = html.match(/<a[^>]+(aff\.|code=)[^>]*>/gi) || [];
  for (const tag of affLinks) {
    if (!tag.includes('nofollow') || !tag.includes('sponsored')) {
      issues.push(`Affiliate link missing rel="nofollow sponsored": ${p.route}`);
    }
  }

  // Check static text exists (no-JS readability)
  const textLen = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, '').trim().length;
  if (textLen < 200) {
    issues.push(`Suspiciously thin HTML content (${textLen} chars): ${p.route}`);
  }
}

for (const reqFile of ['sitemap.xml', 'robots.txt', 'rss.xml', '404.html', 'pagefind/pagefind.js']) {
  if (!fs.existsSync(path.join(OUT, reqFile))) {
    issues.push(`Missing required build artifact: out/${reqFile}`);
  }
}

console.log(`SEO Audit scanned ${pages.length} static HTML pages.`);
if (issues.length > 0) {
  console.error(`Found ${issues.length} SEO issues:`);
  issues.slice(0, 30).forEach((i) => console.error(`  - ${i}`));
  process.exit(1);
}
console.log('SEO Audit PASSED with 0 issues!');
