import type { Metadata } from 'next';
import Link from 'next/link';
import { canonicalUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: '推荐和评测方法｜梯子馆编辑规范',
  description: '梯子馆严格区分六类资料可信度：用户提供价格、品牌宣传、历史测速记录、独立实测、待核实与存在冲突。重点推广品牌的默认排序为用户指定的编辑推荐顺序，而非独立实验室测速排名。任何缺乏实测证据的品牌均不标注“已实测稳定”。',
  alternates: { canonical: canonicalUrl('/methodology/') },
};

export default function Page() {
  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '56px' }}>
      <nav aria-label="面包屑" className="mono-label" style={{ marginBottom: '16px', color: '#555248' }}>
        <Link href="/">首页</Link> / <span>推荐和评测方法</span>
      </nav>
      <div className="prose">
        <h1>推荐和评测方法</h1>
        <p className="mono-label">最后更新：{SITE.updatedAt} · {SITE.name}</p>
        <p>梯子馆严格区分六类资料可信度：用户提供价格、品牌宣传、历史测速记录、独立实测、待核实与存在冲突。重点推广品牌的默认排序为用户指定的编辑推荐顺序，而非独立实验室测速排名。任何缺乏实测证据的品牌均不标注“已实测稳定”。</p>
        <p><Link href="/">返回梯子馆首页</Link></p>
      </div>
    </div>
  );
}
