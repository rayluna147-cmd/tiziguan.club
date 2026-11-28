import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container" style={{ paddingTop: '64px', paddingBottom: '80px', textAlign: 'center' }}>
      <div className="crop-box" style={{ maxWidth: '580px', margin: '0 auto', padding: '40px 24px' }}>
        <div className="mono-label" style={{ color: 'var(--riso-red)', marginBottom: '8px' }}>ERROR 404 · ARCHIVE MISSING</div>
        <h1 style={{ fontSize: '3rem', marginBottom: '12px' }}>页面未找到</h1>
        <p style={{ marginBottom: '24px' }}>你访问的档案页可能已归档或路径有误。请返回首页或进入两大核心专题。</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <Link href="/" className="stamp-btn stamp-btn-black">返回首页</Link>
          <Link href="/jichang-tuijian/" className="stamp-btn stamp-btn-red">机场推荐</Link>
          <Link href="/tizi-tuijian/" className="stamp-btn stamp-btn-blue">梯子推荐</Link>
        </div>
      </div>
    </div>
  );
}
