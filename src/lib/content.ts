import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';

export type ContentSection =
  | 'jichang-baike'
  | 'tizi-baike'
  | 'ai-jiaocheng'
  | 'clients'
  | 'troubleshooting'
  | 'pricing'
  | 'compare'
  | 'network-knowledge'
  | 'reviews'
  | 'journal';

export interface ArticleMeta {
  slug: string;
  section: ContentSection;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  parentTopic: string;
  parentUrl: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  sourceNote: string;
  keywords: string[];
  readingTime: string;
  archiveNo: string;
  featured?: boolean;
  marginNote?: string;
  faq?: { q: string; a: string }[];
  relatedLinks?: { title: string; href: string }[];
}

export interface ArticleData extends ArticleMeta {
  contentMarkdown: string;
  contentHtml: string;
}

const CONTENT_DIR = path.join(process.cwd(), 'content');

export function getSectionSlugs(section: ContentSection): string[] {
  const dir = path.join(CONTENT_DIR, section);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''));
}

export function getArticleMeta(section: ContentSection, slug: string): ArticleMeta | null {
  const fullPath = path.join(CONTENT_DIR, section, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;
  const raw = fs.readFileSync(fullPath, 'utf8');
  const { data } = matter(raw);
  return {
    slug,
    section,
    title: data.title ?? slug,
    seoTitle: data.seoTitle ?? `${data.title ?? slug}｜梯子馆`,
    description: data.description ?? '',
    category: data.category ?? section,
    parentTopic: data.parentTopic ?? '',
    parentUrl: data.parentUrl ?? `/${section}/`,
    publishedAt: data.publishedAt ?? '2026-11-28',
    updatedAt: data.updatedAt ?? '2026-11-28',
    author: data.author ?? '梯子馆编辑部',
    sourceNote: data.sourceNote ?? '梯子馆编辑部整理与公开文档核实',
    keywords: Array.isArray(data.keywords) ? data.keywords : [],
    readingTime: data.readingTime ?? '6 分钟',
    archiveNo: data.archiveNo ?? 'TZ-DOC',
    featured: Boolean(data.featured),
    marginNote: data.marginNote,
    faq: Array.isArray(data.faq) ? data.faq : [],
    relatedLinks: Array.isArray(data.relatedLinks) ? data.relatedLinks : [],
  };
}

export async function getArticleBySlug(
  section: ContentSection,
  slug: string
): Promise<ArticleData | null> {
  const fullPath = path.join(CONTENT_DIR, section, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;
  const raw = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(raw);
  const processed = await remark().use(remarkGfm).use(remarkHtml).process(content);
  const contentHtml = processed
    .toString()
    .replace(
      /<a href="(https?:\/\/[^"]+)">/g,
      '<a href="$1" target="_blank" rel="nofollow sponsored noopener">'
    );
  const meta = getArticleMeta(section, slug);
  if (!meta) return null;
  return {
    ...meta,
    contentMarkdown: content,
    contentHtml,
  };
}

export function getSectionArticles(section: ContentSection): ArticleMeta[] {
  return getSectionSlugs(section)
    .map((slug) => getArticleMeta(section, slug))
    .filter((a): a is ArticleMeta => a !== null)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getAllArticles(): ArticleMeta[] {
  const sections: ContentSection[] = [
    'jichang-baike',
    'tizi-baike',
    'ai-jiaocheng',
    'clients',
    'troubleshooting',
    'pricing',
    'compare',
    'network-knowledge',
    'reviews',
    'journal',
  ];
  return sections.flatMap((s) => getSectionArticles(s));
}
