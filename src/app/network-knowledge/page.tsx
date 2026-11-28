import type { Metadata } from 'next';
import { getSectionArticles } from '@/lib/content';
import { SectionHub } from '@/components/SectionHub';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: '网络基础知识：IPLC专线、BGP中转、原生IP与DNS原理｜梯子馆',
  description: '深入浅出讲解 IPLC/IEPL、BGP、中转直连、原生IP/家宽IP/住宅IP 与 DNS/延迟/丢包原理。',
  alternates: { canonical: canonicalUrl('/network-knowledge/') },
};

export default function Page() {
  const articles = getSectionArticles('network-knowledge');
  return (
    <SectionHub
      code="SECTION 09 · NETWORK RESEARCH"
      title="网络基础知识"
      description="深入浅出讲解 IPLC/IEPL、BGP、中转直连、原生IP/家宽IP/住宅IP 与 DNS/延迟/丢包原理。"
      pathUrl="/network-knowledge/"
      articles={articles}
      
    />
  );
}
