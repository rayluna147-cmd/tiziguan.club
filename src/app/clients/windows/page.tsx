import type { Metadata } from 'next';
import { getSectionArticles } from '@/lib/content';
import { SectionHub } from '@/components/SectionHub';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Windows机场客户端指南：Clash Verge与v2rayN安装教程｜梯子馆',
  description: '适用于 Windows 10/11 的主流开源代理客户端推荐、订阅导入与系统代理设置。',
  alternates: { canonical: canonicalUrl('/clients/windows/') },
};

export default function Page() {
  const allow = new Set(["clash-verge-jiaocheng","v2rayn-jiaocheng","sing-box-jiaocheng","xieyi-ss-v2ray-trojan"]);
  const articles = getSectionArticles('clients').filter((a) => allow.has(a.slug));
  return (
    <SectionHub
      code="CLIENTS · PLATFORM GUIDE"
      title="Windows 机场客户端指南"
      description="适用于 Windows 10/11 的主流开源代理客户端推荐、订阅导入与系统代理设置。"
      pathUrl="/clients/windows/"
      articles={articles}
      extraLinks={[
        { label: '返回全部客户端', href: '/clients/' },
        { label: '梯子推荐核心指南', href: '/tizi-tuijian/' },
        { label: '故障排查中心', href: '/troubleshooting/' },
      ]}
    />
  );
}
