import Link from 'next/link';
import type { ArticleMeta } from '@/lib/content';
import { buildBreadcrumbJsonLd } from '@/lib/site';

export function SectionHub({
  code,
  title,
  description,
  pathUrl,
  articles,
  extraLinks,
}: {
  code: string;
  title: string;
  description: string;
  pathUrl: string;
  articles: ArticleMeta[];
  extraLinks?: { label: string; href: string }[];
}) {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: '首页', path: '/' },
    { name: title, path: pathUrl },
  ]);

  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '56px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <nav aria-label="面包屑" className="mono-label" style={{ marginBottom: '16px', color: '#555248' }}>
        <Link href="/">首页</Link> / <span>{title}</span>
      </nav>

      <header style={{ borderTop: '3px solid var(--xerox-black)', borderBottom: '2px solid var(--xerox-black)', padding: '24px 0', marginBottom: '28px' }}>
        <div className="mono-label" style={{ color: 'var(--riso-red)', marginBottom: '8px' }}>{code}</div>
        <h1 className="ink-misreg" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)', marginBottom: '12px' }}>
          {title}
        </h1>
        <p style={{ maxWidth: '780px', margin: 0, fontSize: '1.04rem', color: '#3b3831' }}>{description}</p>

        {extraLinks && extraLinks.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '18px' }}>
            {extraLinks.map((l) => (
              <Link key={l.href} href={l.href} className="stamp-btn" style={{ padding: '6px 14px', fontSize: '0.82rem' }}>
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {articles.map((art) => (
          <article key={art.slug} className="crop-box" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '12px' }}>
            <div>
              <div className="mono-label" style={{ color: 'var(--riso-red)', marginBottom: '6px' }}>
                {art.archiveNo} · {art.category}
              </div>
              <h2 style={{ fontSize: '1.22rem', margin: '0 0 8px' }}>
                <Link href={`/${art.section}/${art.slug}/`}>{art.title}</Link>
              </h2>
              <p style={{ fontSize: '0.92rem', color: '#45423a', margin: 0 }}>{art.description}</p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px dashed var(--xerox-black)', paddingTop: '10px' }}>
              <span className="mono-label" style={{ color: '#555248' }}>{art.updatedAt}</span>
              <Link href={`/${art.section}/${art.slug}/`} className="mono-label" style={{ color: 'var(--riso-blue)', fontWeight: 800 }}>
                阅读全文 →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
