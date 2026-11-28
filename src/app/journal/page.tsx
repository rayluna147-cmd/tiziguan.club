import type { Metadata } from 'next';
import { getSectionArticles } from '@/lib/content';
import { SectionHub } from '@/components/SectionHub';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: '最新文章与编辑部观察｜梯子馆',
  description: '梯子馆编辑部发刊词、行业观察与资料可信度阅读指南。',
  alternates: { canonical: canonicalUrl('/journal/') },
};

export default function Page() {
  const articles = getSectionArticles('journal');
  return (
    <SectionHub
      code="SECTION 10 · JOURNAL"
      title="编辑部最新文章"
      description="梯子馆编辑部发刊词、行业观察与资料可信度阅读指南。"
      pathUrl="/journal/"
      articles={articles}
      
    />
  );
}
