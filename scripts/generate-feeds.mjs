import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'out');
const DOMAIN = 'https://tiziguan.club';
const LASTMOD = '2026-11-28';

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
      const route = base ? `/${base}/` : '/';
      results.push({ route, file: full });
    }
  }
  return results;
}

const pages = walkHtml(OUT).filter((p) => !p.route.includes('/404/'));

// 1. URL_REGISTRY.json
const urlRegistry = {
  domain: DOMAIN,
  updatedAt: LASTMOD,
  totalPublicPages: pages.length,
  urls: pages.map((p) => ({
    path: p.route,
    canonical: `${DOMAIN}${p.route}`,
    lastmod: LASTMOD,
  })),
};
fs.writeFileSync(path.join(ROOT, 'URL_REGISTRY.json'), JSON.stringify(urlRegistry, null, 2));

// 2. sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map((p) => {
    const priority =
      p.route === '/' || p.route === '/jichang-tuijian/' || p.route === '/tizi-tuijian/'
        ? '1.0'
        : p.route.split('/').length <= 3
        ? '0.8'
        : '0.7';
    return `  <url>
    <loc>${DOMAIN}${p.route}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), sitemapXml, 'utf8');

// 3. robots.txt
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${DOMAIN}/sitemap.xml
`;
fs.writeFileSync(path.join(OUT, 'robots.txt'), robotsTxt, 'utf8');

// 4. rss.xml
const rssItems = pages
  .filter((p) => p.route !== '/')
  .slice(0, 40)
  .map((p) => {
    const html = fs.readFileSync(p.file, 'utf8');
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    const title = (titleMatch ? titleMatch[1] : p.route).replace(/&/g, '&amp;');
    const desc = (descMatch ? descMatch[1] : '').replace(/&/g, '&amp;');
    return `    <item>
      <title>${title}</title>
      <link>${DOMAIN}${p.route}</link>
      <guid>${DOMAIN}${p.route}</guid>
      <pubDate>Sat, 28 Nov 2026 10:00:00 +0800</pubDate>
      <description>${desc}</description>
    </item>`;
  })
  .join('\n');

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>梯子馆 TIZIGUAN CLUB</title>
    <link>${DOMAIN}/</link>
    <description>THE XEROX INTERNET FIELD GUIDE / 机场推荐、梯子推荐、AI使用教程与网络工具独立出版物</description>
    <language>zh-cn</language>
    <lastBuildDate>Sat, 28 Nov 2026 10:00:00 +0800</lastBuildDate>
${rssItems}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(OUT, 'rss.xml'), rssXml, 'utf8');

// 5. IndexNow placeholder key file (replace with your production key before live submit)
const indexNowKey = 'tiziguan2026clubindexnowkey00001';
fs.writeFileSync(path.join(OUT, `${indexNowKey}.txt`), indexNowKey, 'utf8');

console.log(`Generated sitemap.xml (${pages.length} URLs), robots.txt, rss.xml, URL_REGISTRY.json, and IndexNow key file.`);
