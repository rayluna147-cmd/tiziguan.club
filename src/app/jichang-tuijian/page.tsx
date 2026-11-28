import type { Metadata } from 'next';
import Link from 'next/link';
import { getPriorityBrands, ALL_BRANDS } from '@/lib/brands';
import { BrandComparisonFilter, TrafficMultiplierCalculator, InteractiveMarginNote } from '@/components/InteractiveTools';
import { buildBreadcrumbJsonLd, canonicalUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: '机场推荐与机场排行：品牌评测、套餐价格及选择指南｜梯子馆',
  description:
    '梯子馆2026机场推荐核心指南：完整对比光年梯、极连云、快狸、速界、边缘节点、可信云等重点品牌月付价格与流量单价，提供预算筛选器、倍率计算器与避坑核查方法。',
  alternates: { canonical: canonicalUrl('/jichang-tuijian/') },
};

const FAQ = [
  {
    q: '梯子馆的机场推荐顺序是按测速结果排的吗？',
    a: '不是。本页展示的六家重点品牌顺序（光年梯 → 极连云 → 快狸 → 速界 → 边缘节点 → 可信云）为编辑推荐顺序，基于2026年11月28日最新明确提供的套餐价格、月流量与优惠码资料整理，并非独立实验室测速排名。你可以通过上方参数筛选器按月付价格、总流量或单GB成本自由重排。',
  },
  {
    q: '新手第一次买机场，选月付还是年付更稳妥？',
    a: '建议优先从月付套餐开始。跨境代理服务受运营商路由、节点维护与运营周期影响较大，15元至25元的月付套餐能将试错成本控制在单月范围内，确认本地宽带与常用设备体验符合预期后，再评估是否需要更长周期。',
  },
  {
    q: '快狸和速界的月付价格与流量一样，该怎么选？',
    a: '根据现有已核实资料，快狸（优惠码 kl888）与速界（优惠码 sujie888）的基础月付均为折前15元/50GB。由于本站暂无两者的同环境独立实测数据，不会虚构性能差异。建议对比两者官网当前节点地区列表、客户端支持与优惠后实付价后再决定。',
  },
  {
    q: '为什么不能只看标称流量，还要算节点倍率？',
    a: '如果某个节点标注为 2x 倍率，实际消耗 1GB 流量会扣除 2GB 套餐额度。使用本页的倍率计算器，可以快速换算出你的真实可用流量与实际单GB成本。',
  },
];

