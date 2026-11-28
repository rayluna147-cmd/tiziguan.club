import type { Metadata } from 'next';
import Link from 'next/link';
import { canonicalUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: '联系方式与内容更正｜梯子馆',
  description: '如发现本站品牌价格快照过期、链接失效、技术文档疏漏或资料冲突，欢迎通过项目仓库 Issue 或编辑部联系渠道提交勘误。核实后我们将在档案页注明更新日期与修订记录。',
  alternates: { canonical: canonicalUrl('/contact/') },
};

export default function Page() {
  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '56px' }}>
      <nav aria-label="面包屑" className="mono-label" style={{ marginBottom: '16px', color: '#555248' }}>
        <Link href="/">首页</Link> / <span>联系方式与内容更正</span>
      </nav>
      <div className="prose">
        <h1>联系方式与内容更正</h1>
        <p className="mono-label">最后更新：{SITE.updatedAt} · {SITE.name}</p>
        <p>如发现本站品牌价格快照过期、链接失效、技术文档疏漏或资料冲突，欢迎通过项目仓库 Issue 或编辑部联系渠道提交勘误。核实后我们将在档案页注明更新日期与修订记录。</p>
        <p><Link href="/">返回梯子馆首页</Link></p>
      </div>
    </div>
  );
}
