'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './SearchDrawer.module.css';

interface SearchResult {
  url: string;
  title: string;
  excerpt: string;
}

const QUICK_ENTRIES: SearchResult[] = [
  { url: '/jichang-tuijian/', title: '机场推荐：品牌、套餐与使用需求的完整选择指南', excerpt: '核心专题一 · 6家重点推广品牌参数对比、预算筛选与避坑方法。' },
  { url: '/tizi-tuijian/', title: '梯子推荐：从入门选择到客户端使用的完整指南', excerpt: '核心专题二 · 电脑梯子、手机梯子、VPN区别与客户端配置。' },
  { url: '/ai-jiaocheng/chatgpt-xinshou-jiaocheng/', title: 'ChatGPT新手教程：注册、基础使用与常见问题', excerpt: 'AI使用教程 · 从零掌握对话、提示词与文件分析。' },
  { url: '/troubleshooting/lianshang-dabukai-wangye/', title: '机场连上了但打不开网页怎么办？', excerpt: '故障排查 · 系统代理、TUN模式与DNS冲突分步诊断。' },
  { url: '/brands/', title: '29家机场品牌档案库', excerpt: '品牌档案 · 光年梯、极连云、快狸、速界、边缘节点、可信云及23家建档品牌。' },
  { url: '/pricing/', title: '机场价格与套餐研究', excerpt: '套餐价格 · 月付/季付/年付成本对比与优惠码档案。' },
];

export function SearchDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>(QUICK_ENTRIES);
  const [status, setStatus] = useState('输入关键词检索全站档案（Pagefind 中文全文索引）');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const q = query.trim();
    if (!q) {
      setResults(QUICK_ENTRIES);
      setStatus('推荐核心档案入口 · 输入关键词执行全文检索');
      return;
    }

    let cancelled = false;
    async function runSearch() {
      try {
        // Dynamic runtime load of Pagefind bundle generated in /out/pagefind/
        const pfPath = '/pagefind/pagefind.js';
        const pagefind = await import(/* webpackIgnore: true */ pfPath);
        await pagefind.init();
        const search = await pagefind.search(q);
        const loaded = await Promise.all(
          search.results.slice(0, 12).map(async (r: { data: () => Promise<{ url: string; meta?: { title?: string }; excerpt?: string }> }) => {
            const d = await r.data();
            return {
              url: d.url,
              title: d.meta?.title || d.url,
              excerpt: (d.excerpt || '').replace(/<[^>]+>/g, ''),
            };
          })
        );
        if (!cancelled) {
          setResults(loaded);
          setStatus(`检索到 ${search.results.length} 条相关档案`);
        }
      } catch {
        // Fallback filter over quick entries during dev mode before pagefind index exists
        const filtered = QUICK_ENTRIES.filter(
          (item) =>
            item.title.toLowerCase().includes(q.toLowerCase()) ||
            item.excerpt.toLowerCase().includes(q.toLowerCase())
        );
        if (!cancelled) {
          setResults(filtered);
          setStatus(`本地快捷匹配 ${filtered.length} 条（执行 npm run build 后启用完整 Pagefind 中文索引）`);
        }
      }
    }

    const timer = setTimeout(runSearch, 150);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, open]);

  if (!open) return null;

  return (
    <div className={styles.backdrop} onClick={onClose} role="dialog" aria-modal="true" aria-label="档案检索室">
      <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
        <div className={styles.head}>
          <span className={styles.title}>ARCHIVE SEARCH ROOM / 梯子馆档案检索室</span>
          <button type="button" className={styles.closeBtn} onClick={onClose}>
            ESC 关闭
          </button>
        </div>

        <input
          type="search"
          className={styles.input}
          placeholder="搜索：机场推荐、梯子推荐、光年梯、ChatGPT、Clash、订阅失败..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />

        <div className={styles.hint}>{status}</div>

        <div className={styles.results}>
          {results.length === 0 ? (
            <p className={styles.hint}>未找到匹配条目，请尝试更简短的中文关键词（如：机场、梯子、Clash、Claude）。</p>
          ) : (
            results.map((item) => (
              <Link key={item.url} href={item.url} className={styles.resultItem} onClick={onClose}>
                <div className={styles.resultTitle}>{item.title}</div>
                <div className={styles.resultUrl}>{item.url}</div>
                <p className={styles.resultExcerpt}>{item.excerpt}</p>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
