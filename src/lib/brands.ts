import brandDataRaw from '../../BRAND_DATABASE.json';

export interface BrandPlan {
  name: string;
  billingCycle: string;
  originalPriceCNY: number;
  trafficGB: number;
  resetRule: string;
  pricePerGB: number;
  credibility: string;
}

export interface BrandRecord {
  id: number;
  archiveCode: string;
  name: string;
  englishName: string;
  slug: string;
  editorialRank: number | null;
  isPriority: boolean;
  category: string;
  status: string;
  affiliateUrl: string | null;
  promoCode: string | null;
  plans: BrandPlan[];
  deviceLimit: string;
  lineInfo: string;
  protocolInfo: string;
  clients: string[];
  aiSupport: string;
  streamingSupport: string;
  historicalSpeedTest: string | null;
  testSource: string;
  testDate: string | null;
  verificationStatus: string;
  dataSource: string;
  updatedAt: string;
  editorialSummary: string;
  hasReview: boolean;
}

export const BRAND_META = brandDataRaw.meta;
export const ALL_BRANDS: BrandRecord[] = brandDataRaw.brands as BrandRecord[];

export function getPriorityBrands(): BrandRecord[] {
  return ALL_BRANDS.filter((b) => b.isPriority).sort(
    (a, b) => (a.editorialRank ?? 99) - (b.editorialRank ?? 99)
  );
}

export function getArchiveOnlyBrands(): BrandRecord[] {
  return ALL_BRANDS.filter((b) => !b.isPriority).sort((a, b) => a.id - b.id);
}

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return ALL_BRANDS.find((b) => b.slug === slug);
}
