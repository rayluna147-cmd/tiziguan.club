import type { Metadata } from 'next';
import { getSectionArticles } from '@/lib/content';
import { SectionHub } from '@/components/SectionHub';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'iOS机场iPhone客户端指南：Shadowrocket、Quantumult X与Stash｜梯子馆',
  description: 'iPhone 与 iPad 代理客户端购买价格说明、非大陆区 Apple ID 注意事项与导入步骤。',
  alternates: { canonical: canonicalUrl('/clients/ios/') },
};

export default function Page() {
  const allow = new Set(["shadowrocket-jiaocheng","quantumult-x-stash","sing-box-jiaocheng"]);
  const articles = getSectionArticles('clients').filter((a) => allow.has(a.slug));
  return (
    <SectionHub
      code="CLIENTS · PLATFORM GUIDE"
      title="iOS / iPhone 机场客户端指南"
      description="iPhone 与 iPad 代理客户端购买价格说明、非大陆区 Apple ID 注意事项与导入步骤。"
      pathUrl="/clients/ios/"
      articles={articles}
      extraLinks={[
        { label: '返回全部客户端', href: '/clients/' },
        { label: '梯子推荐核心指南', href: '/tizi-tuijian/' },
        { label: '故障排查中心', href: '/troubleshooting/' },
      ]}
    />
  );
}
