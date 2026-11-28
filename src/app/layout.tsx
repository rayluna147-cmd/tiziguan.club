import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SITE } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: '梯子馆 TIZIGUAN CLUB｜机场推荐、梯子推荐、AI使用教程与网络工具独立出版物',
    template: '%s',
  },
  description:
    '梯子馆（tiziguan.club）是面向中文用户的网络工具独立出版物：提供机场推荐、梯子推荐双核心指南、29家机场品牌档案、AI使用教程（ChatGPT/Claude/Gemini）、客户端知识库与网络故障排查。',
  alternates: {
    canonical: `${SITE.domain}/`,
    types: {
      'application/rss+xml': `${SITE.domain}/rss.xml`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: `${SITE.domain}/`,
    siteName: SITE.name,
    title: '梯子馆 TIZIGUAN CLUB｜THE XEROX INTERNET FIELD GUIDE',
    description:
      '网络工具与连接方式图鉴：机场推荐、梯子推荐、29家品牌档案、AI使用教程与客户端故障排查。',
  },
  twitter: {
    card: 'summary_large_image',
    title: '梯子馆 TIZIGUAN CLUB｜网络工具独立出版物',
    description: '机场推荐与梯子推荐双核心指南、品牌档案库与AI使用教程。',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    alternateName: SITE.englishName,
    url: SITE.domain,
  };

  const webSiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.domain,
    inLanguage: 'zh-CN',
  };

  return (
    <html lang="zh-CN">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