export default function JichangTuijianPage() {
  const priorityBrands = getPriorityBrands();
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: '首页', path: '/' },
    { name: '机场推荐', path: '/jichang-tuijian/' },
  ]);
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '56px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <nav aria-label="面包屑" className="mono-label" style={{ marginBottom: '16px', color: '#555248' }}>
        <Link href="/">首页</Link> / <span>CORE PILLAR 01 · 机场推荐</span>
      </nav>

      <header style={{ borderTop: '4px solid var(--riso-red)', borderBottom: '2px solid var(--xerox-black)', padding: '24px 0', marginBottom: '28px' }}>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
          <span className="mono-label" style={{ background: 'var(--riso-red)', color: '#fff', padding: '3px 10px' }}>
            CORE PILLAR 01 · 机场推荐
          </span>
          <span className="mono-label" style={{ border: '1px solid var(--xerox-black)', padding: '2px 8px' }}>
            更新日期：{SITE.updatedAt}
          </span>
          <span className="mono-label" style={{ border: '1px solid var(--xerox-black)', padding: '2px 8px' }}>
            建档品牌：{ALL_BRANDS.length} 家
          </span>
        </div>
        <h1 className="ink-misreg" style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', marginBottom: '14px' }}>
          机场推荐：品牌、套餐与使用需求的完整选择指南
        </h1>
        <p style={{ fontSize: '1.08rem', maxWidth: '820px', margin: 0, color: '#38352e' }}>
          本指南面向希望系统了解机场选择方法、核对透明套餐价格并避开常见营销陷阱的中文用户。我们区分“用户提供价格”“品牌宣传”与“独立实测”，帮助你按预算、月流量与使用场景做出理性决策。
        </p>
      </header>

      <div className="affiliate-disclosure">{SITE.affiliateDisclosure}</div>

      <BrandComparisonFilter brands={priorityBrands} />

      <div className="prose" style={{ maxWidth: '860px' }}>
        <h2>一、快速结论：不同预算与流量需求怎么选</h2>
        <p>
          在评估机场推荐名单时，最容易踩坑的做法是只看“最高速率”或“不限流量”这类缺乏约束条件的宣传词。更务实的决策路径，是先确定自己每月的真实流量消耗与可接受的月付预算，再对照已知公开参数筛选候选品牌。
        </p>
        <ul>
          <li>
            <strong>18元月付、追求单GB成本最优（100GB–120GB档）：</strong>
            优先关注 <Link href="/reviews/guangnianti/">光年梯</Link>（折前18元/120GB，折合0.15元/GB，优惠码 <code>GNT80</code>）与 <Link href="/reviews/jilianyun/">极连云</Link>（折前18元/100GB，折合0.18元/GB，优惠码 <code>JLY888</code>）。在公开参数层面，光年梯同价多出20GB月流量。
          </li>
          <li>
            <strong>15元以内轻量入门（50GB–60GB档）：</strong>
            适合以网页查阅、邮件、AI文字对话为主的用户。可对比 <Link href="/reviews/kuaili/">快狸</Link>（15元/50GB，优惠码 <code>kl888</code>）、<Link href="/reviews/sujie/">速界</Link>（15元/50GB，优惠码 <code>sujie888</code>）与 <Link href="/reviews/kexinyun/">可信云</Link>（15元/60GB，优惠码 <code>kxy80</code>）。其中可信云在同为15元起步价下提供60GB流量，比50GB档位多出10GB余量。
          </li>
          <li>
            <strong>25元中阶月付档（100GB）：</strong>
            <Link href="/reviews/edgenova/">边缘节点 EdgeNova</Link>（25元/100GB，优惠码 <code>xk808</code>）起步价高于18元档位，下单前建议重点核对官网节点地区、线路说明与折后实际支付金额。
          </li>
        </ul>

        <InteractiveMarginNote
          label="关于其余23家建档品牌的说明"
          note="梯子馆共收录29家机场品牌名录。除上述6家已核对2026-11-28最新价格与推广链接的重点品牌外，其余23家品牌目前在 /brands/ 保留纯档案页，未虚构价格、测速或推广链接。"
        />

        <h2>二、六家重点推广品牌参数逐项拆解</h2>
        <p>
          以下逐一列出六家重点品牌的已知公开参数、适用人群与核查要点。点击品牌名称可进入完整档案，点击评测链接可阅读2500字以上的独立深度分析。
        </p>

        {priorityBrands.map((b) => {
          const p = b.plans[0];
          return (
            <div key={b.slug} className="crop-box" style={{ padding: '20px', margin: '20px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                <h3 style={{ margin: 0 }}>
                  NO.0{b.editorialRank} {b.name}（{b.englishName}）
                </h3>
                <span className="mono-label" style={{ background: 'var(--highlighter)', padding: '2px 8px', border: '1px solid var(--xerox-black)' }}>
                  {b.category}
                </span>
              </div>
              <p style={{ margin: '10px 0' }}>{b.editorialSummary}</p>
              <div className="mono-label" style={{ marginBottom: '12px', color: '#3a3730' }}>
                月付折前：¥{p?.originalPriceCNY} · 月流量：{p?.trafficGB}GB · 折合单价：¥{p?.pricePerGB.toFixed(2)}/GB · 优惠码：{b.promoCode} · 资料状态：{b.verificationStatus}
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <Link href={`/reviews/${b.slug}/`} className="stamp-btn">
                  阅读 {b.name} 深度评测
                </Link>
                <Link href={`/brands/${b.slug}/`} className="stamp-btn">
                  查看品牌档案
                </Link>
                {b.affiliateUrl && (
                  <a
                    href={b.affiliateUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener"
                    className="stamp-btn stamp-btn-red"
                  >
                    前往官网注册（推广链接）↗
                  </a>
                )}
              </div>
            </div>
          );
        })}

        <h2>三、如何计算真实流量成本（含倍率计算器）</h2>
        <p>
          许多用户在比较“便宜机场”与“高性价比机场”时，容易忽略两个隐藏变量：一是<strong>重置规则</strong>（每月固定日重置，还是一次性不限时流量包）；二是<strong>节点倍率</strong>（例如香港或日本专线节点标注 1.5x 或 2x）。下方的互动计算器可以帮助你换算实际单GB成本。
        </p>

        <TrafficMultiplierCalculator />

        <h2>四、机场选型避坑与风险核查清单</h2>
        <p>
          购买任何代理服务前，建议按照以下五个维度进行核查，避免因信息不对称造成损失：
        </p>
        <ol>
          <li><strong>坚持月付试错：</strong>再有吸引力的年付折扣，都应建立在你已经使用过1–2个月、确认本地电信/联通/移动晚高峰表现可接受的基础之上。详见 <Link href="/pricing/yuefu-jifu-nianfu/">月付、季付、年付周期对比</Link>。</li>
          <li><strong>区分概念边界：</strong>不要把 <Link href="/network-knowledge/iplc-iepl-zhuanxian/">IPLC/IEPL 专线</Link> 与普通中转混为一谈，也不要将 <Link href="/network-knowledge/yuansheng-jiakuan-zhuzhai-ip/">原生IP、家宽IP与住宅IP</Link> 视为同一概念。品牌宣传文案不等于独立技术验证。</li>
          <li><strong>理性看待“无日志/无审计”：</strong>任何服务商在缺乏第三方独立审计报告的情况下，其“绝对无日志”声明都只能作为品牌自述参考。详见 <Link href="/jichang-baike/jichang-shenji-yinsi/">机场审计与隐私条款解读</Link>。</li>
          <li><strong>明确 AI 与流媒体兼容波动：</strong>OpenAI、Claude、Gemini 及 Netflix 对出口 IP 的风控策略会动态调整，没有任何机场能永久保证所有节点全时段可用。详见 <Link href="/jichang-baike/jichang-liumeiti-ai/">AI与流媒体网络环境科普</Link>。</li>
          <li><strong>警惕跑路前兆：</strong>异常超低价年付促销、长期无客服响应、官网频繁失联且无公告，均属高风险信号。详见 <Link href="/jichang-baike/jichang-paolu-panduan/">机场跑路判断清单</Link>。</li>
        </ol>

        <h2>五、延伸阅读与机场推荐专题导航</h2>
        <ul>
          <li><Link href="/jichang-paihang/">机场排行榜：按预算与流量透明对比</Link></li>
          <li><Link href="/jichang-daquan/">机场大全与导航：29家品牌完整索引</Link></li>
          <li><Link href="/compare/guangnianti-vs-jilianyun/">光年梯 vs 极连云：18元档位深度对比</Link></li>
          <li><Link href="/compare/kuaili-vs-sujie-vs-kexinyun/">快狸 vs 速界 vs 可信云：15元档位对比</Link></li>
          <li><Link href="/tizi-tuijian/">如果你更关心电脑/手机客户端与入门流程，请前往：梯子推荐核心指南</Link></li>
        </ul>

        <h2>六、常见问题解答（FAQ）</h2>
        {FAQ.map((item, i) => (
          <div key={i} style={{ marginBottom: '16px', padding: '16px', border: '1.5px solid var(--xerox-black)', background: 'var(--paper-light)' }}>
            <h3 style={{ marginTop: 0 }}>Q{i + 1}：{item.q}</h3>
            <p style={{ marginBottom: 0 }}>{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
