import type { Metadata } from 'next';
import { getSectionArticles } from '@/lib/content';
import { SectionHub } from '@/components/SectionHub';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: '机场价格与套餐研究：月付、季付、年付与优惠码档案｜梯子馆',
  description: '透明对比月付/季付/年付成本、一次性流量包与每月重置规则，收录已核实优惠码。',
  alternates: { canonical: canonicalUrl('/pricing/') },
};

export default function Page() {
  const articles = getSectionArticles('pricing');
  return (
    <SectionHub
      code="SECTION 08 · PRICING RESEARCH"
      title="套餐价格研究"
      description="透明对比月付/季付/年付成本、一次性流量包与每月重置规则，收录已核实优惠码。"
      pathUrl="/pricing/"
      articles={articles}
      
    />
  );
}
