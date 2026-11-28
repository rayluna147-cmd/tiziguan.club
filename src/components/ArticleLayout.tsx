import Link from 'next/link';
import type { ArticleData } from '@/lib/content';
import { buildBreadcrumbJsonLd, canonicalUrl, SITE } from '@/lib/site';
import { InteractiveMarginNote } from './InteractiveTools';

export function ArticleLayout({
  article,
  showDisclosure = false,
}: {
  article: ArticleData;
  showDisclosure?: boolean;
}) {
  const pathUrl = `/${article.section}/${article.slug}/`;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: '首页', path: '/' },
    { name: article.parentTopic || article.category, path: article.parentUrl },
    { name: article.title, path: pathUrl },
  ]);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: { '@type': 'Organization', name: article.author },
    publisher: { '@type': 'Organization', name: SITE.name, url: SITE.domain },
    mainEntityOfPage: canonicalUrl(pathUrl),
  };

  const faqJsonLd =
    article.faq && article.faq.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: article.faq.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }
      : null;

  return (
    <article className="container" style={{ paddingTop: '32px', paddingBottom: '48px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      <nav aria-label="面包屑导航" className="mono-label" style={{ marginBottom: '18px', display: 'flex', flexWrap: 'wrap', gap: '8px', color: '#555248' }}>
        <Link href="/">首页</Link>
        <span>/</span>
        <Link href={article.parentUrl}>{article.parentTopic || article.category}</Link>
        <span>/</span>
        <span style={{ color: 'var(--xerox-black)' }}>{article.archiveNo}</span>
      </nav>

      <header style={{ borderTop: '3px solid var(--xerox-black)', borderBottom: '2px solid var(--xerox-black)', padding: '24px 0', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', marginBottom: '12px' }}>
          <span className="mono-label" style={{ background: 'var(--xerox-black)', color: 'var(--paper-cream)', padding: '3px 8px' }}>
            {article.archiveNo}
          </span>
          <span className="mono-label" style={{ border: '1px solid var(--xerox-black)', padding: '2px 8px', background: 'var(--highlighter)' }}>
            {article.category}
          </span>
          <span className="mono-label">阅读约 {article.readingTime}</span>
        </div>

        <h1 className="ink-misreg" style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.85rem)', marginBottom: '14px' }}>
          {article.title}
        </h1>

        <p style={{ fontSize: '1.08rem', color: '#3c3932', maxWidth: '780px', margin: '0 0 16px' }}>
          {article.description}
        </p>

        <div className="mono-label" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', color: '#555248' }}>
          <span>作者：{article.author}</span>
          <span>发布：{article.publishedAt}</span>
          <span>更新：{article.updatedAt}</span>
          <span>来源：{article.sourceNote}</span>
        </div>
      </header>

      {showDisclosure && (
        <div className="affiliate-disclosure">{SITE.affiliateDisclosure}</div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '36px' }}>
        <div className="prose">
          {article.marginNote && (
            <InteractiveMarginNote label="核查提示与编辑说明" note={article.marginNote} />
          )}

          <div dangerouslySetInnerHTML={{ __html: article.contentHtml }} />

          {article.faq && article.faq.length > 0 && (
            <section style={{ marginTop: '40px', borderTop: '2px solid var(--xerox-black)', paddingTop: '24px' }}>
              <h2>常见问题解答（FAQ）</h2>
              {article.faq.map((item, idx) => (
                <div key={idx} style={{ marginBottom: '18px', padding: '14px 16px', border: '1.5px solid var(--xerox-black)', background: 'var(--paper-light)' }}>
                  <h3 style={{ marginTop: 0, fontSize: '1.05rem' }}>Q{idx + 1}: {item.q}</h3>
                  <p style={{ marginBottom: 0 }}>{item.a}</p>
                </div>
              ))}
            </section>
          )}

          {article.relatedLinks && article.relatedLinks.length > 0 && (
            <section style={{ marginTop: '36px', padding: '20px', border: '2px solid var(--xerox-black)', background: 'var(--paper-cream)' }}>
              <div className="mono-label" style={{ color: 'var(--riso-red)', marginBottom: '10px' }}>CROSS-REFERENCE · 关联阅读与内链</div>
              <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                {article.relatedLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
