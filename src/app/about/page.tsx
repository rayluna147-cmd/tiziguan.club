import type { Metadata } from 'next';
import Link from 'next/link';
import { canonicalUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: '关于梯子馆｜网络工具独立出版物',
  description: '梯子馆（tiziguan.club）是一本面向中文用户的网络工具独立数字出版物，致力于以透明、可核查、去营销焦虑的编辑标准，整理机场推荐、梯子推荐、AI 使用教程、客户端知识库与网络故障排查指南。本站不是任何机场品牌的官方站点。',
  alternates: { canonical: canonicalUrl('/about/') },
};

export default function Page() {
  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '56px' }}>
      <nav aria-label="面包屑" className="mono-label" style={{ marginBottom: '16px', color: '#555248' }}>
        <Link href="/">首页</Link> / <span>关于梯子馆（TIZIGUAN CLUB）</span>
      </nav>
      <div className="prose">
        <h1>关于梯子馆（TIZIGUAN CLUB）</h1>
        <p className="mono-label">最后更新：{SITE.updatedAt} · {SITE.name}</p>
        <p>梯子馆（tiziguan.club）是一本面向中文用户的网络工具独立数字出版物，致力于以透明、可核查、去营销焦虑的编辑标准，整理机场推荐、梯子推荐、AI 使用教程、客户端知识库与网络故障排查指南。本站不是任何机场品牌的官方站点。</p>
        <p><Link href="/">返回梯子馆首页</Link></p>
      </div>
    </div>
  );
}
