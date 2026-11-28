import fs from 'node:fs';
import path from 'node:path';

const isDryRun = !process.argv.includes('--live');
const registryPath = path.join(process.cwd(), 'URL_REGISTRY.json');

if (!fs.existsSync(registryPath)) {
  console.error('URL_REGISTRY.json not found. Run npm run build first.');
  process.exit(1);
}

const registry = JSON.parse(fs.readFileSync(registryPath, 'utf8'));
const key = process.env.INDEXNOW_KEY || 'tiziguan2026clubindexnowkey00001';
const payload = {
  host: 'tiziguan.club',
  key,
  keyLocation: `https://tiziguan.club/${key}.txt`,
  urlList: registry.urls.map((u) => u.canonical),
};

if (isDryRun) {
  console.log('[IndexNow DRY-RUN] Payload ready for https://api.indexnow.org/indexnow');
  console.log(`Host: ${payload.host}`);
  console.log(`KeyLocation: ${payload.keyLocation}`);
  console.log(`URL Count: ${payload.urlList.length}`);
  console.log('Sample URLs:', payload.urlList.slice(0, 5));
  console.log('To submit live after deploying to tiziguan.club, run: node scripts/indexnow-submit.mjs --live');
  process.exit(0);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});
console.log('IndexNow HTTP status:', res.status);
