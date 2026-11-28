import type { Metadata } from 'next';
import Link from 'next/link';
import { canonicalUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: '隐私政策｜梯子馆',
  description: '梯子馆为纯静态内容网站，不要求用户注册账号，不收集用户个人身份信息、支付信息或代理订阅链接。全文检索功能（Pagefind）在用户浏览器本地运行，不向第三方上传搜索记录。',
  alternates: { canonical: canonicalUrl('/privacy/') },
};

export default function Page() {
  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '56px' }}>
      <nav aria-label="面包屑" className="mono-label" style={{ marginBottom: '16px', color: '#555248' }}>
        <Link href="/">首页</Link> / <span>隐私政策</span>
      </nav>
      <div className="prose">
        <h1>隐私政策</h1>
        <p className="mono-label">最后更新：{SITE.updatedAt} · {SITE.name}</p>
        <p>梯子馆为纯静态内容网站，不要求用户注册账号，不收集用户个人身份信息、支付信息或代理订阅链接。全文检索功能（Pagefind）在用户浏览器本地运行，不向第三方上传搜索记录。</p>
        <p><Link href="/">返回梯子馆首页</Link></p>
      </div>
    </div>
  );
}
