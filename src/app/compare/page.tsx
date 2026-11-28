import type { Metadata } from 'next';
import { getSectionArticles } from '@/lib/content';
import { SectionHub } from '@/components/SectionHub';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: '机场对比中心：机场vsVPN、机场vsVPS与品牌参数对比｜梯子馆',
  description: '具有独立决策价值的横向对比文章，拒绝换词凑数。',
  alternates: { canonical: canonicalUrl('/compare/') },
};

export default function Page() {
  const articles = getSectionArticles('compare');
  return (
    <SectionHub
      code="SECTION · COMPARISONS"
      title="网络工具与品牌比较中心"
      description="具有独立决策价值的横向对比文章，拒绝换词凑数。"
      pathUrl="/compare/"
      articles={articles}
      
    />
  );
}
