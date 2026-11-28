import type { Metadata } from 'next';
import { getSectionArticles } from '@/lib/content';
import { SectionHub } from '@/components/SectionHub';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: '机场品牌深度评测中心：6家重点品牌客观拆解｜梯子馆',
  description: '针对光年梯、极连云、快狸、速界、边缘节点、可信云的独立深度评测，明确区分编辑推荐顺序与实测资料状态。',
  alternates: { canonical: canonicalUrl('/reviews/') },
};

export default function Page() {
  const articles = getSectionArticles('reviews');
  return (
    <SectionHub
      code="SECTION · BRAND REVIEWS"
      title="机场品牌测评中心"
      description="针对光年梯、极连云、快狸、速界、边缘节点、可信云的独立深度评测，明确区分编辑推荐顺序与实测资料状态。"
      pathUrl="/reviews/"
      articles={articles}
      
    />
  );
}
