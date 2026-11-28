import type { Metadata } from 'next';
import Link from 'next/link';
import { getPriorityBrands } from '@/lib/brands';
import { buildBreadcrumbJsonLd, canonicalUrl, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: '梯子推荐与梯子选择指南：电脑、手机、VPN及使用教程｜梯子馆',
  description:
    '梯子馆2026梯子推荐核心指南：面向新手与多设备用户，系统讲解电脑梯子、手机梯子、VPN与机场区别、免费梯子风险、Windows/Mac/Android/iOS客户端安装与常见故障排查。',
  alternates: { canonical: canonicalUrl('/tizi-tuijian/') },
};

const FAQ = [
  {
    q: '“梯子”和“机场”是一回事吗？',
    a: '在中文网络语境中，“梯子”是泛指所有跨境网络连接工具（包括商业VPN、代理机场、自建VPS节点等）；而“机场”特指提供订阅链接、需要配合 Clash、Shadowrocket、v2rayN 等第三方客户端使用的代理服务。',
  },
  {
    q: '电脑梯子和手机梯子需要分开买两份套餐吗？',
    a: '不需要。只要你选择的机场服务支持多设备同时在线（具体设备上限以品牌官网说明为准），同一条订阅链接可以同时导入到 Windows、macOS、Android 和 iPhone 的客户端中使用。',
  },
  {
    q: '免费梯子能长期使用吗？有什么风险？',
    a: '免费梯子通常存在带宽极低、频繁断连、广告注入或隐私安全边界不透明等问题，仅适合极短时间的应急测试，不建议在登录重要邮箱、工作账号或支付页面时使用。',
  },
  {
    q: 'iPhone 用梯子一定要买付费的 Shadowrocket（小火箭）吗？',
    a: 'iOS 生态下 Shadowrocket、Quantumult X、Stash 均需使用非中国大陆区 Apple ID 在 App Store 付费购买。若想先零软件成本体验，部分用户也会了解 sing-box 官方客户端等方案，但配置门槛略高。',
  },
];

