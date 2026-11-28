export const SITE = {
  domain: 'https://tiziguan.club',
  name: '梯子馆',
  englishName: 'TIZIGUAN CLUB',
  tagline: 'THE XEROX INTERNET FIELD GUIDE / 网络工具独立出版物',
  issue: 'ISSUE 001 · 2026 EDITION',
  updatedAt: '2026-11-28',
  affiliateDisclosure:
    '本网站部分链接为推广链接。通过这些链接注册或购买，本站可能获得佣金；不影响用户实际支付价格。',
};

export const PRIMARY_NAV = [
  { label: '机场推荐', href: '/jichang-tuijian/', code: '01', core: true },
  { label: '梯子推荐', href: '/tizi-tuijian/', code: '02', core: true },
  { label: '机场百科', href: '/jichang-baike/', code: '03' },
  { label: 'AI教程', href: '/ai-jiaocheng/', code: '04' },
  { label: '客户端', href: '/clients/', code: '05' },
  { label: '故障排查', href: '/troubleshooting/', code: '06' },
  { label: '品牌档案', href: '/brands/', code: '07' },
  { label: '套餐价格', href: '/pricing/', code: '08' },
];

export const HOME_INDEX_ITEMS = [
  { num: '01', title: '机场推荐', sub: '核心专题 · 品牌与套餐选型', href: '/jichang-tuijian/', page: 'P.004' },
  { num: '02', title: '梯子推荐', sub: '核心专题 · 电脑手机入门指南', href: '/tizi-tuijian/', page: 'P.018' },
  { num: '03', title: '机场百科', sub: '订阅、节点、倍率与隐私科普', href: '/jichang-baike/', page: 'P.032' },
  { num: '04', title: 'AI使用教程', sub: 'ChatGPT / Claude / Gemini 指南', href: '/ai-jiaocheng/', page: 'P.056' },
  { num: '05', title: '客户端知识库', sub: 'Windows / Mac / Android / iOS', href: '/clients/', page: 'P.082' },
  { num: '06', title: '网络故障排查', sub: '连不上、订阅失败与速度诊断', href: '/troubleshooting/', page: 'P.104' },
  { num: '07', title: '品牌档案', sub: '29家机场品牌建档与评测中心', href: '/brands/', page: 'P.128' },
  { num: '08', title: '价格与套餐', sub: '月付/年付成本与优惠码档案', href: '/pricing/', page: 'P.164' },
  { num: '09', title: '网络工具研究', sub: 'IPLC / BGP / 原生IP与对比', href: '/network-knowledge/', page: 'P.180' },
  { num: '10', title: '深度文章', sub: '编辑部最新观察与专题刊物', href: '/journal/', page: 'P.196' },
];

export function canonicalUrl(pathname: string): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withSlash = clean.endsWith('/') ? clean : `${clean}/`;
  return `${SITE.domain}${withSlash}`;
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}
