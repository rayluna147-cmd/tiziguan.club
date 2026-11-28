import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const brandDb = JSON.parse(fs.readFileSync(path.join(ROOT, 'BRAND_DATABASE.json'), 'utf8'));
const brandLinks = JSON.parse(fs.readFileSync(path.join(ROOT, 'BRAND_LINKS.json'), 'utf8'));
const kwReg = JSON.parse(fs.readFileSync(path.join(ROOT, 'KEYWORD_REGISTRY.json'), 'utf8'));

let errors = 0;

if (brandDb.brands.length !== 29) {
  console.error(`ERROR: Expected 29 brands, got ${brandDb.brands.length}`);
  errors++;
}

const expectedPriority = [
  { slug: 'guangnianti', rank: 1, price: 18, traffic: 120, code: 'GNT80' },
  { slug: 'jilianyun', rank: 2, price: 18, traffic: 100, code: 'JLY888' },
  { slug: 'kuaili', rank: 3, price: 15, traffic: 50, code: 'kl888' },
  { slug: 'sujie', rank: 4, price: 15, traffic: 50, code: 'sujie888' },
  { slug: 'edgenova', rank: 5, price: 25, traffic: 100, code: 'xk808' },
  { slug: 'kexinyun', rank: 6, price: 15, traffic: 60, code: 'kxy80' },
];

for (const exp of expectedPriority) {
  const b = brandDb.brands.find((x) => x.slug === exp.slug);
  if (!b) {
    console.error(`ERROR: Missing priority brand ${exp.slug}`);
    errors++;
    continue;
  }
  const p = b.plans[0];
  if (
    b.editorialRank !== exp.rank ||
    p?.originalPriceCNY !== exp.price ||
    p?.trafficGB !== exp.traffic ||
    b.promoCode !== exp.code ||
    b.affiliateUrl !== brandLinks.links[exp.slug]?.url
  ) {
    console.error(`ERROR: Mismatch in priority brand ${exp.slug}`);
    errors++;
  }
}

const archiveBrands = brandDb.brands.filter((b) => !b.isPriority);
for (const b of archiveBrands) {
  if (b.affiliateUrl !== null || b.plans.length > 0) {
    console.error(`ERROR: Archive-only brand ${b.slug} should not have fabricated links or plans before PDF import.`);
    errors++;
  }
}

if (kwReg.entries.length < 25) {
  console.error(`ERROR: KEYWORD_REGISTRY.json has too few entries (${kwReg.entries.length})`);
  errors++;
}

if (errors > 0) {
  console.error(`Validation failed with ${errors} errors.`);
  process.exit(1);
}

console.log(`Data validation PASSED: 29 brands (6 verified priority + 23 clean archive), ${kwReg.entries.length} keyword clusters.`);
