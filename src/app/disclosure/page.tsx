import type { Metadata } from 'next';
import Link from 'next/link';
import { canonicalUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: '商业合作披露｜梯子馆',
  description: '本网站部分链接为推广链接（均标注 rel="nofollow sponsored noopener"）。通过这些链接注册或购买，本站可能获得佣金；不影响用户实际支付价格。梯子馆严格区分网站运营者、被介绍品牌与实际服务提供方，不代任何品牌承诺',
  alternates: { canonical: canonicalUrl('/disclosure/') },
};

export default function Page() {
  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '56px' }}>
      <nav aria-label="面包屑" className="mono-label" style={{ marginBottom: '16px', color: '#555248' }}>
        <Link href="/">首页</Link> / <span>商业合作与推广链接披露</span>
      </nav>
      <div className="prose">
        <h1>商业合作与推广链接披露</h1>
        <p className="mono-label">最后更新：{SITE.updatedAt} · {SITE.name}</p>
        <p>本网站部分链接为推广链接（均标注 rel="nofollow sponsored noopener"）。通过这些链接注册或购买，本站可能获得佣金；不影响用户实际支付价格。梯子馆严格区分网站运营者、被介绍品牌与实际服务提供方，不代任何品牌承诺退款、隐私或长期可用性。</p>
        <p><Link href="/">返回梯子馆首页</Link></p>
      </div>
    </div>
  );
}