export default function TiziTuijianPage() {
  const priorityBrands = getPriorityBrands();
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: '首页', path: '/' },
    { name: '梯子推荐', path: '/tizi-tuijian/' },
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
        <Link href="/">首页</Link> / <span>CORE PILLAR 02 · 梯子推荐</span>
      </nav>

      <header style={{ borderTop: '4px solid var(--riso-blue)', borderBottom: '2px solid var(--xerox-black)', padding: '24px 0', marginBottom: '28px' }}>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
          <span className="mono-label" style={{ background: 'var(--riso-blue)', color: '#fff', padding: '3px 10px' }}>
            CORE PILLAR 02 · 梯子推荐
          </span>
          <span className="mono-label" style={{ border: '1px solid var(--xerox-black)', padding: '2px 8px' }}>
            更新日期：{SITE.updatedAt}
          </span>
          <span className="mono-label" style={{ border: '1px solid var(--xerox-black)', padding: '2px 8px' }}>
            全平台：Windows / Mac / Android / iOS
          </span>
        </div>
        <h1 className="ink-misreg" style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', marginBottom: '14px' }}>
          梯子推荐：从入门选择到客户端使用的完整指南
        </h1>
        <p style={{ fontSize: '1.08rem', maxWidth: '820px', margin: 0, color: '#38352e' }}>
          如果你是第一次接触跨境网络工具，正在纠结“买商业 VPN 还是买机场”“电脑和手机分别装什么软件”“15元左右的便宜梯子够不够用”，本指南将按设备、场景与实操步骤为你建立完整认知。
        </p>
      </header>

      <div className="prose" style={{ maxWidth: '860px' }}>
        <h2>一、先选路线：VPN、机场与自建 VPS 怎么选？</h2>
        <p>
          搜索“好用的梯子”时，用户通常会遇到三类完全不同的技术形态。在掏钱之前，先明确自己属于哪类使用者：
        </p>
        <table>
          <thead>
            <tr>
              <th>工具类型</th>
              <th>典型使用方式</th>
              <th>上手难度</th>
              <th>月均成本参考</th>
              <th>适合人群</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>代理机场 + 第三方客户端</strong></td>
              <td>购买订阅链接，导入 Clash Verge / 小火箭 / v2rayNG</td>
              <td>中等（10分钟学会）</td>
              <td>15–30元/月</td>
              <td>追求智能分流、低成本与多地区节点的中文用户</td>
            </tr>
            <tr>
              <td><strong>商业一键 VPN</strong></td>
              <td>下载官方 App，登录账号一键开关</td>
              <td>极低</td>
              <td>50–90元/月（常需年付）</td>
              <td>不愿折腾客户端配置、偏好全局加密的用户</td>
            </tr>
            <tr>
              <td><strong>自建 VPS 节点</strong></td>
              <td>租用海外服务器自行部署 Xray / sing-box</td>
              <td>较高（需懂 Linux）</td>
              <td>30–100元/月+维护时间</td>
              <td>有运维能力、需要独享 IP 的开发者</td>
            </tr>
          </tbody>
        </table>
        <p>
          想深入了解架构与隐私差异，可进一步阅读 <Link href="/compare/jichang-vs-vpn/">机场和VPN区别</Link> 与 <Link href="/compare/jichang-vs-vps/">机场和VPS区别</Link>。
        </p>

        <h2>二、按设备选择梯子与客户端（四大平台速查）</h2>
        <p>
          无论你选择哪家服务商，客户端软件的稳定性与规则分流都直接决定日常体验。梯子馆为四大主流系统分别整理了安装与导入指南：
        </p>
        <ul>
          <li>
            <strong>Windows 电脑梯子：</strong>
            主流推荐 <Link href="/clients/clash-verge-jiaocheng/">Clash Verge（基于 Mihomo/Meta 内核）</Link> 与轻量级的 <Link href="/clients/v2rayn-jiaocheng/">v2rayN</Link>。查看 <Link href="/clients/windows/">Windows 客户端完整专题</Link>。
          </li>
          <li>
            <strong>Mac 电脑梯子（Apple Silicon / Intel）：</strong>
            推荐使用 Clash Verge Rev 或界面更贴近原生 macOS 的 Stash。查看 <Link href="/clients/macos/">macOS 客户端指南</Link>。
          </li>
          <li>
            <strong>Android 安卓手机梯子：</strong>
            开源免费生态完善，首选 <Link href="/clients/v2rayng-jiaocheng/">v2rayNG</Link>、Clash Meta for Android 或 <Link href="/clients/sing-box-jiaocheng/">sing-box</Link>。查看 <Link href="/clients/android/">安卓客户端大全</Link>。
          </li>
          <li>
            <strong>iPhone / iPad iOS 梯子：</strong>
            需准备海外区 Apple ID，常用付费软件为 <Link href="/clients/shadowrocket-jiaocheng/">Shadowrocket（小火箭）</Link>、<Link href="/clients/quantumult-x-stash/">Quantumult X 与 Stash</Link>。查看 <Link href="/clients/ios/">iOS 客户端指南与商店售价说明</Link>。
          </li>
        </ul>

        <h2>三、新手四步上手流程（从零到成功访问）</h2>
        <ol>
          <li><strong>确定预算与月流量：</strong>轻度文字与 AI 对话（ChatGPT/Claude/Gemini）每月 50GB 左右通常足够；若频繁观看高清视频或下载资料，建议 100GB 起步。</li>
          <li><strong>选择月付服务并获取订阅链接：</strong>注册后在用户面板复制“一键导入”或“通用订阅地址”。详见 <Link href="/jichang-baike/jichang-dingyue-lianjie/">订阅链接与订阅地址区别</Link>。</li>
          <li><strong>安装对应平台客户端并导入：</strong>将订阅粘贴到客户端的订阅栏并更新配置，开启“规则模式（Rule）”而非“全局模式（Global）”，避免国内网站变慢。</li>
          <li><strong>遇到异常按表排查：</strong>如果出现“连上了但打不开网页”或“更新订阅失败”，直接查阅 <Link href="/troubleshooting/">梯子馆故障排查中心</Link>。</li>
        </ol>

        <h2>四、当前重点关注的月付服务清单（编辑推荐参考）</h2>
        <div className="affiliate-disclosure">{SITE.affiliateDisclosure}</div>
        <p>
          以下为梯子馆当前已核对2026年11月28日最新价格与优惠码的 6 家月付候选品牌。更完整的筛选器与 29 家品牌档案请前往 <Link href="/jichang-tuijian/">机场推荐核心页</Link> 或 <Link href="/brands/">品牌档案库</Link>。
        </p>
        <table>
          <thead>
            <tr>
              <th>品牌</th>
              <th>月付折前</th>
              <th>月流量</th>
              <th>优惠码</th>
              <th>直达</th>
            </tr>
          </thead>
          <tbody>
            {priorityBrands.map((b) => (
              <tr key={b.slug}>
                <td><Link href={`/reviews/${b.slug}/`}>{b.name}</Link></td>
                <td>¥{b.plans[0]?.originalPriceCNY}/月</td>
                <td>{b.plans[0]?.trafficGB} GB</td>
                <td><code>{b.promoCode}</code></td>
                <td>
                  {b.affiliateUrl && (
                    <a href={b.affiliateUrl} target="_blank" rel="nofollow sponsored noopener">
                      官网入口 ↗
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>五、关于免费梯子与便宜梯子的理性提醒</h2>
        <p>
          许多新手在入门阶段会搜索“免费梯子”。我们在 <Link href="/tizi-baike/mianfei-tizi-fengxian/">免费梯子风险说明</Link> 中详细拆解了免费节点的运营成本来源：服务器与跨境带宽属于刚性支出，长期免费的服务往往伴随着限速、广告劫持或数据安全隐患。对于有日常学习、办公或 AI 工具使用需求的用户，选择 15–18 元/月的透明月付方案通常更省心。
        </p>

        <h2>六、梯子推荐专题延伸阅读</h2>
        <ul>
          <li><Link href="/tizi-baike/diannao-tizi-zhinan/">电脑梯子选择与配置指南</Link></li>
          <li><Link href="/tizi-baike/shouji-tizi-zhinan/">手机梯子（iOS 与安卓）选择指南</Link></li>
          <li><Link href="/tizi-baike/pianyi-wending-tizi/">便宜梯子与稳定梯子如何平衡预算</Link></li>
          <li><Link href="/tizi-baike/xiaobai-tizi-rumen/">新手小白梯子入门完整流程</Link></li>
          <li><Link href="/ai-jiaocheng/">AI 使用教程：ChatGPT / Claude / Gemini 实战指南</Link></li>
        </ul>

        <h2>七、常见问题解答（FAQ）</h2>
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
