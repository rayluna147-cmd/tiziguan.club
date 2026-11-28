import type { Metadata } from 'next';
import Link from 'next/link';
import { ALL_BRANDS } from '@/lib/brands';
import { buildBreadcrumbJsonLd, canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: '机场大全与品牌导航：29家机场品牌档案索引｜梯子馆',
  description: '梯子馆机场大全与导航页：按编号索引 29 家机场品牌档案，不虚构官方网站或备用网址。',
  alternates: { canonical: canonicalUrl('/jichang-daquan/') },
};

export default function Page() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: '首页', path: '/' },
    { name: '机场大全与导航', path: '/jichang-daquan/' },
  ]);

  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '56px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <header style={{ borderTop: '3px solid var(--xerox-black)', borderBottom: '2px solid var(--xerox-black)', padding: '24px 0', marginBottom: '28px' }}>
        <div className="mono-label" style={{ color: 'var(--riso-red)' }}>DIRECTORY · 29 BRANDS INDEX</div>
        <h1 className="ink-misreg" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)', margin: '8px 0 12px' }}>
          机场大全与品牌导航（29 家建档名录）
        </h1>
        <p style={{ maxWidth: '800px', margin: 0 }}>
          本目录收录全部 29 家建档机场品牌。有最新明确推广链接的 6 家重点品牌已标注推广入口；其余 23 家保留纯档案页，绝不伪造官方入口或备用网址。
        </p>
      </header>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '14px' }}>
        {ALL_BRANDS.map((b) => (
          <Link key={b.slug} href={`/brands/${b.slug}/`} className="crop-box" style={{ padding: '16px', display: 'block' }}>
            <div className="mono-label" style={{ color: b.isPriority ? 'var(--riso-red)' : '#555248' }}>
              {b.archiveCode} {b.isPriority ? `· 重点 NO.0${b.editorialRank}` : '· 建档'}
            </div>
            <strong style={{ fontSize: '1.1rem', display: 'block', margin: '4px 0' }}>{b.name}</strong>
            <span className="mono-label" style={{ color: '#555248' }}>{b.englishName}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
