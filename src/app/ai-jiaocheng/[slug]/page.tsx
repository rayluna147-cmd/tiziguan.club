import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getSectionSlugs } from '@/lib/content';
import { ArticleLayout } from '@/components/ArticleLayout';
import { canonicalUrl } from '@/lib/site';

export function generateStaticParams() {
  return getSectionSlugs('ai-jiaocheng').map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const art = await getArticleBySlug('ai-jiaocheng', slug);
  if (!art) return { title: '文章未找到｜梯子馆' };
  return {
    title: art.seoTitle,
    description: art.description,
    alternates: { canonical: canonicalUrl(`/ai-jiaocheng/${art.slug}/`) },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const art = await getArticleBySlug('ai-jiaocheng', slug);
  if (!art) notFound();
  return <ArticleLayout article={art} showDisclosure={false} />;
}
