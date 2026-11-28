import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ALL_BRANDS, getBrandBySlug } from '@/lib/brands';
import { buildBreadcrumbJsonLd, canonicalUrl, SITE } from '@/lib/site';

export function generateStaticParams() {
  return ALL_BRANDS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) return { title: '品牌未找到｜梯子馆' };
  return {
    title: `${brand.name}（${brand.englishName}）品牌档案：套餐、优惠码与核实状态｜梯子馆`,
    description: brand.editorialSummary,
    alternates: { canonical: canonicalUrl(`/brands/${brand.slug}/`) },
  };
}

export default async function BrandDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) notFound();

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: '首页', path: '/' },
    { name: '品牌档案库', path: '/brands/' },
    { name: brand.name, path: `/brands/${brand.slug}/` },
  ]);

  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '56px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <nav aria-label="面包屑" className="mono-label" style={{ marginBottom: '16px', color: '#555248' }}>
        <Link href="/">首页</Link> / <Link href="/brands/">品牌档案库</Link> / <span>{brand.archiveCode}</span>
      </nav>

      <header style={{ borderTop: '3px solid var(--xerox-black)', borderBottom: '2px solid var(--xerox-black)', padding: '24px 0', marginBottom: '28px' }}>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
          <span className="mono-label" style={{ background: 'var(--xerox-black)', color: 'var(--paper-cream)', padding: '3px 8px' }}>
            {brand.archiveCode}
          </span>
          {brand.editorialRank && (
            <span className="mono-label" style={{ background: 'var(--riso-red)', color: '#fff', padding: '3px 8px' }}>
              编辑推荐位次 NO.0{brand.editorialRank}
            </span>
          )}
          <span className="mono-label" style={{ border: '1px solid var(--xerox-black)', padding: '2px 8px' }}>
            更新：{brand.updatedAt}
          </span>
        </div>

        <h1 className="ink-misreg" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)', marginBottom: '10px' }}>
          {brand.name}（{brand.englishName}）品牌档案
        </h1>
        <p style={{ maxWidth: '800px', margin: 0 }}>{brand.editorialSummary}</p>
      </header>

      {brand.affiliateUrl && (
        <div className="affiliate-disclosure">{SITE.affiliateDisclosure}</div>
      )}

      <div className="prose" style={{ maxWidth: '840px' }}>
        <h2>档案核心字段</h2>
        <table>
          <tbody>
            <tr><th>档案编号</th><td>{brand.archiveCode}</td></tr>
            <tr><th>品牌分类</th><td>{brand.category}</td></tr>
            <tr><th>当前状态</th><td>{brand.status}</td></tr>
            <tr><th>优惠码</th><td>{brand.promoCode ? <code>{brand.promoCode}</code> : '暂无 / 待核实'}</td></tr>
            <tr><th>设备限制</th><td>{brand.deviceLimit}</td></tr>
            <tr><th>线路资料</th><td>{brand.lineInfo}</td></tr>
            <tr><th>协议资料</th><td>{brand.protocolInfo}</td></tr>
            <tr><th>AI 支持情况</th><td>{brand.aiSupport}</td></tr>
            <tr><th>流媒体支持</th><td>{brand.streamingSupport}</td></tr>
            <tr><th>测试来源</th><td>{brand.testSource}</td></tr>
            <tr><th>核实状态</th><td>{brand.verificationStatus}</td></tr>
            <tr><th>资料来源</th><td>{brand.dataSource}</td></tr>
          </tbody>
        </table>

        {brand.plans.length > 0 ? (
          <>
            <h2>已核对套餐记录</h2>
            <table>
              <thead>
                <tr>
                  <th>套餐名称</th>
                  <th>周期</th>
                  <th>折前价格</th>
                  <th>月流量</th>
                  <th>折合单价</th>
                  <th>可信度</th>
                </tr>
              </thead>
              <tbody>
                {brand.plans.map((p, i) => (
                  <tr key={i}>
                    <td>{p.name}</td>
                    <td>{p.billingCycle}</td>
                    <td>¥{p.originalPriceCNY}</td>
                    <td>{p.trafficGB} GB</td>
                    <td>¥{p.pricePerGB.toFixed(2)}/GB</td>
                    <td>{p.credibility}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : (
          <blockquote>
            本品牌当前为纯建档状态：工作区尚未导入《29家机场品牌_产品价格与性能情报资料库_20261128(2).pdf》，故不展示未核实的价格、套餐或推广按钮。
          </blockquote>
        )}

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '24px' }}>
          {brand.hasReview && (
            <Link href={`/reviews/${brand.slug}/`} className="stamp-btn">
              阅读 {brand.name} 深度评测 →
            </Link>
          )}
          {brand.affiliateUrl && (
            <a
              href={brand.affiliateUrl}
              target="_blank"
              rel="nofollow sponsored noopener"
              className="stamp-btn stamp-btn-red"
            >
              前往 {brand.name} 官网（推广链接）↗
            </a>
          )}
          <Link href="/brands/" className="stamp-btn">
            返回全部 29 家品牌
          </Link>
        </div>
      </div>
    </div>
  );
}
