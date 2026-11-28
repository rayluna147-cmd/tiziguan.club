import fs from 'node:fs';
import path from 'node:path';

const APP_DIR = path.join(process.cwd(), 'src', 'app');

function writeRoute(relPath, content) {
  const fullPath = path.join(APP_DIR, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
}

// 1. Dynamic article sections (Hub + [slug])
const dynamicSections = [
  {
    dir: 'reviews',
    code: 'SECTION · BRAND REVIEWS',
    title: '机场品牌测评中心',
    seoTitle: '机场品牌深度评测中心：6家重点品牌客观拆解｜梯子馆',
    desc: '针对光年梯、极连云、快狸、速界、边缘节点、可信云的独立深度评测，明确区分编辑推荐顺序与实测资料状态。',
    showDisclosure: true,
  },
  {
    dir: 'jichang-baike',
    code: 'SECTION 03 · ENCYCLOPEDIA',
    title: '机场百科',
    seoTitle: '机场百科：订阅、节点、倍率、避坑与隐私科普｜梯子馆',
    desc: '从小白到进阶用户的机场基础知识库：涵盖订阅链接、流量倍率、多设备限制、跑路判断、测速方法与审计隐私。',
    showDisclosure: false,
  },
  {
    dir: 'tizi-baike',
    code: 'SECTION · TIZI ENCYCLOPEDIA',
    title: '梯子百科',
    seoTitle: '梯子百科：电脑梯子、手机梯子、免费梯子与入门知识｜梯子馆',
    desc: '面向初次使用跨境网络工具用户的梯子百科：电脑与手机配置差异、免费梯子风险与15-25元月付预算指南。',
    showDisclosure: false,
  },
  {
    dir: 'ai-jiaocheng',
    code: 'SECTION 04 · AI FIELD NOTES',
    title: 'AI使用教程',
    seoTitle: 'AI使用教程：ChatGPT、Claude、Gemini办公与效率指南｜梯子馆',
    desc: '独立于机场推广的 AI 实用教程专栏：覆盖 ChatGPT、Claude、Gemini 新手入门、提示词框架、数据分析、编程辅助与隐私安全。',
    showDisclosure: false,
  },
  {
    dir: 'clients',
    code: 'SECTION 05 · CLIENT KNOWLEDGE BASE',
    title: '客户端知识库',
    seoTitle: '机场客户端知识库：Windows、Mac、Android与iOS软件教程｜梯子馆',
    desc: '系统整理 Clash Verge、v2rayN、Shadowrocket、Quantumult X、Stash、v2rayNG、sing-box 客户端安装与协议科普。',
    showDisclosure: false,
    extraLinks: [
      { label: 'Windows 客户端', href: '/clients/windows/' },
      { label: 'macOS 客户端', href: '/clients/macos/' },
      { label: 'Android 客户端', href: '/clients/android/' },
      { label: 'iOS 客户端', href: '/clients/ios/' },
    ],
  },
  {
    dir: 'troubleshooting',
    code: 'SECTION 06 · TROUBLESHOOTING DESK',
    title: '网络故障排查中心',
    seoTitle: '网络故障排查中心：连不上、订阅失败、速度慢诊断手册｜梯子馆',
    desc: '按问题现象、常见原因与排查顺序整理的可执行排障手册，覆盖桌面端与移动端常见连接异常。',
    showDisclosure: false,
  },
  {
    dir: 'pricing',
    code: 'SECTION 08 · PRICING RESEARCH',
    title: '套餐价格研究',
    seoTitle: '机场价格与套餐研究：月付、季付、年付与优惠码档案｜梯子馆',
    desc: '透明对比月付/季付/年付成本、一次性流量包与每月重置规则，收录已核实优惠码。',
    showDisclosure: true,
  },
  {
    dir: 'compare',
    code: 'SECTION · COMPARISONS',
    title: '网络工具与品牌比较中心',
    seoTitle: '机场对比中心：机场vsVPN、机场vsVPS与品牌参数对比｜梯子馆',
    desc: '具有独立决策价值的横向对比文章，拒绝换词凑数。',
    showDisclosure: true,
  },
  {
    dir: 'network-knowledge',
    code: 'SECTION 09 · NETWORK RESEARCH',
    title: '网络基础知识',
    seoTitle: '网络基础知识：IPLC专线、BGP中转、原生IP与DNS原理｜梯子馆',
    desc: '深入浅出讲解 IPLC/IEPL、BGP、中转直连、原生IP/家宽IP/住宅IP 与 DNS/延迟/丢包原理。',
    showDisclosure: false,
  },
  {
    dir: 'journal',
    code: 'SECTION 10 · JOURNAL',
    title: '编辑部最新文章',
    seoTitle: '最新文章与编辑部观察｜梯子馆',
    desc: '梯子馆编辑部发刊词、行业观察与资料可信度阅读指南。',
    showDisclosure: false,
  },
];

for (const s of dynamicSections) {
  const extraLinksCode = s.extraLinks
    ? `extraLinks={${JSON.stringify(s.extraLinks)}}`
    : '';
  writeRoute(
    `${s.dir}/page.tsx`,
    `
import type { Metadata } from 'next';
import { getSectionArticles } from '@/lib/content';
import { SectionHub } from '@/components/SectionHub';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: '${s.seoTitle}',
  description: '${s.desc}',
  alternates: { canonical: canonicalUrl('/${s.dir}/') },
};

export default function Page() {
  const articles = getSectionArticles('${s.dir}');
  return (
    <SectionHub
      code="${s.code}"
      title="${s.title}"
      description="${s.desc}"
      pathUrl="/${s.dir}/"
      articles={articles}
      ${extraLinksCode}
    />
  );
}
`
  );

  writeRoute(
    `${s.dir}/[slug]/page.tsx`,
    `
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getSectionSlugs } from '@/lib/content';
import { ArticleLayout } from '@/components/ArticleLayout';
import { canonicalUrl } from '@/lib/site';

export function generateStaticParams() {
  return getSectionSlugs('${s.dir}').map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const art = await getArticleBySlug('${s.dir}', slug);
  if (!art) return { title: '文章未找到｜梯子馆' };
  return {
    title: art.seoTitle,
    description: art.description,
    alternates: { canonical: canonicalUrl(\`/${s.dir}/\${art.slug}/\`) },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const art = await getArticleBySlug('${s.dir}', slug);
  if (!art) notFound();
  return <ArticleLayout article={art} showDisclosure={${s.showDisclosure}} />;
}
`
  );
}

// 2. Client OS sub-hubs
const osHubs = [
  {
    dir: 'clients/windows',
    title: 'Windows 机场客户端指南',
    seoTitle: 'Windows机场客户端指南：Clash Verge与v2rayN安装教程｜梯子馆',
    desc: '适用于 Windows 10/11 的主流开源代理客户端推荐、订阅导入与系统代理设置。',
    slugs: ['clash-verge-jiaocheng', 'v2rayn-jiaocheng', 'sing-box-jiaocheng', 'xieyi-ss-v2ray-trojan'],
  },
  {
    dir: 'clients/macos',
    title: 'macOS 机场客户端指南',
    seoTitle: 'Mac机场客户端指南：macOS Clash Verge与Stash配置｜梯子馆',
    desc: '面向 Apple Silicon 与 Intel Mac 用户的代理客户端选择与配置要点。',
    slugs: ['clash-verge-jiaocheng', 'sing-box-jiaocheng', 'xieyi-ss-v2ray-trojan'],
  },
  {
    dir: 'clients/android',
    title: 'Android 安卓机场客户端指南',
    seoTitle: 'Android机场安卓客户端大全：v2rayNG与sing-box教程｜梯子馆',
    desc: '免费开源安卓代理客户端下载架构说明（arm64-v8a）与分流配置教程。',
    slugs: ['v2rayng-jiaocheng', 'sing-box-jiaocheng', 'xieyi-ss-v2ray-trojan'],
  },
  {
    dir: 'clients/ios',
    title: 'iOS / iPhone 机场客户端指南',
    seoTitle: 'iOS机场iPhone客户端指南：Shadowrocket、Quantumult X与Stash｜梯子馆',
    desc: 'iPhone 与 iPad 代理客户端购买价格说明、非大陆区 Apple ID 注意事项与导入步骤。',
    slugs: ['shadowrocket-jiaocheng', 'quantumult-x-stash', 'sing-box-jiaocheng'],
  },
];

for (const os of osHubs) {
  writeRoute(
    `${os.dir}/page.tsx`,
    `
import type { Metadata } from 'next';
import { getSectionArticles } from '@/lib/content';
import { SectionHub } from '@/components/SectionHub';
import { canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: '${os.seoTitle}',
  description: '${os.desc}',
  alternates: { canonical: canonicalUrl('/${os.dir}/') },
};

export default function Page() {
  const allow = new Set(${JSON.stringify(os.slugs)});
  const articles = getSectionArticles('clients').filter((a) => allow.has(a.slug));
  return (
    <SectionHub
      code="CLIENTS · PLATFORM GUIDE"
      title="${os.title}"
      description="${os.desc}"
      pathUrl="/${os.dir}/"
      articles={articles}
      extraLinks={[
        { label: '返回全部客户端', href: '/clients/' },
        { label: '梯子推荐核心指南', href: '/tizi-tuijian/' },
        { label: '故障排查中心', href: '/troubleshooting/' },
      ]}
    />
  );
}
`
  );
}

// 3. /jichang-paihang/ and /jichang-daquan/
writeRoute(
  'jichang-paihang/page.tsx',
  `
import type { Metadata } from 'next';
import Link from 'next/link';
import { getPriorityBrands } from '@/lib/brands';
import { BrandComparisonFilter } from '@/components/InteractiveTools';
import { buildBreadcrumbJsonLd, canonicalUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: '2026机场排行榜与品牌参数对比｜梯子馆',
  description: '梯子馆2026机场排行榜：按编辑推荐顺序与可交互参数筛选器，透明展示光年梯、极连云、快狸、速界、边缘节点、可信云的月付价格与月流量。',
  alternates: { canonical: canonicalUrl('/jichang-paihang/') },
};

export default function Page() {
  const priority = getPriorityBrands();
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: '首页', path: '/' },
    { name: '机场推荐', path: '/jichang-tuijian/' },
    { name: '机场排行榜', path: '/jichang-paihang/' },
  ]);

  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '56px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <nav aria-label="面包屑" className="mono-label" style={{ marginBottom: '16px', color: '#555248' }}>
        <Link href="/">首页</Link> / <Link href="/jichang-tuijian/">机场推荐</Link> / <span>机场排行榜</span>
      </nav>
      <header style={{ borderTop: '3px solid var(--riso-red)', borderBottom: '2px solid var(--xerox-black)', padding: '24px 0', marginBottom: '24px' }}>
        <div className="mono-label" style={{ color: 'var(--riso-red)' }}>RANKING · 透明参数排行</div>
        <h1 className="ink-misreg" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)', margin: '8px 0 12px' }}>
          机场排行榜：按预算、月流量与单价透明排序
        </h1>
        <p style={{ maxWidth: '800px', margin: 0 }}>
          默认展示 6 家重点推广品牌的编辑推荐顺序；你可以随时点击下方按钮按月付价格、总流量或每 GB 成本重新排序。{SITE.affiliateDisclosure}
        </p>
      </header>
      <BrandComparisonFilter brands={priority} />
      <div style={{ marginTop: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <Link href="/jichang-tuijian/" className="stamp-btn stamp-btn-red">阅读机场推荐完整指南 →</Link>
        <Link href="/jichang-daquan/" className="stamp-btn">查看 29 家机场大全与导航</Link>
      </div>
    </div>
  );
}
`
);

writeRoute(
  'jichang-daquan/page.tsx',
  `
import type { Metadata } from 'next';
import Link from 'next/link';
import { ALL_BRANDS } from '@/lib/brands';
import { buildBreadcrumbJsonLd, canonicalUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: '机场大全与品牌导航：29家机场品牌档案索引｜梯子馆',
  description: '梯子馆机场大全与导航页：按编号索引 29 家机场品牌档案，不虚构官方网站或备用网址。',
  alternates: { canonical: canonicalUrl('/jichang-daquan/') },
};

export default function Page() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: '首页', path: '/' },
    { name: '机场大全与导航', path: '/jichang-daquan/' },
  ]);

  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '56px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <header style={{ borderTop: '3px solid var(--xerox-black)', borderBottom: '2px solid var(--xerox-black)', padding: '24px 0', marginBottom: '28px' }}>
        <div className="mono-label" style={{ color: 'var(--riso-red)' }}>DIRECTORY · 29 BRANDS INDEX</div>
        <h1 className="ink-misreg" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)', margin: '8px 0 12px' }}>
          机场大全与品牌导航（29 家建档名录）
        </h1>
        <p style={{ maxWidth: '800px', margin: 0 }}>
          本目录收录全部 29 家建档机场品牌。有最新明确推广链接的 6 家重点品牌已标注推广入口；其余 23 家保留纯档案页，绝不伪造官方入口或备用网址。
        </p>
      </header>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '14px' }}>
        {ALL_BRANDS.map((b) => (
          <Link key={b.slug} href={\`/brands/\${b.slug}/\`} className="crop-box" style={{ padding: '16px', display: 'block' }}>
            <div className="mono-label" style={{ color: b.isPriority ? 'var(--riso-red)' : '#555248' }}>
              {b.archiveCode} {b.isPriority ? \`· 重点 NO.0\${b.editorialRank}\` : '· 建档'}
            </div>
            <strong style={{ fontSize: '1.1rem', display: 'block', margin: '4px 0' }}>{b.name}</strong>
            <span className="mono-label" style={{ color: '#555248' }}>{b.englishName}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
`
);

// 4. Governance & Colophon pages
const govPages = [
  {
    dir: 'about',
    title: '关于梯子馆（TIZIGUAN CLUB）',
    seoTitle: '关于梯子馆｜网络工具独立出版物',
    body: '梯子馆（tiziguan.club）是一本面向中文用户的网络工具独立数字出版物，致力于以透明、可核查、去营销焦虑的编辑标准，整理机场推荐、梯子推荐、AI 使用教程、客户端知识库与网络故障排查指南。本站不是任何机场品牌的官方站点。',
  },
  {
    dir: 'methodology',
    title: '推荐和评测方法',
    seoTitle: '推荐和评测方法｜梯子馆编辑规范',
    body: '梯子馆严格区分六类资料可信度：用户提供价格、品牌宣传、历史测速记录、独立实测、待核实与存在冲突。重点推广品牌的默认排序为用户指定的编辑推荐顺序，而非独立实验室测速排名。任何缺乏实测证据的品牌均不标注“已实测稳定”。',
  },
  {
    dir: 'disclosure',
    title: '商业合作与推广链接披露',
    seoTitle: '商业合作披露｜梯子馆',
    body: '本网站部分链接为推广链接（均标注 rel="nofollow sponsored noopener"）。通过这些链接注册或购买，本站可能获得佣金；不影响用户实际支付价格。梯子馆严格区分网站运营者、被介绍品牌与实际服务提供方，不代任何品牌承诺退款、隐私或长期可用性。',
  },
  {
    dir: 'privacy',
    title: '隐私政策',
    seoTitle: '隐私政策｜梯子馆',
    body: '梯子馆为纯静态内容网站，不要求用户注册账号，不收集用户个人身份信息、支付信息或代理订阅链接。全文检索功能（Pagefind）在用户浏览器本地运行，不向第三方上传搜索记录。',
  },
  {
    dir: 'terms',
    title: '使用条款',
    seoTitle: '使用条款｜梯子馆',
    body: '本站所有文章、品牌档案与工具教程仅供信息参考与学习交流。第三方服务的价格、条款与可用性随时可能变动，请以第三方官网实时公示为准。用户应遵守所在地适用法律法规合理使用网络工具。',
  },
  {
    dir: 'contact',
    title: '联系方式与内容更正',
    seoTitle: '联系方式与内容更正｜梯子馆',
    body: '如发现本站品牌价格快照过期、链接失效、技术文档疏漏或资料冲突，欢迎通过项目仓库 Issue 或编辑部联系渠道提交勘误。核实后我们将在档案页注明更新日期与修订记录。',
  },
];

for (const g of govPages) {
  writeRoute(
    `${g.dir}/page.tsx`,
    `
import type { Metadata } from 'next';
import Link from 'next/link';
import { canonicalUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: '${g.seoTitle}',
  description: '${g.body.slice(0, 120)}',
  alternates: { canonical: canonicalUrl('/${g.dir}/') },
};

export default function Page() {
  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '56px' }}>
      <nav aria-label="面包屑" className="mono-label" style={{ marginBottom: '16px', color: '#555248' }}>
        <Link href="/">首页</Link> / <span>${g.title}</span>
      </nav>
      <div className="prose">
        <h1>${g.title}</h1>
        <p className="mono-label">最后更新：{SITE.updatedAt} · {SITE.name}</p>
        <p>${g.body}</p>
        <p><Link href="/">返回梯子馆首页</Link></p>
      </div>
    </div>
  );
}
`
  );
}

// 5. Custom 404 Page
writeRoute(
  'not-found.tsx',
  `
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
`
);

console.log('Generated all App Router routes successfully.');
