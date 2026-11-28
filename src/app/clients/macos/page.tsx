import type { Metadata } from 'next';
import { getSectionArticles } from '@/lib/content';
import { SectionHub } from '@/components/SectionHub';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Mac机场客户端指南：macOS Clash Verge与Stash配置｜梯子馆',
  description: '面向 Apple Silicon 与 Intel Mac 用户的代理客户端选择与配置要点。',
  alternates: { canonical: canonicalUrl('/clients/macos/') },
};

export default function Page() {
  const allow = new Set(["clash-verge-jiaocheng","sing-box-jiaocheng","xieyi-ss-v2ray-trojan"]);
  const articles = getSectionArticles('clients').filter((a) => allow.has(a.slug));
  return (
    <SectionHub
      code="CLIENTS · PLATFORM GUIDE"
      title="macOS 机场客户端指南"
      description="面向 Apple Silicon 与 Intel Mac 用户的代理客户端选择与配置要点。"
      pathUrl="/clients/macos/"
      articles={articles}
      extraLinks={[
        { label: '返回全部客户端', href: '/clients/' },
        { label: '梯子推荐核心指南', href: '/tizi-tuijian/' },
        { label: '故障排查中心', href: '/troubleshooting/' },
      ]}
    />
  );
}
