import type { Metadata } from 'next';
import { getSectionArticles } from '@/lib/content';
import { SectionHub } from '@/components/SectionHub';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'AI使用教程：ChatGPT、Claude、Gemini办公与效率指南｜梯子馆',
  description: '独立于机场推广的 AI 实用教程专栏：覆盖 ChatGPT、Claude、Gemini 新手入门、提示词框架、数据分析、编程辅助与隐私安全。',
  alternates: { canonical: canonicalUrl('/ai-jiaocheng/') },
};

export default function Page() {
  const articles = getSectionArticles('ai-jiaocheng');
  return (
    <SectionHub
      code="SECTION 04 · AI FIELD NOTES"
      title="AI使用教程"
      description="独立于机场推广的 AI 实用教程专栏：覆盖 ChatGPT、Claude、Gemini 新手入门、提示词框架、数据分析、编程辅助与隐私安全。"
      pathUrl="/ai-jiaocheng/"
      articles={articles}
      
    />
  );
}
