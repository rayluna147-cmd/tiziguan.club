import type { Metadata } from 'next';
import { getSectionArticles } from '@/lib/content';
import { SectionHub } from '@/components/SectionHub';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Android机场安卓客户端大全：v2rayNG与sing-box教程｜梯子馆',
  description: '免费开源安卓代理客户端下载架构说明（arm64-v8a）与分流配置教程。',
  alternates: { canonical: canonicalUrl('/clients/android/') },
};

export default function Page() {
  const allow = new Set(["v2rayng-jiaocheng","sing-box-jiaocheng","xieyi-ss-v2ray-trojan"]);
  const articles = getSectionArticles('clients').filter((a) => allow.has(a.slug));
  return (
    <SectionHub
      code="CLIENTS · PLATFORM GUIDE"
      title="Android 安卓机场客户端指南"
      description="免费开源安卓代理客户端下载架构说明（arm64-v8a）与分流配置教程。"
      pathUrl="/clients/android/"
      articles={articles}
      extraLinks={[
        { label: '返回全部客户端', href: '/clients/' },
        { label: '梯子推荐核心指南', href: '/tizi-tuijian/' },
        { label: '故障排查中心', href: '/troubleshooting/' },
      ]}
    />
  );
}
