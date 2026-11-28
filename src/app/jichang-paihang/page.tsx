import type { Metadata } from 'next';
import Link from 'next/link';
import { getPriorityBrands } from '@/lib/brands';
import { BrandComparisonFilter } from '@/components/InteractiveTools';
import { buildBreadcrumbJsonLd, canonicalUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: '2026机场排行榜与品牌参数对比｜梯子馆',
  description: '梯子馆2026机场排行榜：按编辑推荐顺序与可交互参数筛选器，透明展示光年梯、极连云、快狸、速界、边缘节点、可信云的月付价格与月流量。',
  alternates: { canonical: canonicalUrl('/jichang-paihang/') },
};

export default function Page() {
  const priority = getPriorityBrands();
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: '首页', path: '/' },
    { name: '机场推荐', path: '/jichang-tuijian/' },
    { name: '机场排行榜', path: '/jichang-paihang/' },
  ]);

  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '56px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <nav aria-label="面包屑" className="mono-label" style={{ marginBottom: '16px', color: '#555248' }}>
        <Link href="/">首页</Link> / <Link href="/jichang-tuijian/">机场推荐</Link> / <span>机场排行榜</span>
      </nav>
      <header style={{ borderTop: '3px solid var(--riso-red)', borderBottom: '2px solid var(--xerox-black)', padding: '24px 0', marginBottom: '24px' }}>
        <div className="mono-label" style={{ color: 'var(--riso-red)' }}>RANKING · 透明参数排行</div>
        <h1 className="ink-misreg" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)', margin: '8px 0 12px' }}>
          机场排行榜：按预算、月流量与单价透明排序
        </h1>
        <p style={{ maxWidth: '800px', margin: 0 }}>
          默认展示 6 家重点推广品牌的编辑推荐顺序；你可以随时点击下方按钮按月付价格、总流量或每 GB 成本重新排序。{SITE.affiliateDisclosure}
        </p>
      </header>
      <BrandComparisonFilter brands={priority} />
      <div style={{ marginTop: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <Link href="/jichang-tuijian/" className="stamp-btn stamp-btn-red">阅读机场推荐完整指南 →</Link>
        <Link href="/jichang-daquan/" className="stamp-btn">查看 29 家机场大全与导航</Link>
      </div>
    </div>
  );
}
