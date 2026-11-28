import type { Metadata } from 'next';
import Link from 'next/link';
import { canonicalUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: '使用条款｜梯子馆',
  description: '本站所有文章、品牌档案与工具教程仅供信息参考与学习交流。第三方服务的价格、条款与可用性随时可能变动，请以第三方官网实时公示为准。用户应遵守所在地适用法律法规合理使用网络工具。',
  alternates: { canonical: canonicalUrl('/terms/') },
};

export default function Page() {
  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '56px' }}>
      <nav aria-label="面包屑" className="mono-label" style={{ marginBottom: '16px', color: '#555248' }}>
        <Link href="/">首页</Link> / <span>使用条款</span>
      </nav>
      <div className="prose">
        <h1>使用条款</h1>
        <p className="mono-label">最后更新：{SITE.updatedAt} · {SITE.name}</p>
        <p>本站所有文章、品牌档案与工具教程仅供信息参考与学习交流。第三方服务的价格、条款与可用性随时可能变动，请以第三方官网实时公示为准。用户应遵守所在地适用法律法规合理使用网络工具。</p>
        <p><Link href="/">返回梯子馆首页</Link></p>
      </div>
    </div>
  );
}
