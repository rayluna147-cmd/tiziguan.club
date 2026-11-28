import type { Metadata } from 'next';
import { getSectionArticles } from '@/lib/content';
import { SectionHub } from '@/components/SectionHub';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: '梯子百科：电脑梯子、手机梯子、免费梯子与入门知识｜梯子馆',
  description: '面向初次使用跨境网络工具用户的梯子百科：电脑与手机配置差异、免费梯子风险与15-25元月付预算指南。',
  alternates: { canonical: canonicalUrl('/tizi-baike/') },
};

export default function Page() {
  const articles = getSectionArticles('tizi-baike');
  return (
    <SectionHub
      code="SECTION · TIZI ENCYCLOPEDIA"
      title="梯子百科"
      description="面向初次使用跨境网络工具用户的梯子百科：电脑与手机配置差异、免费梯子风险与15-25元月付预算指南。"
      pathUrl="/tizi-baike/"
      articles={articles}
      
    />
  );
}
