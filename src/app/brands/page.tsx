import type { Metadata } from 'next';
import Link from 'next/link';
import { ALL_BRANDS, getPriorityBrands, getArchiveOnlyBrands, BRAND_META } from '@/lib/brands';
import { buildBreadcrumbJsonLd, canonicalUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: '29家机场品牌档案库：价格、优惠码与核实状态索引｜梯子馆',
  description:
    '梯子馆完整收录 29 家机场品牌档案：包含光年梯、极连云、快狸、速界、边缘节点、可信云 6 家重点推广品牌及 23 家纯建档品牌。',
  alternates: { canonical: canonicalUrl('/brands/') },
};

export default function BrandsPage() {
  const priority = getPriorityBrands();
  const archiveOnly = getArchiveOnlyBrands();
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: '首页', path: '/' },
    { name: '品牌档案库', path: '/brands/' },
  ]);

  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '56px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <nav aria-label="面包屑" className="mono-label" style={{ marginBottom: '16px', color: '#555248' }}>
        <Link href="/">首页</Link> / <span>品牌档案库（{ALL_BRANDS.length}家）</span>
      </nav>

      <header style={{ borderTop: '3px solid var(--xerox-black)', borderBottom: '2px solid var(--xerox-black)', padding: '24px 0', marginBottom: '24px' }}>
        <div className="mono-label" style={{ color: 'var(--riso-red)' }}>THE BRAND FILES · 29 ARCHIVE RECORDS</div>
        <h1 className="ink-misreg" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)', margin: '8px 0 12px' }}>
          29 家机场品牌档案库
        </h1>
        <p style={{ maxWidth: '820px', margin: 0 }}>
          {BRAND_META.note}
        </p>
      </header>

      <div className="affiliate-disclosure">{SITE.affiliateDisclosure}</div>

      <h2 style={{ marginTop: '32px' }}>一、重点推广品牌（6家已核对最新价格与推广入口）</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '18px', marginBottom: '40px' }}>
        {priority.map((b) => {
          const p = b.plans[0];
          return (
            <div key={b.slug} className="crop-box" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span className="mono-label" style={{ color: 'var(--riso-red)', fontWeight: 800 }}>
                  NO.0{b.editorialRank} · {b.archiveCode}
                </span>
                <span className="mono-label" style={{ background: 'var(--highlighter)', padding: '1px 6px' }}>
                  {b.category}
                </span>
              </div>
              <h3 style={{ margin: '0 0 6px' }}>
                <Link href={`/brands/${b.slug}/`}>{b.name}（{b.englishName}）</Link>
              </h3>
              <p style={{ fontSize: '0.9rem', margin: '0 0 12px', color: '#45423a' }}>{b.editorialSummary}</p>
              <div className="mono-label" style={{ marginBottom: '14px' }}>
                ¥{p?.originalPriceCNY}/月 · {p?.trafficGB}GB · 优惠码：{b.promoCode}
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <Link href={`/brands/${b.slug}/`} className="stamp-btn" style={{ padding: '5px 10px', fontSize: '0.76rem' }}>
                  品牌档案
                </Link>
                <Link href={`/reviews/${b.slug}/`} className="stamp-btn" style={{ padding: '5px 10px', fontSize: '0.76rem' }}>
                  深度评测
                </Link>
                {b.affiliateUrl && (
                  <a href={b.affiliateUrl} target="_blank" rel="nofollow sponsored noopener" className="stamp-btn stamp-btn-red" style={{ padding: '5px 10px', fontSize: '0.76rem' }}>
                    推广入口 ↗
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <h2>二、其余建档收录品牌（23家纯档案页 · 无虚构CTA）</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '14px' }}>
        {archiveOnly.map((b) => (
          <Link key={b.slug} href={`/brands/${b.slug}/`} className="crop-box" style={{ padding: '16px', display: 'block' }}>
            <div className="mono-label" style={{ color: '#555248', marginBottom: '4px' }}>{b.archiveCode}</div>
            <strong style={{ fontSize: '1.08rem', display: 'block', marginBottom: '4px' }}>{b.name}</strong>
            <span className="mono-label" style={{ color: 'var(--riso-blue)' }}>状态：待核实（查看档案 →）</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
