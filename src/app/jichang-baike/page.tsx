import type { Metadata } from 'next';
import { getSectionArticles } from '@/lib/content';
import { SectionHub } from '@/components/SectionHub';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: '机场百科：订阅、节点、倍率、避坑与隐私科普｜梯子馆',
  description: '从小白到进阶用户的机场基础知识库：涵盖订阅链接、流量倍率、多设备限制、跑路判断、测速方法与审计隐私。',
  alternates: { canonical: canonicalUrl('/jichang-baike/') },
};

export default function Page() {
  const articles = getSectionArticles('jichang-baike');
  return (
    <SectionHub
      code="SECTION 03 · ENCYCLOPEDIA"
      title="机场百科"
      description="从小白到进阶用户的机场基础知识库：涵盖订阅链接、流量倍率、多设备限制、跑路判断、测速方法与审计隐私。"
      pathUrl="/jichang-baike/"
      articles={articles}
      
    />
  );
}
