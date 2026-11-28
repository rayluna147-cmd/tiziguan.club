import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, 'content');
const DATE = '2026-11-28';

function writeMd(section, slug, frontmatter, body) {
  const dir = path.join(CONTENT_DIR, section);
  fs.mkdirSync(dir, { recursive: true });
  const fmLines = ['---'];
  for (const [k, v] of Object.entries(frontmatter)) {
    if (Array.isArray(v)) {
      if (v.length === 0) {
        fmLines.push(`${k}: []`);
      } else if (typeof v[0] === 'string') {
        fmLines.push(`${k}:`);
        v.forEach((item) => fmLines.push(`  - "${item.replace(/"/g, '\\"')}"`));
      } else {
        fmLines.push(`${k}:`);
        v.forEach((obj) => {
          const keys = Object.keys(obj);
          keys.forEach((ok, idx) => {
            const prefix = idx === 0 ? '  - ' : '    ';
            fmLines.push(`${prefix}${ok}: "${String(obj[ok]).replace(/"/g, '\\"')}"`);
          });
        });
      }
    } else if (typeof v === 'boolean') {
      fmLines.push(`${k}: ${v}`);
    } else if (v !== undefined && v !== null) {
      fmLines.push(`${k}: "${String(v).replace(/"/g, '\\"')}"`);
    }
  }
  fmLines.push('---', '', body.trim(), '');
  fs.writeFileSync(path.join(dir, `${slug}.md`), fmLines.join('\n'), 'utf8');
}

// ============================================================================
// 1. SIX PRIORITY BRAND DEEP REVIEWS (content/reviews/)
// ============================================================================
const brandReviews = [
  {
    slug: 'guangnianti',
    name: '光年梯',
    en: 'GuangNianTi',
    rank: 1,
    price: 18,
    traffic: 120,
    unit: '0.15',
    code: 'GNT80',
    url: 'https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY',
    angle: '在六家重点推广品牌中，光年梯以折前 18 元/月提供 120GB 月流量（折合 0.15 元/GB），在已知公开参数中拥有最低的单位流量成本。',
    compare: '与同为 18 元起步的极连云（100GB）相比，光年梯每月多出 20GB 基础额度；与 15 元档位的快狸、速界（50GB）相比，仅多花 3 元即可获得 2.4 倍的月流量。',
    audience: '适合日常需要查阅海外技术文档、高频使用 AI 工具、同时有轻中度 YouTube 视频观看需求的用户。',
  },
  {
    slug: 'jilianyun',
    name: '极连云',
    en: 'JiLianYun',
    rank: 2,
    price: 18,
    traffic: 100,
    unit: '0.18',
    code: 'JLY888',
    url: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
    angle: '极连云位列梯子馆编辑推荐第二位，基础月付折前 18 元含 100GB 月流量（折合 0.18 元/GB），并配备专属优惠码 JLY888。',
    compare: '与光年梯同属 18 元主流月付档位，单 GB 成本比 15 元/50GB 档位低 40%，适合作为 100GB 级别的均衡主力或双机场备用方案。',
    audience: '适合每月流量消耗在 60GB–100GB 之间、希望控制单月支出在 20 元以内的办公与学习用户。',
  },
  {
    slug: 'kuaili',
    name: '快狸',
    en: 'KuaiLi',
    rank: 3,
    price: 15,
    traffic: 50,
    unit: '0.30',
    code: 'kl888',
    url: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
    angle: '快狸位列编辑推荐第三位，基础月付折前 15 元含 50GB 月流量，优惠码 kl888，属于典型的低门槛轻量月付方案。',
    compare: '需要如实说明的是：快狸与位列第四的速界在已知公开月付价格（15元）与流量（50GB）上完全一致。在缺乏同环境独立实测前，本站不虚构两者之间的速度或稳定性差异。',
    audience: '适合预算严格控制在 15 元以内、主要进行文字检索、邮件收发与 AI 对话的轻度用户。',
  },
  {
    slug: 'sujie',
    name: '速界',
    en: 'SuJie',
    rank: 4,
    price: 15,
    traffic: 50,
    unit: '0.30',
    code: 'sujie888',
    url: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w',
    angle: '速界位列编辑推荐第四位，基础月付折前 15 元含 50GB 月流量，优惠码 sujie888，定位为轻量级月付入口。',
    compare: '与快狸同为 15 元/50GB 档位；与可信云（15元/60GB）相比少 10GB 标称流量。下单前建议结合官网实时节点列表与优惠后实付价综合衡量。',
    audience: '适合需要低价备用订阅，或仅在电脑/手机端轻度使用海外信息服务的用户。',
  },
  {
    slug: 'edgenova',
    name: '边缘节点',
    en: 'EdgeNova',
    rank: 5,
    price: 25,
    traffic: 100,
    unit: '0.25',
    code: 'xk808',
    url: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL',
    angle: '边缘节点（EdgeNova）位列编辑推荐第五位，基础月付折前 25 元含 100GB 月流量（折合 0.25 元/GB），优惠码 xk808。',
    compare: '在六家重点品牌中，边缘节点的 25 元起步价最高，单 GB 成本高于 18 元档位的光年梯与极连云。建议用户在付费前仔细查看官网的线路类型与优惠码折后价。',
    audience: '适合预算在 25 元左右、希望在主流 18 元档位之外考察其他品牌节点覆盖情况的进阶用户。',
  },
  {
    slug: 'kexinyun',
    name: '可信云',
    en: 'KexinYun',
    rank: 6,
    price: 15,
    traffic: 60,
    unit: '0.25',
    code: 'kxy80',
    url: 'https://everett7623.kosingaff.com//#/?code=4PQnpXx6',
    angle: '可信云位列编辑推荐第六位，基础月付折前 15 元含 60GB 月流量（折合 0.25 元/GB），优惠码 kxy80。',
    compare: '在三家 15 元起步的轻量品牌（快狸、速界、可信云）中，可信云提供的 60GB 月流量比 50GB 多出 10GB 余量，单位流量成本更具优势。',
    audience: '适合预算上限 15 元、但担心 50GB 月流量在月底略显紧张的轻量用户。',
  },
];

brandReviews.forEach((b) => {
  writeMd(
    'reviews',
    b.slug,
    {
      title: `${b.name}（${b.en}）深度评测：套餐价格、流量参数与选择建议`,
      seoTitle: `${b.name}怎么样？${b.name}套餐价格、优惠码与评测｜梯子馆`,
      description: `${b.name}（${b.en}）独立评测档案：折前月付${b.price}元含${b.traffic}GB月流量，优惠码${b.code}。客观拆解套餐成本、已知限制、客户端兼容与实测资料状态。`,
      category: '品牌深度评测',
      parentTopic: '品牌测评中心',
      parentUrl: '/reviews/',
      publishedAt: DATE,
      updatedAt: DATE,
      author: '梯子馆编辑部',
      sourceNote: '2026-11-28 用户提供最新价格与链接；性能待独立实测',
      keywords: [`${b.name}`, `${b.name}怎么样`, `${b.name}优惠码`, '机场测评', '机场推荐'],
      readingTime: '8 分钟',
      archiveNo: `TZ-REV-0${b.rank}`,
      featured: b.rank <= 2,
      marginNote: `本评测基于 2026-11-28 已核对的套餐价格与推广链接撰写。本站未对 ${b.name} 进行虚构测速，所有待核实字段均已明确标注。`,
      faq: [
        { q: `${b.name}的优惠码是多少？`, a: `根据 2026-11-28 最新核对资料，${b.name}的优惠码为 ${b.code}，具体折扣比例与适用周期请以官网结算页实时显示为准。` },
        { q: `${b.name}适合重度 4K 视频用户吗？`, a: `基础月付套餐为 ${b.traffic}GB，如果长期观看高码率 4K 视频，建议先用倍率计算器评估消耗，或在官网查看更高流量档位。` },
      ],
      relatedLinks: [
        { title: '查看 29 家机场品牌档案库', href: '/brands/' },
        { title: '返回机场推荐核心指南', href: '/jichang-tuijian/' },
        { title: '查看光年梯 vs 极连云对比', href: '/compare/guangnianti-vs-jilianyun/' },
        { title: '查看快狸 vs 速界 vs 可信云对比', href: '/compare/kuaili-vs-sujie-vs-kexinyun/' },
      ],
    },
    `
## 一、品牌基本信息与编辑推荐位次说明

${b.name}（${b.en}）在梯子馆 2026 年重点推广品牌名单中位列 **第 ${b.rank} 位**。必须明确指出：该位次属于**用户指定的编辑推荐顺序**，并非独立实验室测速排名。

${b.angle}

| 核心字段 | 已核实资料 | 可信度标记 |
| --- | --- | --- |
| 品牌名称 | ${b.name}（${b.en}） | 已核对 |
| 基础月付折前价 | ¥${b.price} / 月 | 用户提供价格 |
| 基础月流量 | ${b.traffic} GB / 月（按周期重置） | 用户提供价格 |
| 折合单 GB 成本 | ¥${b.unit} / GB（折前） | 公式计算 |
| 专属优惠码 | \`${b.code}\` | 用户提供 |
| 独立实测状态 | 暂无统一环境独立测速记录 | 待核实 |

> **推广关系说明**：本页包含 ${b.name} 的推广链接（[前往 ${b.name} 官网入口](${b.url})）。通过该链接注册或购买，梯子馆可能获得佣金，不影响你的实际支付价格。梯子馆不是 ${b.name} 官方，亦不代为承诺退款、稳定性或隐私保障。

## 二、套餐参数与横向对比分析

评估一家机场是否符合自己的预算，不能只看单月标价，而应将“月付总价”“月流量”“节点倍率”放在一起计算。

${b.compare}

如果日常使用的节点存在 1.5x 或 2x 倍率，${b.traffic}GB 的标称流量实际可承载的传输量会相应缩减。建议下单前先在 [机场推荐页的倍率计算器](/jichang-tuijian/) 中输入你的预估倍率，确认真实可用额度是否够用。

## 三、适用人群与购买需求匹配

${b.audience}

在决定是否购买前，建议先回答以下三个问题：

1. **是否需要多设备同时在线？** 目前 ${b.name} 的具体设备数上限标记为“待核实”，如果你有电脑、手机、平板同时在线需求，请务必在官网下单页确认设备限制条款。
2. **是否依赖特定地区 AI 或流媒体？** ChatGPT、Claude、Gemini 以及 Netflix 对出口 IP 的风控会随时变化，任何品牌都无法承诺永久全节点解锁。
3. **是否先从月付开始？** 无论优惠码折扣力度如何，首次购买均建议选择月付周期，在实际宽带环境（电信/联通/移动）下验证晚高峰体验后再决定是否续费。

## 四、已知限制与待核实资料清单

为了保持独立出版物的客观与透明，以下字段当前尚未获得独立第三方实测或 PDF 资料库补充，特此如实列明：

- **线路架构**：是否采用 IPLC/IEPL 专线或 BGP 中转，需以官网节点说明及后续实测为准。
- **协议与客户端**：主流客户端（Clash Verge、v2rayN、Shadowrocket、v2rayNG、sing-box）通常通过通用订阅或 Clash 订阅兼容，具体支持协议以面板下发为准。
- **审计与隐私政策**：在缺乏独立安全审计的前提下，不对其“无日志”或“无审计”程度作绝对化背书。
- **历史测速资料**：当前无统一测试环境下的独立测速数据，因此不将其标记为“已实测晚高峰不卡”或“绝对低延迟”。

## 五、实操建议与客户端配置

如果你已决定试用 ${b.name} 的月付套餐，可按以下路径快速完成配置：

- **Windows / macOS 用户**：推荐使用 [Clash Verge 使用教程](/clients/clash-verge-jiaocheng/) 或 [v2rayN 教程](/clients/v2rayn-jiaocheng/)。
- **iPhone / Android 用户**：分别参考 [Shadowrocket 小火箭教程](/clients/shadowrocket-jiaocheng/) 与 [v2rayNG 安卓教程](/clients/v2rayng-jiaocheng/)。
- **遇到订阅或连接异常**：直接查阅 [机场订阅失败排查](/troubleshooting/dingyue-shibai-gengxin/) 与 [连上了但打不开网页排查](/troubleshooting/lianshang-dabukai-wangye/)。
`
  );
});

// ============================================================================
// 2. KNOWLEDGE ARTICLES ACROSS ALL SECTIONS
// ============================================================================
const articles = [
  // --- 机场百科 (10) ---
  {
    section: 'jichang-baike',
    slug: 'jichang-shi-shenme',
    archiveNo: 'TZ-BK-001',
    title: '机场是什么？代理机场的工作原理与新手完整科普',
    category: '机场百科',
    parentTopic: '机场百科',
    parentUrl: '/jichang-baike/',
    description: '用通俗语言解释“机场”一词的由来、代理节点转发原理、与传统VPN的区别以及新手入门需要准备什么。',
    keywords: ['机场是什么', '机场推荐是什么意思', '机场科普'],
    body: `
## 为什么代理服务被称为“机场”？

在中文网络工具语境中，“机场”最初源于早期开源代理客户端 Shadowsocks 的纸飞机图标——提供大量“纸飞机”节点的服务器集群便被戏称为“机场”。如今它泛指提供多地区代理节点订阅、按月流量或周期计费的网络转发服务商。

## 机场的基本工作链路

当你在电脑或手机上打开 Clash Verge、v2rayN 或 Shadowrocket 等客户端并启用规则模式时，网络请求会按以下路径流转：

1. **本地分流判断**：客户端根据规则列表（Rule）判断目标域名属于国内直连还是海外代理。
2. **加密封装传输**：需要代理的流量会被加密（如 Trojan、VLESS、Shadowsocks 协议）并发送至入口服务器或中转节点。
3. **目标落地访问**：由位于香港、日本、新加坡、美国或欧洲的落地服务器代为请求目标网站，再将结果加密返回你的设备。

## 新手使用机场需要准备什么？

- **一份机场订阅服务**：按月购买流量套餐，获取一条“订阅链接”。参考 [机场推荐核心指南](/jichang-tuijian/)。
- **一个对应系统的客户端软件**：机场本身通常不强制绑定专用软件，而是兼容开源或主流第三方客户端。参考 [客户端知识库](/clients/)。
- **基础排障意识**：了解系统代理开关、规则模式与更新订阅操作。遇到问题可随时查阅 [故障排查中心](/troubleshooting/)。
`,
  },
  {
    section: 'jichang-baike',
    slug: 'jichang-dingyue-lianjie',
    archiveNo: 'TZ-BK-002',
    title: '机场订阅是什么？订阅链接与订阅地址的区别及安全用法',
    category: '机场百科',
    parentTopic: '机场百科',
    parentUrl: '/jichang-baike/',
    description: '详解机场订阅链接的工作机制、Clash订阅与通用订阅的区别，以及为什么绝对不能将个人订阅地址泄露给他人。',
    keywords: ['机场订阅', '订阅链接', '订阅地址'],
    body: `
## 订阅链接与订阅地址的区别

在日常沟通中，“订阅链接”和“订阅地址”基本指向同一个 URL，但部分机场面板会区分不同客户端格式：

- **通用订阅（Base64）**：适用于 v2rayN、v2rayNG、Shadowrocket 等客户端，拉取后解码为节点列表。
- **Clash / Mihomo 订阅（YAML）**：不仅包含节点信息，还自带完整的分流规则（国内直连、海外代理、广告拦截等），适合 Clash Verge 与 Stash。

## 为什么订阅链接等同于你的账号密码？

订阅链接中通常包含你的唯一鉴权 Token。**任何人拿到你的订阅链接，都可以直接导入客户端消耗你的套餐流量**，甚至触发服务商的“多设备异常风控”。

## 安全使用建议

1. 不要在公开论坛、群聊截图中暴露完整订阅 URL。
2. 如果怀疑泄露，立即登录机场后台点击“重置订阅链接”，旧链接会随即失效。
3. 当节点无法连接或服务商更换域名时，在客户端点击“更新订阅”即可同步最新节点配置。若更新失败，请查看 [机场订阅失败排查指南](/troubleshooting/dingyue-shibai-gengxin/)。
`,
  },
  {
    section: 'jichang-baike',
    slug: 'jichang-jiedian-beilv',
    archiveNo: 'TZ-BK-003',
    title: '机场节点与流量倍率怎么算？节点数量与地区选择指南',
    category: '机场百科',
    parentTopic: '机场百科',
    parentUrl: '/jichang-baike/',
    description: '解释节点倍率的计算方式（0.5x/1x/2x/5x），以及香港、日本、新加坡、美国节点在不同使用场景下的选择策略。',
    keywords: ['机场节点', '节点倍率', '倍率怎么算', '节点地区'],
    body: `
## 流量倍率的计算公式

**扣除套餐流量 = 实际消耗流量 × 节点倍率**。

例如，你观看了一段消耗 2GB 真实流量的高清视频：
- 使用 **1x 标准节点**：扣除 2GB。
- 使用 **2x 专线节点**：扣除 4GB。
- 使用 **0.2x 或 0.5x 低倍率下载节点**：仅扣除 0.4GB 或 1GB。

你可以直接使用 [机场推荐页的倍率计算器](/jichang-tuijian/) 换算自己的实际单 GB 成本。

## 常见节点地区怎么选？

| 地区 | 物理距离与延迟特点 | 常见适用场景 |
| --- | --- | --- |
| 香港 / 台湾 | 物理距离最近，通常延迟最低 | 日常网页浏览、轻度办公（注意部分 AI 服务不支持香港 IP） |
| 日本 / 新加坡 | 延迟适中，国际出口带宽充裕 | ChatGPT / Claude / Gemini、跨国协作、流媒体 |
| 美国 / 欧洲 | 物理距离较远，延迟相对较高 | 特定美区服务、AI 工具兜底、学术文献检索 |

## 节点数量越多越好吗？

不一定。几十个维护良好、负载均衡的节点远胜于上百个长期超时或重复指向同一机房的“凑数节点”。
`,
  },
  {
    section: 'jichang-baike',
    slug: 'jichang-shebei-xianzhi',
    archiveNo: 'TZ-BK-004',
    title: '多设备机场与不限设备机场说明：同时在线规则怎么看',
    category: '机场百科',
    parentTopic: '机场百科',
    parentUrl: '/jichang-baike/',
    description: '解析机场“设备数限制”的技术统计方式（在线IP数 vs 客户端数），帮助多设备用户避免误触封禁规则。',
    keywords: ['多设备机场', '不限设备机场', '设备数限制'],
    body: `
## 机场如何统计“同时在线设备数”？

多数机场后台并非统计你安装了多少个客户端，而是统计**同一时间段内发起代理请求的独立公网 IP 数量**（或并发连接数）：

- **同一 Wi-Fi 下**：你的电脑、手机、平板共享同一个家庭宽带出口 IP，在按 IP 计数的系统里通常只算 1 个在线 IP。
- **不同网络环境**：手机用 5G 流量、电脑连公司 Wi-Fi，此时会产生 2 个独立出口 IP。

## “不限设备”等于可以多人合租吗？

**不等于。** 绝大多数标明“不限设备”的机场仍会在服务条款中禁止公开分享订阅或大规模合租，一旦触发异常并发或跨省高频切换 IP，仍可能被限速或重置订阅。购买前请务必确认官网的合理使用条款（FUP）。
`,
  },
  {
    section: 'jichang-baike',
    slug: 'jichang-paolu-panduan',
    archiveNo: 'TZ-BK-005',
    title: '机场避坑与跑路怎么判断？评估机场是否靠谱的实用清单',
    category: '机场百科',
    parentTopic: '机场百科',
    parentUrl: '/jichang-baike/',
    description: '总结机场行业常见的跑路前兆、异常低价陷阱与理性风控原则，帮助新手降低试错损失。',
    keywords: ['机场避坑', '机场跑路怎么判断', '机场是否靠谱'],
    body: `
## 五个需要警惕的高风险信号

1. **反常识的超低价年付促销**：如果某服务商以远低于行业正常带宽成本的价格力推“两年付/三年付/永久套餐”，往往意味着短期回笼资金压力较大。
2. **官网与公告频道长期静默**：节点大面积失效超过 48 小时却没有任何维护公告或工单回复。
3. **过度夸大的绝对承诺**：宣称“永不跑路”“绝对不限速”“100% 永久解锁所有平台”的文案，通常缺乏基本工程常识。
4. **强制要求绑定小众闭源客户端**：拒绝提供标准 Clash/V2Ray 订阅、只允许安装来历不明的闭源安装包时，需高度警惕隐私与安全风险。

## 普通用户的三道防线

- **月付优先**：把单次最大可能损失控制在 15–25 元以内。详见 [月付、季付、年付对比](/pricing/yuefu-jifu-nianfu/)。
- **保留备用方案**：重度依赖网络办公或 AI 工具的用户，可准备一家 15 元档位的轻量机场作为应急备份。
- **核对品牌档案**：在 [梯子馆29家品牌档案库](/brands/) 查看已知参数与资料核实状态。
`,
  },
  {
    section: 'jichang-baike',
    slug: 'jichang-shenji-yinsi',
    archiveNo: 'TZ-BK-006',
    title: '机场审计与无审计是什么？日志保存与隐私条款理性解读',
    category: '机场百科',
    parentTopic: '机场百科',
    parentUrl: '/jichang-baike/',
    description: '解释机场审计规则（屏蔽特定域名/BT下载）与日志记录的区别，说明为什么不能轻信未经核实的绝对无日志宣传。',
    keywords: ['机场审计', '无审计机场', '日志审计'],
    body: `
## 什么是“机场审计”？

在机场行业中，“审计规则”通常指节点服务器端配置的访问过滤列表，常见用途包括：

- 屏蔽 BT/PT 版权下载，防止机房因 DMCA 投诉封禁服务器。
- 屏蔽垃圾邮件端口（SMTP）与恶意扫描流量。
- 按运营方合规策略屏蔽特定敏感域名。

## 日志记录与“无日志”声明如何理性看待？

即使服务端不主动保存你的完整浏览历史，为了实现流量计费、设备数限制与防滥用，系统仍需要记录**流量统计、连接时间戳或在线 IP 计数**。

> **梯子馆核查原则**：在没有公开、可验证的独立第三方安全审计报告前，本站不会将任何机场标记为“绝对无日志”或“绝对无审计”。对于涉及高敏感度的商业机密传输，始终应依赖应用层端到端加密（HTTPS/TLS/SSH）。
`,
  },
  {
    section: 'jichang-baike',
    slug: 'jichang-cesu-fangfa',
    archiveNo: 'TZ-BK-007',
    title: '机场测速方法与稳定性判断：延迟、丢包、抖动与晚高峰评估',
    category: '机场百科',
    parentTopic: '机场百科',
    parentUrl: '/jichang-baike/',
    description: '教你看懂真实延迟（URL Test）、丢包率与晚高峰（20:00-23:00）测速逻辑，避免被单次跑分截图误导。',
    keywords: ['稳定机场', '机场测速方法', '晚高峰不卡机场', '低延迟机场'],
    body: `
## 为什么单次测速截图不能代表真实体验？

很多推广帖会贴出凌晨 3 点的千兆测速图，但这几乎没有参考价值。国内跨境网络真正的压力测试发生在 **每晚 20:00 至 23:00 的晚高峰**，此时普通国际出口拥塞最严重。

## 四个核心观测指标

1. **真实 HTTP 延迟（URL Test）**：比单纯 ICMP Ping 更准确，能反映建立 TLS 握手的真实耗时。
2. **丢包率（Packet Loss）**：哪怕只有 3%–5% 的丢包，网页打开也会明显卡顿，游戏会出现瞬移。
3. **延迟抖动（Jitter）**：视频会议与实时语音对抖动极度敏感，稳定的 80ms 远好于在 40ms–300ms 间剧烈跳动的线路。
4. **单线程持续吞吐**：决定你打开海外网页与加载高清视频首帧的速度。

如果当前节点速度变慢，可按 [机场速度慢、延迟高排查指南](/troubleshooting/sudu-man-yanchi-gao/) 逐步定位问题。
`,
  },
  {
    section: 'jichang-baike',
    slug: 'jichang-liumeiti-ai',
    archiveNo: 'TZ-BK-008',
    title: '流媒体机场与AI工具网络使用：ChatGPT、Claude、Gemini环境科普',
    category: '机场百科',
    parentTopic: '机场百科',
    parentUrl: '/jichang-baike/',
    description: '说明 ChatGPT、Claude、Gemini 与 Netflix/Disney+ 对节点地区与 IP 纯净度的要求，以及遇到风控时的排查思路。',
    keywords: ['ChatGPT机场', 'AI机场', '流媒体机场', 'Claude网络使用', 'Gemini网络使用'],
    body: `
## AI 工具与流媒体为什么会限制特定节点？

OpenAI（ChatGPT）、Anthropic（Claude）、Google（Gemini）以及 Netflix/Disney+ 都会结合**地区合规政策**与**IP 风险评分**决定是否放行请求：

- **地区限制**：部分 AI 服务不支持香港或特定地区 IP，切换至日本、新加坡、美国或欧洲节点是第一步。
- **IP 风险评分**：如果大量用户通过同一个数据中心出口 IP 高频注册或自动化请求，该 IP 可能触发验证码或暂时拦截。

## 理性预期与使用建议

1. 没有任何机场能保证 100% 节点全时段稳定解锁所有平台，兼容状态需以当日实际测试为准。
2. 使用 AI 工具时尽量固定在 1–2 个低风控地区节点，避免短时间内在十几个国家间频繁切换，降低账号触发安全验证的概率。
3. 想系统学习 AI 工具本身的使用技巧，请直接访问 [梯子馆 AI 使用教程专栏](/ai-jiaocheng/)。
`,
  },
  {
    section: 'jichang-baike',
    slug: 'jichang-waimao-bangong',
    archiveNo: 'TZ-BK-009',
    title: '外贸、跨境电商、直播与远程办公网络工具选择指南',
    category: '机场百科',
    parentTopic: '机场百科',
    parentUrl: '/jichang-baike/',
    description: '区分普通共享机场与商业固定独享IP的边界，帮助外贸、TikTok、跨境电商与学术研究用户选对方案。',
    keywords: ['外贸机场', '跨境电商机场', '远程办公机场', '学术机场', 'TikTok机场'],
    body: `
## 不同商业场景的真实网络需求

并非所有出海业务都适合直接使用普通共享机场，必须按风控等级区分：

- **外贸邮件、海关数据、海外社媒浏览、学术文献检索（Google Scholar / arXiv）**：对 IP 独享要求较低，更看重**连接稳定、不掉线与低丢包**，常规优质月付机场即可满足。
- **跨境电商店铺后台（Amazon / Shopify）与 TikTok 矩阵运营**：平台对多人共享的数据中心 IP 极为敏感。此类高风控账号操作建议评估**独立静态住宅 IP 或企业级合规专线**，不要将核心店铺直接暴露在高频变动的共享节点下。
- **海外视频会议与远程办公**：优先选择延迟抖动小、支持 UDP 转发的节点，并在会议前提前测试备用线路。
`,
  },
  {
    section: 'jichang-baike',
    slug: 'jichang-shuyu-daquan',
    archiveNo: 'TZ-BK-010',
    title: '机场行业常见术语大全：从订阅、分流、TUN模式到落地机',
    category: '机场百科',
    parentTopic: '机场百科',
    parentUrl: '/jichang-baike/',
    description: '一文查清机场与梯子领域最常见的 15 个核心术语，让新手不再被专业名词劝退。',
    keywords: ['机场术语', '分流规则', 'TUN模式', '落地机'],
    body: `
## 核心术语速查表

- **订阅（Subscription）**：包含全部节点与分流规则的远程配置链接。
- **规则模式（Rule）**：国内网站直连、海外网站走代理，日常最推荐的模式。
- **全局模式（Global）**：所有流量强制走代理，仅在排查规则遗漏时临时开启。
- **系统代理（System Proxy）**：接管浏览器等遵循系统代理设置的软件流量。
- **TUN 模式（虚拟网卡）**：在系统底层接管几乎所有应用的流量，适合游戏、终端命令行与不遵循系统代理的桌面软件。
- **中转机 / 入口机**：位于国内或周边地区、负责将流量稳定转发至海外落地机的服务器。
- **落地机**：最终访问目标网站的海外出口服务器，决定目标网站看到的 IP 归属地。
- **倍率（Multiplier）**：节点流量消耗系数，如 2x 代表用 1GB 扣 2GB。
`,
  },

  // --- 梯子百科 (6) ---
  {
    section: 'tizi-baike',
    slug: 'diannao-tizi-zhinan',
    archiveNo: 'TZ-TZ-001',
    title: '电脑梯子选择与配置指南：Windows 与 macOS 新手实操',
    category: '梯子百科',
    parentTopic: '梯子推荐专题',
    parentUrl: '/tizi-tuijian/',
    description: '专为桌面端用户编写的电脑梯子指南，涵盖客户端选型、系统代理与 TUN 模式切换及常见问题。',
    keywords: ['电脑梯子', 'Windows梯子', 'Mac梯子'],
    body: `
## 电脑端为什么优先推荐“机场 + Clash Verge / v2rayN”？

相比动辄 60–90 元/月的传统桌面 VPN，使用开源客户端搭配月付机场具有三大优势：支持精细的国内外分流（不影响国内网银、微信与下载速度）、月付成本低（15–25 元/月）、同一订阅可同步给手机使用。

## Windows 与 macOS 客户端选择建议

- **Windows**：首选 [Clash Verge](/clients/clash-verge-jiaocheng/)（界面现代、规则完善）或 [v2rayN](/clients/v2rayn-jiaocheng/)（轻量稳定）。
- **macOS**：Apple Silicon（M1–M4）与 Intel 芯片均支持 Clash Verge Rev；若追求原生体验可了解 Stash。

## 配置完成后的两个必检项

1. 确认已开启 **系统代理（System Proxy）**。
2. 在代理模式中选择 **规则（Rule）**，并手动测速选择一个延迟合理的节点。
`,
  },
  {
    section: 'tizi-baike',
    slug: 'shouji-tizi-zhinan',
    archiveNo: 'TZ-TZ-002',
    title: '手机梯子选择指南：iPhone（iOS）与 Android 安卓配置差异',
    category: '梯子百科',
    parentTopic: '梯子推荐专题',
    parentUrl: '/tizi-tuijian/',
    description: '对比 iPhone 与安卓手机安装梯子客户端的完整流程、商店账号准备与省电分流技巧。',
    keywords: ['手机梯子', 'iPhone梯子', '安卓梯子'],
    body: `
## iPhone 与安卓的核心差异

- **Android 安卓**：可直接从 GitHub Releases 下载开源 APK 安装，软件完全免费，主流选择为 [v2rayNG](/clients/v2rayng-jiaocheng/) 与 [sing-box](/clients/sing-box-jiaocheng/)。
- **iOS / iPhone**：由于 App Store 区域政策，需使用美区/港区等非大陆区 Apple ID 下载 [Shadowrocket（小火箭，约 $2.99）](/clients/shadowrocket-jiaocheng/)、[Quantumult X 或 Stash](/clients/quantumult-x-stash/)。

## 手机端省电与稳定技巧

1. 开启“按需连接”前先测试分流规则是否正常，避免频繁重连耗电。
2. 遇到微信图片加载慢或国内 App 异常，检查是否误开了“全局代理”，切回“配置/规则”模式即可恢复。
`,
  },
  {
    section: 'tizi-baike',
    slug: 'mianfei-tizi-fengxian',
    archiveNo: 'TZ-TZ-003',
    title: '免费梯子知识与常见风险说明：为什么不建议长期依赖',
    category: '梯子百科',
    parentTopic: '梯子推荐专题',
    parentUrl: '/tizi-tuijian/',
    description: '客观分析免费梯子的成本结构、带宽瓶颈与潜在隐私安全风险，给出合理的低成本替代思路。',
    keywords: ['免费梯子', '免费VPN风险'],
    body: `
## 免费梯子的真实成本由谁承担？

跨境服务器租用与国际带宽均需按月支付真金白银。市面上的“免费梯子”通常属于以下三类：

1. **商业服务的限速体验版**：限制流量、限制节点地区或强制观看广告，用于引导升级付费。
2. **公开公益或爬虫收集的共享节点**：存活周期极短，晚高峰几乎无法打开网页。
3. **来源不明的免费 App**：存在流量劫持、注入广告甚至收集设备隐私信息的潜在风险。

## 安全底线建议

如果你只是偶尔应急查资料，也请**切勿在免费梯子环境下登录网银、主邮箱、工作后台或输入密码**。若每周都有固定使用需求，15 元/月的轻量付费方案（如 [快狸](/reviews/kuaili/)、[速界](/reviews/sujie/)、[可信云](/reviews/kexinyun/)）在时间成本与安全性上远胜免费工具。
`,
  },
  {
    section: 'tizi-baike',
    slug: 'pianyi-wending-tizi',
    archiveNo: 'TZ-TZ-004',
    title: '便宜梯子与稳定梯子如何平衡预算？15元到25元档位解析',
    category: '梯子百科',
    parentTopic: '梯子推荐专题',
    parentUrl: '/tizi-tuijian/',
    description: '拆解 15 元、18 元与 25 元月付档位的流量结构，教你用合理预算获得够用的日常体验。',
    keywords: ['便宜梯子', '稳定梯子', '好用的梯子'],
    body: `
## 预算与流量的合理区间

在当前市场中，**15–25 元/月**是个人用户最具实用价值的月付区间：

- **15 元档（50GB–60GB）**：适合纯文字办公、查资料与 AI 对话，代表参数见 [快狸](/reviews/kuaili/)、[速界](/reviews/sujie/) 与 [可信云](/reviews/kexinyun/)。
- **18 元档（100GB–120GB）**：单 GB 成本显著下降，兼顾视频与多设备，代表参数见 [光年梯](/reviews/guangnianti/) 与 [极连云](/reviews/jilianyun/)。
- **25 元档（100GB）**：如 [边缘节点](/reviews/edgenova/)，建议结合优惠码折后价与实际线路说明评估。
`,
  },
  {
    section: 'tizi-baike',
    slug: 'vpn-tizi-qubie',
    archiveNo: 'TZ-TZ-005',
    title: 'VPN梯子与科学上网工具分类：一张表看懂所有方案',
    category: '梯子百科',
    parentTopic: '梯子推荐专题',
    parentUrl: '/tizi-tuijian/',
    description: '理清传统 VPN、代理机场、浏览器插件代理与自建服务器之间的本质区别。',
    keywords: ['VPN梯子', '科学上网工具'],
    body: `
## 四类常见工具的定位边界

1. **商业 VPN**：主打一键全局加密与跨国隐私保护，但在国内复杂网络环境下抗干扰能力因品牌而异，且单月价格偏高。
2. **代理机场**：专为高效分流与多地区低延迟访问设计，需配合第三方客户端，是目前中文用户最主流的选择。
3. **浏览器代理插件**：仅接管浏览器流量，无法代理桌面客户端或终端工具。
4. **自建 VPS**：完全掌控服务器，适合有 Linux 维护能力的技术用户。

更详细的对比请阅读 [机场和VPN区别](/compare/jichang-vs-vpn/)。
`,
  },
  {
    section: 'tizi-baike',
    slug: 'xiaobai-tizi-rumen',
    archiveNo: 'TZ-TZ-006',
    title: '新手小白梯子入门完整流程：10分钟完成首次配置',
    category: '梯子百科',
    parentTopic: '梯子推荐专题',
    parentUrl: '/tizi-tuijian/',
    description: '零基础图文逻辑教程：从挑选月付套餐、下载客户端、导入订阅到验证网络连通。',
    keywords: ['小白梯子入门', '梯子使用教程'],
    body: `
## 新手四步速通清单

1. **选定月付套餐**：先从 15–18 元月付开始，不要一上来就买年付。
2. **下载官方开源客户端**：Windows/Mac 选 Clash Verge，安卓选 v2rayNG，iPhone 选 Shadowrocket。
3. **复制订阅并导入**：在机场用户中心复制订阅链接，粘贴到客户端的“订阅/配置”栏并更新。
4. **开启规则模式并测试**：打开系统代理开关，选择延迟较低的节点，访问目标网页测试连通性。

如果卡在任何一步，请直接前往 [网络故障排查中心](/troubleshooting/) 对照症状解决。
`,
  },

  // --- AI 使用教程 (10) ---
  {
    section: 'ai-jiaocheng',
    slug: 'chatgpt-xinshou-jiaocheng',
    archiveNo: 'TZ-AI-001',
    title: 'ChatGPT新手教程：注册准备、基础使用与常见问题',
    category: 'ChatGPT 专题',
    parentTopic: 'AI使用教程',
    parentUrl: '/ai-jiaocheng/',
    description: '面向中文新手的 ChatGPT 入门指南：账号注册要点、免费版与付费版功能边界、界面操作与常见报错排查。',
    keywords: ['ChatGPT新手教程', 'ChatGPT注册与基础使用', 'ChatGPT常见问题'],
    body: `
## 一、使用 ChatGPT 前的基本准备

ChatGPT 是 OpenAI 推出的对话式人工智能助手。在开始使用前，建议准备：

- **常用国际邮箱**：如 Gmail、Outlook 等，用于接收验证码与账号安全通知。
- **合规的访问网络环境**：请确保出口地区位于 OpenAI 官方支持列表内（例如日本、新加坡、美国或欧洲地区）。如遇地区不支持提示，可参考 [AI工具网络环境科普](/jichang-baike/jichang-liumeiti-ai/)。

## 二、核心功能入口速览

1. **常规对话与推理**：适合日常问答、翻译、总结与结构化思考。
2. **联网搜索（Search）**：可实时检索最新公开网页并附带来源链接，减少模型知识截止日期带来的滞后。
3. **文件上传与图像理解**：支持上传 PDF、Word、Excel 表格与截图进行分析。
4. **语音与图像生成**：移动端与桌面端均提供语音对话能力，并支持按自然语言描述生成配图。

## 三、新手常见报错与应对

- **提示“Access Denied”或无法加载**：通常与当前出口 IP 被风控有关，尝试更换非香港地区的低风险节点并清除浏览器缓存。
- **回答过于笼统**：不是模型能力不足，而是提示词缺少背景、目标与输出格式约束。下一步建议阅读 [ChatGPT 提示词入门](/ai-jiaocheng/chatgpt-tishici-rumen/)。
`,
  },
  {
    section: 'ai-jiaocheng',
    slug: 'chatgpt-tishici-rumen',
    archiveNo: 'TZ-AI-002',
    title: 'ChatGPT提示词入门：写出高命中率指令的四要素框架',
    category: 'ChatGPT 专题',
    parentTopic: 'AI使用教程',
    parentUrl: '/ai-jiaocheng/',
    description: '告别模糊提问：用“角色 + 背景 + 任务约束 + 输出格式”四要素模板，显著提升 ChatGPT 的中文输出质量。',
    keywords: ['ChatGPT提示词入门', 'AI提示词写作'],
    body: `
## 为什么你的提问总得到“正确但无用”的废话？

大语言模型本质上是根据上下文概率生成回复。当你只输入“帮我写一份周报”时，模型只能给出最平庸的通用模板。

## 四要素结构化提示词框架

1. **背景（Context）**：交代你的岗位、项目阶段与受众。
2. **目标（Goal）**：明确这次输出要解决什么具体问题。
3. **约束（Constraints）**：字数限制、禁用套话、必须包含的数据点。
4. **格式（Format）**：要求使用 Markdown 表格、要点清单或对比结构。

## 实战对比示例

- **低效写法**：“帮我分析一下竞品。”
- **高效写法**：“你是一名 B2B SaaS 产品经理。以下是两款协作工具的功能清单（粘贴文本）。请用表格对比它们在权限管理、API 开放度和定价门槛上的差异，并用 3 条 bullet points 总结对中小团队的选型建议，总字数控制在 500 字以内。”
`,
  },
  {
    section: 'ai-jiaocheng',
    slug: 'chatgpt-wenjian-shuju',
    archiveNo: 'TZ-AI-003',
    title: 'ChatGPT文件上传、数据分析与联网搜索实战教程',
    category: 'ChatGPT 专题',
    parentTopic: 'AI使用教程',
    parentUrl: '/ai-jiaocheng/',
    description: '教你利用 ChatGPT 的文件解析、Python 数据分析与联网检索能力，高效处理长 PDF 报告与 Excel 表格。',
    keywords: ['ChatGPT文件上传与分析', 'ChatGPT数据分析', 'ChatGPT联网搜索'],
    body: `
## 一、长文档 PDF / Word 快速提炼

上传行业报告或合同草案后，不要只说“总结一下”，建议分两步提问：
1. 先让模型提取目录结构、核心结论与关键数据表。
2. 再针对你关心的章节追问具体条款、潜在风险或数据口径。

## 二、Excel / CSV 数据分析

上传表格后，ChatGPT 可在沙箱中运行 Python 代码完成清洗、透视表统计与趋势图表绘制。**注意**：涉及公司核心财务或客户隐私的数据，上传前务必先做脱敏处理。

## 三、联网搜索与交叉核实

开启联网搜索后，要求模型“列出信息来源链接与发布日期”，并亲自点开关键原始链接核实，避免将二手传闻当成事实。
`,
  },
  {
    section: 'ai-jiaocheng',
    slug: 'chatgpt-bangong-biancheng',
    archiveNo: 'TZ-AI-004',
    title: 'ChatGPT办公效率与编程辅助指南：邮件、会议纪要与代码调试',
    category: 'ChatGPT 专题',
    parentTopic: 'AI使用教程',
    parentUrl: '/ai-jiaocheng/',
    description: '面向职场与开发者的 ChatGPT 高频工作流：会议纪要结构化、跨语言商务邮件润色与报错日志定位。',
    keywords: ['ChatGPT办公使用', 'ChatGPT编程辅助', 'AI办公效率'],
    body: `
## 一、职场高频办公场景

- **会议纪要转行动项**：将杂乱的语音转文字稿粘贴进去，要求按“决议事项 / 负责人 / 截止时间 / 待确认风险”四列输出。
- **商务邮件润色**：给出中文草稿，要求改写为“礼貌但立场坚定”的英文商务邮件，并提供两个语气版本。

## 二、编程辅助与排错技巧

1. 贴报错时同时提供**完整错误堆栈 + 最小复现代码 + 运行环境版本**。
2. 让模型先解释“为什么会报错”，再给出修复补丁，避免盲目复制引入新 Bug。
`,
  },
  {
    section: 'ai-jiaocheng',
    slug: 'claude-xinshou-jiaocheng',
    archiveNo: 'TZ-AI-005',
    title: 'Claude新手教程：长文档分析、中文写作与项目上下文',
    category: 'Claude 专题',
    parentTopic: 'AI使用教程',
    parentUrl: '/ai-jiaocheng/',
    description: '系统介绍 Anthropic Claude 的核心优势：超长上下文理解、自然克制的中文写作风格与 Projects 知识库用法。',
    keywords: ['Claude新手教程', 'Claude文档分析', 'Claude写作使用'],
    body: `
## Claude 最突出的三大特点

1. **长文档理解精准**：在处理数万字的 PDF、技术规范或访谈记录时，Claude 对细节的召回与逻辑连贯性表现优秀。
2. **中文表达更自然**：相比容易出现“总而言之/综上所述”等模板化措辞的模型，Claude 在给出风格参考后能写出更贴近人类编辑习惯的文章。
3. **Artifacts 实时预览**：生成 HTML、SVG、React 组件或结构化文档时，可在右侧独立窗口实时渲染与迭代。

## 写作润色实用指令

将你的初稿发给 Claude，并附上明确要求：“保留我的核心观点与数据，删除空洞的过渡句，把长难句拆分为清晰短句，不要使用列表堆砌。”
`,
  },
  {
    section: 'ai-jiaocheng',
    slug: 'claude-daima-gongzuoliu',
    archiveNo: 'TZ-AI-006',
    title: 'Claude代码辅助与项目工作流：从需求拆解到重构审查',
    category: 'Claude 专题',
    parentTopic: 'AI使用教程',
    parentUrl: '/ai-jiaocheng/',
    description: '如何用 Claude 进行多文件架构设计、代码审查（Code Review）与测试用例编写。',
    keywords: ['Claude代码辅助', 'Claude项目工作流', 'AI编程入门'],
    body: `
## 高效的 Claude 编程四步法

1. **先设计接口，再写实现**：让 Claude 先输出数据结构、函数签名与边界条件，确认无误后再生成完整代码。
2. **善用 Projects 固定规范**：在 Claude Projects 中放入项目的技术栈说明、编码规范与目录结构，避免每次对话重复解释背景。
3. **代码审查模式**：将 PR 改动发给 Claude，专门要求它检查“空指针风险、并发竞态、性能瓶颈与安全漏洞”。
4. **自动补全单元测试**：针对核心业务逻辑，要求覆盖正常路径、极值边界与异常输入。
`,
  },
  {
    section: 'ai-jiaocheng',
    slug: 'gemini-xinshou-jiaocheng',
    archiveNo: 'TZ-AI-007',
    title: 'Gemini新手教程：多模态文件分析与Google生态办公应用',
    category: 'Gemini 专题',
    parentTopic: 'AI使用教程',
    parentUrl: '/ai-jiaocheng/',
    description: '介绍 Google Gemini 的原生多模态能力（文本、图片、音视频与超长上下文）及在日常研究办公中的应用。',
    keywords: ['Gemini新手教程', 'Gemini提示词', 'Gemini文件分析', 'Gemini办公应用'],
    body: `
## Gemini 的核心优势场景

- **原生多模态理解**：不仅能读文字与图片，还支持直接分析长视频、音频与大型代码库。
- **超长上下文窗口**：适合一次性投入多份参考资料、整本电子书或大型财报进行跨文档检索。
- **Google Workspace 协同**：与 Gmail、Google Docs、Sheets、Drive 深度联动，适合重度 Google 生态办公人群。

## 实用提示词技巧

处理多份上传文件时，明确要求 Gemini“按文件来源标注页码或段落位置，只基于上传材料回答，不要自行补充未提及的数据”。
`,
  },
  {
    section: 'ai-jiaocheng',
    slug: 'claude-vs-chatgpt',
    archiveNo: 'TZ-AI-008',
    title: 'Claude与ChatGPT深度比较：写作、编程、搜索与日常办公怎么选',
    category: 'AI 工具比较',
    parentTopic: 'AI使用教程',
    parentUrl: '/ai-jiaocheng/',
    description: '从中文写作质感、编程能力、联网检索、生态插件四个维度客观对比 Claude 与 ChatGPT。',
    keywords: ['Claude与ChatGPT比较', 'AI工具比较'],
    body: `
## 核心维度对比

| 维度 | ChatGPT | Claude |
| --- | --- | --- |
| 综合生态与多模态 | 语音、图像生成、联网搜索一体化成熟 | 侧重文本、长文档、代码与 Artifacts 预览 |
| 中文长文写作 | 信息全面，但需提示词约束去模板化 | 语感自然、克制，适合深度编辑与改写 |
| 编程与架构分析 | 通用代码与 Python 数据分析强 | 复杂重构、长上下文代码理解口碑突出 |

**选择建议**：需要全能一站式工具（搜索+画图+语音+办公）优先 ChatGPT；核心需求是深度写作、长文档研读与大型代码工程则优先 Claude。
`,
  },
  {
    section: 'ai-jiaocheng',
    slug: 'gemini-vs-chatgpt',
    archiveNo: 'TZ-AI-009',
    title: 'Gemini与ChatGPT实用比较：Google生态协同与多模态能力评测',
    category: 'AI 工具比较',
    parentTopic: 'AI使用教程',
    parentUrl: '/ai-jiaocheng/',
    description: '对比 Google Gemini 与 ChatGPT 在长上下文、音视频理解、Google Docs 联动与日常问答中的差异。',
    keywords: ['Gemini与ChatGPT比较', 'AI工具选择'],
    body: `
## 什么时候优先用 Gemini？

1. 你需要一次性分析极长的资料、多份 PDF 或直接理解音视频内容。
2. 你的日常工作流深度绑定 Gmail、Google Drive 与 Google Docs。

## 什么时候优先用 ChatGPT？

1. 你习惯使用丰富的自定义指令、语音交互与成熟的数据分析沙箱。
2. 你需要更通用的跨平台桌面/移动端体验。
`,
  },
  {
    section: 'ai-jiaocheng',
    slug: 'ai-gongju-tuijian-yinsi',
    archiveNo: 'TZ-AI-010',
    title: 'AI工具推荐、选择框架与隐私安全使用指南',
    category: 'AI 综合专题',
    parentTopic: 'AI使用教程',
    parentUrl: '/ai-jiaocheng/',
    description: '建立理性 AI 工具选型框架，并说明使用云端大模型时保护个人与企业数据隐私的五条红线。',
    keywords: ['AI工具推荐', 'AI工具隐私安全', 'AI学习方法'],
    body: `
## 数据隐私保护的五条红线

1. **绝不上传明文密钥与密码**：包括 API Key、私钥、数据库密码与机场订阅链接。
2. **敏感文档先脱敏**：上传合同、薪资表或客户名单前，将真实姓名、身份证号与金额替换为占位符。
3. **检查训练数据开关**：在 ChatGPT / Claude / Gemini 的隐私设置中，按需关闭“将对话用于模型改进”。
4. **核实 AI 幻觉**：涉及法律条款、医疗建议、精确统计数据与历史日期时，务必回溯权威原始出处。
5. **区分个人版与企业版**：团队处理内部商业机密时，应使用具备明确零数据留存（ZDR）协议的 API 或企业版方案。
`,
  },

  // --- 客户端知识库 (7) ---
  {
    section: 'clients',
    slug: 'clash-verge-jiaocheng',
    archiveNo: 'TZ-CL-001',
    title: 'Clash Verge使用教程与Clash Meta（Mihomo）内核配置指南',
    category: '桌面端客户端',
    parentTopic: '客户端知识库',
    parentUrl: '/clients/',
    description: '完整讲解 Clash Verge 在 Windows 与 macOS 上的安装、订阅导入、系统代理与 TUN 模式开启方法。',
    keywords: ['Clash Verge使用教程', 'Clash Meta使用教程', 'Clash for Windows机场'],
    body: `
## 为什么现在推荐使用 Clash Verge（Mihomo 内核）？

早期的 Clash for Windows 已停止维护，目前社区主流替代方案是开源的 **Clash Verge Rev**，默认内置 Mihomo（原 Clash Meta）内核，原生支持 VLESS、Hysteria2、TUIC、Trojan、Shadowsocks 等现代协议。

## 四步完成配置

1. **导入订阅**：打开左侧“订阅（Profiles）”，粘贴机场提供的 Clash 订阅链接，点击“导入”。
2. **选中配置**：点击刚刚导入的卡片使其高亮生效。
3. **选择节点**：进入“代理（Proxies）”，在“规则（Rule）”模式下点击延迟测试图标，选择可用节点。
4. **开启代理**：进入“设置（Settings）”，打开“系统代理（System Proxy）”。若需代理命令行或游戏，再按需开启 TUN 模式。

遇到配置报错请查阅 [Clash导入订阅失败排查](/troubleshooting/clash-peizhi-cuowu/)。
`,
  },
  {
    section: 'clients',
    slug: 'v2rayn-jiaocheng',
    archiveNo: 'TZ-CL-002',
    title: 'v2rayN使用教程：Windows轻量级客户端安装与订阅导入',
    category: 'Windows 客户端',
    parentTopic: 'Windows客户端',
    parentUrl: '/clients/windows/',
    description: 'Windows 老牌开源代理客户端 v2rayN 的下载、核心选择（Xray/sing-box）、订阅更新与路由分流设置。',
    keywords: ['v2rayN使用教程', 'v2rayN机场', 'Windows客户端安装'],
    body: `
## v2rayN 的特点

v2rayN 是 Windows 平台长期活跃的开源客户端，体积轻巧、支持 Xray-core 与 sing-box 双内核，非常适合偏好简洁列表界面的用户。

## 快速上手步骤

1. 从 GitHub 官方仓库下载对应架构（通常为 \`windows-64-With-Core\`）的压缩包并解压到非系统盘目录。
2. 点击顶部菜单“订阅分组 → 订阅分组设置 → 添加”，填入别名与机场通用订阅地址。
3. 点击“订阅分组 → 更新全部订阅（不通过代理）”。
4. 在主列表选中节点按回车设为活动服务器，底部状态栏将系统代理设为“自动配置系统代理”，路由设为“绕过大陆”。
`,
  },
  {
    section: 'clients',
    slug: 'shadowrocket-jiaocheng',
    archiveNo: 'TZ-CL-003',
    title: 'Shadowrocket（小火箭）使用教程与海外App Store售价说明',
    category: 'iOS 客户端',
    parentTopic: 'iOS客户端',
    parentUrl: '/clients/ios/',
    description: 'iPhone/iPad 最常用的 Shadowrocket 购买说明、订阅导入、全局路由设置与常见订阅失败解决。',
    keywords: ['Shadowrocket使用教程', 'Shadowrocket机场', 'iOS小火箭'],
    body: `
## 购买与下载说明

Shadowrocket（俗称小火箭）为付费软件，在美区 App Store 的常规标价约为 **$2.99 美元**（一次性买断，无订阅费）。需使用非中国大陆区 Apple ID 登录后购买下载，切勿使用来历不明的共享账号登录 iCloud 设置（仅可在 App Store 商店内临时切换）。

## 导入订阅与推荐设置

1. 点击右上角 \`+\` 号，类型选择 **Subscribe**，在 URL 栏粘贴机场订阅地址并保存。
2. 回到首页，点击 **全局路由**，选择 **配置（Config）**（即规则分流模式），避免国内 App 变慢。
3. 点击顶部连通性测试，选择低延迟节点后打开总开关即可。

若导入失败，请查看 [iOS小火箭订阅失败排查](/troubleshooting/shouji-dingyue-shibai/)。
`,
  },
  {
    section: 'clients',
    slug: 'quantumult-x-stash',
    archiveNo: 'TZ-CL-004',
    title: 'Quantumult X与Stash iOS客户端对比指南：进阶分流怎么选',
    category: 'iOS 客户端',
    parentTopic: 'iOS客户端',
    parentUrl: '/clients/ios/',
    description: '对比 iOS 平台三款主流付费客户端（Shadowrocket、Quantumult X、Stash）的定价、配置复杂度与适用人群。',
    keywords: ['Quantumult X使用教程', 'Stash使用教程', 'iOS客户端比较'],
    body: `
## iOS 三大付费客户端对比

| 客户端 | 约略售价（美区） | 核心特色 | 推荐人群 |
| --- | --- | --- | --- |
| Shadowrocket | ~$2.99 | 上手最简单、协议支持全 | 绝大多数 iPhone 新手与日常用户 |
| Quantumult X | ~$7.99 | 强大的重写（Rewrite）与脚本分流 | 熟悉规则编写的进阶玩家 |
| Stash | ~$3.99 | 深度兼容 Clash YAML 配置与 macOS 同步 | 电脑端使用 Clash Verge 的苹果全家桶用户 |
`,
  },
  {
    section: 'clients',
    slug: 'v2rayng-jiaocheng',
    archiveNo: 'TZ-CL-005',
    title: 'v2rayNG安卓客户端安装与订阅导入教程',
    category: 'Android 客户端',
    parentTopic: 'Android客户端',
    parentUrl: '/clients/android/',
    description: 'Android 免费开源客户端 v2rayNG 的下载、架构选择（arm64-v8a）、订阅更新与绕过局域网及大陆设置。',
    keywords: ['v2rayNG使用教程', 'v2rayNG机场', '安卓客户端'],
    body: `
## 安装包架构怎么选？

现代安卓手机几乎全部为 64 位 ARM 处理器，从 GitHub Releases 下载时优先选择文件名包含 \`arm64-v8a\` 的 APK 安装包即可。

## 四步配置流程

1. 点击左上角菜单 → **订阅分组设置** → 右上角 \`+\`，粘贴机场通用订阅地址并保存。
2. 返回主界面，点击右上角三点菜单 → **更新订阅**。
3. 在“设置 → 路由设置 → 预定义规则”中选择 **绕过局域网及大陆地址**。
4. 选中一个节点，点击右下角启动按钮并允许创建本地 VPN 连接。
`,
  },
  {
    section: 'clients',
    slug: 'sing-box-jiaocheng',
    archiveNo: 'TZ-CL-006',
    title: 'sing-box全平台客户端使用入门：新一代通用代理平台',
    category: '全平台客户端',
    parentTopic: '客户端知识库',
    parentUrl: '/clients/',
    description: '介绍开源通用代理内核 sing-box 在 Android、iOS、Windows 与 macOS 上的优势与配置注意事项。',
    keywords: ['sing-box使用教程', 'sing-box机场'],
    body: `
## 什么是 sing-box？

sing-box 是近年来发展迅速的新一代通用代理内核，性能开销低、内存占用小，原生支持 VLESS、Hysteria2、TUIC、ShadowTLS 等前沿协议，且官方提供 Android、iOS（SFI）、macOS（SFM）等图形化客户端。

## 新手使用注意事项

sing-box 原生配置文件采用 JSON 格式，与传统 Clash YAML 不直接通用。使用前请确认你的机场面板是否提供 **sing-box 专用订阅格式**，或通过支持 sing-box 内核的客户端（如 v2rayN）间接导入。
`,
  },
  {
    section: 'clients',
    slug: 'xieyi-ss-v2ray-trojan',
    archiveNo: 'TZ-CL-007',
    title: '代理协议科普：SS、SSR、V2Ray、Trojan与客户端兼容关系',
    category: '协议科普',
    parentTopic: '客户端知识库',
    parentUrl: '/clients/',
    description: '区分代理服务商、传输协议与客户端软件三层概念，避免新手混淆 Clash 与 V2Ray。',
    keywords: ['SS机场', 'SSR机场', 'V2Ray机场', 'Trojan机场', 'Clash机场'],
    body: `
## 千万不要混淆这三个概念

- **机场（服务商）**：提供服务器与订阅链接的商家。
- **协议（Protocol）**：数据加密与伪装传输的规则，如 Shadowsocks（SS）、VMess/VLESS（V2Ray/Xray）、Trojan、Hysteria2。
- **客户端（Client）**：装在你电脑或手机上的软件，如 Clash Verge、v2rayN、Shadowrocket。

## 常见协议现状速览

- **SS / Shadowsocks**：轻量高效，配合专线中转至今仍被广泛使用。
- **SSR**：早期分支，目前已逐步淘汰，不建议新项目依赖。
- **V2Ray（VMess / VLESS）**：生态最完善，VLESS + Reality 在抗干扰方面表现突出。
- **Trojan**：将代理流量伪装为标准 HTTPS 流量，兼容性好。
`,
  },

  // --- 故障排查 (7) ---
  {
    section: 'troubleshooting',
    slug: 'lianshang-dabukai-wangye',
    archiveNo: 'TZ-TR-001',
    title: '机场连上了但打不开网页怎么办？分步排查清单',
    category: '连接排障',
    parentTopic: '故障排查中心',
    parentUrl: '/troubleshooting/',
    description: '节点显示有延迟却无法打开任何网页？按系统代理、浏览器插件冲突、系统时间偏差与DNS设置四步快速修复。',
    keywords: ['机场连上了但打不开网页', '连接正常打不开网页'],
    body: `
## 问题现象

客户端已开启，节点测试显示有延迟，但浏览器打开海外网站一直转圈、提示超时或 \`ERR_PROXY_CONNECTION_FAILED\`。

## 按顺序排查的五个步骤

1. **检查系统代理开关**：在 Clash Verge 或 v2rayN 中确认“系统代理”处于开启状态；不要同时运行两个代理客户端（端口会冲突）。
2. **检查浏览器代理插件**：如果浏览器安装了 SwitchyOmega 等插件，请切换为“系统代理”或暂时禁用插件。
3. **校对电脑/手机系统时间**：VMess/Trojan 等协议对时间精度极其敏感，误差超过 90 秒会导致握手直接失败。请在系统设置中开启“自动同步时间”。
4. **切换节点与协议测试**：尝试切换不同地区的节点，排除单个落地机故障。
5. **检查本地 DNS 与杀毒软件**：关闭浏览器自带的自定义 DoH（安全 DNS）测试，或临时关闭第三方安全软件的网络拦截功能。
`,
  },
  {
    section: 'troubleshooting',
    slug: 'dingyue-shibai-gengxin',
    archiveNo: 'TZ-TR-002',
    title: '机场订阅失败与更新订阅失败怎么办？完整排查步骤',
    category: '订阅排障',
    parentTopic: '故障排查中心',
    parentUrl: '/troubleshooting/',
    description: '解决 Clash、v2rayN、小火箭更新订阅时报错超时、SSL 证书错误或返回空配置的问题。',
    keywords: ['机场订阅失败', '更新订阅失败'],
    body: `
## 常见原因

1. 机场原订阅域名被拦截，需前往官网备用入口复制新订阅地址。
2. 客户端开启了“通过代理更新订阅”，而当前选中的旧节点已经失效，形成死循环。
3. 套餐已到期或流量已耗尽。

## 解决方法

1. 先**关闭系统代理**，再执行“不通过代理更新订阅”。
2. 将订阅链接直接粘贴到浏览器地址栏试一下能否下载文本；若浏览器也打不开，说明需要登录官网重置或更换订阅域名。
3. 确认是否选错了订阅格式（例如把 Base64 通用订阅直接导入到仅支持 YAML 的旧版配置栏）。
`,
  },
  {
    section: 'troubleshooting',
    slug: 'jiedian-bu-xianshi',
    archiveNo: 'TZ-TR-003',
    title: '机场节点少或节点不显示怎么办？原因与恢复方法',
    category: '订阅排障',
    parentTopic: '故障排查中心',
    parentUrl: '/troubleshooting/',
    description: '导入订阅后节点列表为空或只剩一两条提示信息？教你快速定位套餐状态与客户端内核兼容性问题。',
    keywords: ['机场节点少', '节点不显示'],
    body: `
## 为什么列表里只有“剩余流量/到期时间”而没有可用节点？

- **套餐已过期或流量清零**：面板会保留一条状态提示节点，但隐藏所有真实线路。
- **客户端版本过旧**：机场已升级至 VLESS 或 Hysteria2 协议，老旧客户端无法识别并自动过滤掉了这些节点。

## 修复步骤

1. 登录机场官网确认套餐有效期与剩余流量。
2. 将客户端升级到最新版本（如 Clash Verge Rev 或最新版 v2rayNG / Shadowrocket）。
3. 删除旧订阅后重新导入并更新。
`,
  },
  {
    section: 'troubleshooting',
    slug: 'sudu-man-yanchi-gao',
    archiveNo: 'TZ-TR-004',
    title: '机场速度慢、延迟高怎么办？从本地Wi-Fi到节点切换排查',
    category: '性能排障',
    parentTopic: '故障排查中心',
    parentUrl: '/troubleshooting/',
    description: '区分本地宽带瓶颈、晚高峰拥塞与节点选错导致的网速变慢，提供可执行优化步骤。',
    keywords: ['机场速度慢', '延迟高怎么办'],
    body: `
## 分步定位瓶颈

1. **先测本地裸连**：关闭代理测试本地宽带速度，排除路由器卡顿或 2.4GHz Wi-Fi 干扰。
2. **避免选错物理地区**：日常网页浏览优先测试香港、台湾、日本、新加坡等近距离节点，不要默认挂在欧美节点。
3. **避开全局模式**：确保处于“规则模式（Rule）”，否则访问国内视频与网盘也会绕道海外导致极慢。
4. **晚高峰分流切换**：在 20:00–23:00 拥塞时段，手动切换到负载较低的备用地区节点。
`,
  },
  {
    section: 'troubleshooting',
    slug: 'wufa-lianjie-chaoshi',
    archiveNo: 'TZ-TR-005',
    title: '机场无法连接、连接超时或失效怎么办？判断与应急方案',
    category: '连接排障',
    parentTopic: '故障排查中心',
    parentUrl: '/troubleshooting/',
    description: '全部节点突然 Timeout 超时怎么办？教你快速区分本地网络拦截、临时维护与机场失效。',
    keywords: ['机场无法连接', '连接超时', '机场被墙了怎么办', '机场失效'],
    body: `
## 快速判断故障归属

1. **切换手机热点测试**：如果电脑连家里宽带超时，但切到手机 5G 热点立刻恢复，说明是本地路由器或宽带 DNS 问题，重启光猫/路由器通常可解。
2. **查看官方公告与更新订阅**：跨国线路维护时服务商会更换入口 IP，先尝试更新订阅。
3. **长期失联处理**：若官网、订阅与客服渠道全部失联超过数日且无公告，请参考 [机场跑路判断清单](/jichang-baike/jichang-paolu-panduan/) 及时止损并切换备用月付服务。
`,
  },
  {
    section: 'troubleshooting',
    slug: 'clash-peizhi-cuowu',
    archiveNo: 'TZ-TR-006',
    title: 'Clash导入订阅失败与YAML配置错误排查指南',
    category: '客户端排障',
    parentTopic: '故障排查中心',
    parentUrl: '/troubleshooting/',
    description: '解决 Clash Verge / Clash Meta 导入订阅时提示 invalid yaml、unsupported proxy type 等报错。',
    keywords: ['Clash导入订阅失败', 'Clash配置错误'],
    body: `
## 常见报错对应解法

- **\`unsupported proxy type\`**：内核版本不支持新协议（如 Hysteria2 / VLESS），请升级到内置 Mihomo 内核的 Clash Verge Rev。
- **\`invalid yaml\` 或返回 HTML 页面**：订阅地址被跳转到了验证页或官网已更换域名，请重新从官网后台复制“Clash 专用订阅”。
- **端口 7890 被占用**：检查任务管理器中是否残留旧版 Clash 进程，结束进程后重启客户端。
`,
  },
  {
    section: 'troubleshooting',
    slug: 'shouji-dingyue-shibai',
    archiveNo: 'TZ-TR-007',
    title: 'iOS小火箭订阅失败与安卓无法导入订阅排查指南',
    category: '移动端排障',
    parentTopic: '故障排查中心',
    parentUrl: '/troubleshooting/',
    description: '解决 iPhone Shadowrocket 与 Android v2rayNG 导入订阅时无响应、格式错误或节点为空的问题。',
    keywords: ['iOS小火箭订阅失败', '安卓无法导入订阅'],
    body: `
## iPhone Shadowrocket 排查

1. 确认复制订阅链接时没有多余空格或换行符。
2. 在小火箭“设置 → 订阅”中确认已开启“打开时更新”，并尝试关闭代理后手动左滑该订阅点击“更新”。
3. 若提示证书错误，检查手机系统时间是否为自动同步。

## Android v2rayNG 排查

1. 确认导入的是**通用订阅（Base64）**而非 Clash YAML 订阅。
2. 授予 v2rayNG 后台运行与网络权限，避免系统省电策略拦截更新请求。
`,
  },

  // --- 套餐价格研究 (4) ---
  {
    section: 'pricing',
    slug: 'yuefu-jifu-nianfu',
    archiveNo: 'TZ-PR-001',
    title: '机场月付、季付、年付怎么选？周期总价与试错风险对比',
    category: '套餐周期',
    parentTopic: '套餐价格研究',
    parentUrl: '/pricing/',
    description: '理性对比月付、季付、半年付与年付的真实成本差异，说明为什么新手应始终从月付起步。',
    keywords: ['机场月付', '机场季付', '机场年付', '机场套餐'],
    body: `
## 周期越长越划算吗？

从账面单价看，年付通常比月付便宜 15%–25%，但前提是**该服务在未来 12 个月内持续符合你的本地网络体验且稳定运营**。

- **月付（强烈推荐新手）**：单月支出 15–25 元，随时可换，试错成本最低。
- **季付**：在已经稳定使用 1–2 个月后，若确有小幅折扣可作为折中方案。
- **年付**：仅建议在你对该品牌的晚高峰表现、客服响应与运营稳定性有长期亲身验证后再考虑。
`,
  },
  {
    section: 'pricing',
    slug: 'pianyi-gaoxingjiabi',
    archiveNo: 'TZ-PR-002',
    title: '便宜机场、平价机场与高性价比套餐参数分析',
    category: '价格研究',
    parentTopic: '套餐价格研究',
    parentUrl: '/pricing/',
    description: '用 2026-11-28 已核对的 6 家重点品牌月付数据，直观对比单月总价与每 GB 成本。',
    keywords: ['便宜机场', '平价机场', '高性价比机场', '机场多少钱'],
    body: `
## 六家重点品牌公开月付参数对照

| 品牌 | 折前月付 | 月流量 | 折合单价（元/GB） | 优惠码 |
| --- | --- | --- | --- | --- |
| [光年梯](/reviews/guangnianti/) | ¥18 | 120 GB | ¥0.15 | \`GNT80\` |
| [极连云](/reviews/jilianyun/) | ¥18 | 100 GB | ¥0.18 | \`JLY888\` |
| [可信云](/reviews/kexinyun/) | ¥15 | 60 GB | ¥0.25 | \`kxy80\` |
| [边缘节点](/reviews/edgenova/) | ¥25 | 100 GB | ¥0.25 | \`xk808\` |
| [快狸](/reviews/kuaili/) | ¥15 | 50 GB | ¥0.30 | \`kl888\` |
| [速界](/reviews/sujie/) | ¥15 | 50 GB | ¥0.30 | \`sujie888\` |

> 注：以上均为用户提供的折前月付参考价格，实际结算价以使用优惠码后官网页面为准。
`,
  },
  {
    section: 'pricing',
    slug: 'liuliangbao-chongzhi',
    archiveNo: 'TZ-PR-003',
    title: '机场流量包、不限时套餐与流量重置包规则详解',
    category: '套餐研究',
    parentTopic: '套餐价格研究',
    parentUrl: '/pricing/',
    description: '区分“每月重置流量”与“一次性不限时总流量”，避免把一次性流量包误当作每月额度。',
    keywords: ['机场流量包', '流量重置包', '流量不够怎么办'],
    body: `
## 务必分清两种流量计费方式

1. **周期重置套餐（月付/季付/年付）**：例如每月 100GB，每个账单日自动清零并重新发放 100GB，当月未用完不结转。
2. **一次性不限时流量包**：例如 50 元购买 200GB 一次性总流量，用完为止、不按月重置。非常适合低频备用用户，但**切勿把一次性总流量误认为每月都有 200GB**。

## 月底流量不够怎么办？

多数机场后台提供“流量重置包”（提前重置当月额度，不延长到期时间），下单前可对比“买重置包”与“直接续费/升级档位”哪个更划算。
`,
  },
  {
    section: 'pricing',
    slug: 'youhuima-shiyong',
    archiveNo: 'TZ-PR-004',
    title: '机场优惠码档案与免费试用核实清单',
    category: '优惠档案',
    parentTopic: '套餐价格研究',
    parentUrl: '/pricing/',
    description: '汇总 2026-11-28 已核对的 6 家重点品牌优惠码；坚持不虚构任何未核实的免费试用活动。',
    keywords: ['机场优惠码', '机场优惠', '机场折扣', '机场试用', '免费试用'],
    body: `
## 已核实优惠码档案（2026-11-28）

- **光年梯**：\`GNT80\`（[查看评测](/reviews/guangnianti/)）
- **极连云**：\`JLY888\`（[查看评测](/reviews/jilianyun/)）
- **快狸**：\`kl888\`（[查看评测](/reviews/kuaili/)）
- **速界**：\`sujie888\`（[查看评测](/reviews/sujie/)）
- **边缘节点**：\`xk808\`（[查看评测](/reviews/edgenova/)）
- **可信云**：\`kxy80\`（[查看评测](/reviews/kexinyun/)）

## 关于“免费试用”的合规说明

当前上述品牌资料中未包含官方书面确认的长期免费试用活动。梯子馆严格遵循事实原则，**不会为任何没有真实试用活动的品牌虚构“免费试用”标签**。
`,
  },

  // --- 比较中心 (4) ---
  {
    section: 'compare',
    slug: 'jichang-vs-vpn',
    archiveNo: 'TZ-CP-001',
    title: '机场和VPN区别是什么？协议、分流、隐私与成本全面对比',
    category: '工具对比',
    parentTopic: '比较中心',
    parentUrl: '/compare/',
    description: '深度对比代理机场与商业 VPN 的技术架构、国内可用性、分流灵活性与年度支出。',
    keywords: ['机场和VPN区别', '机场 vs VPN'],
    body: `
## 核心差异一览

| 对比维度 | 代理机场 | 商业 VPN |
| --- | --- | --- |
| 工作层级 | 应用层代理（灵活规则分流） | 系统网卡级全局加密隧道 |
| 国内直连体验 | 规则模式下国内网站不绕路 | 全局模式下国内 App 易变慢 |
| 月付门槛 | 通常 15–25 元/月 | 单月常达 60–90 元，低价需绑年付 |
| 客户端形态 | 开源第三方客户端（Clash/v2rayN/小火箭） | 品牌自有封闭客户端 |

**结论**：对于日常需要同时流畅使用国内软件与海外网站/AI工具的中文用户，代理机场在分流效率与月付成本上更具优势。
`,
  },
  {
    section: 'compare',
    slug: 'jichang-vs-vps',
    archiveNo: 'TZ-CP-002',
    title: '机场和VPS区别：自建节点与购买机场服务的真实成本对比',
    category: '工具对比',
    parentTopic: '比较中心',
    parentUrl: '/compare/',
    description: '对比租用海外 VPS 自建代理与直接购买月付机场的金钱成本、线路质量与维护精力。',
    keywords: ['机场和VPS区别', '机场 vs 自建'],
    body: `
## 账面成本与隐性时间成本

- **自建 VPS**：普通海外 VPS 月租约 30–50 元，且仅提供单一地区 IP；若追求晚高峰优质回程线路（如 CN2 GIA），月租往往超过 80–150 元，还需自行承担 Linux 安全更新、协议配置与 IP 被封更换的维护精力。
- **购买机场**：15–25 元/月即可获得多地区节点与现成分流规则，无需运维服务器。

**结论**：除非你是开发者且明确需要独享固定 IP，否则对 95% 的普通用户而言，直接购买透明月付机场性价比远高于自建。
`,
  },
  {
    section: 'compare',
    slug: 'guangnianti-vs-jilianyun',
    archiveNo: 'TZ-CP-003',
    title: '光年梯 vs 极连云：18元月付档位参数与适用场景对比',
    category: '品牌对比',
    parentTopic: '比较中心',
    parentUrl: '/compare/',
    description: '同样是折前 18 元/月，光年梯（120GB）与极连云（100GB）在公开参数上有何差异？',
    keywords: ['光年梯 vs 极连云', '光年梯', '极连云'],
    body: `
## 已知公开参数对比

| 项目 | 光年梯 | 极连云 |
| --- | --- | --- |
| 编辑推荐位次 | NO.01 | NO.02 |
| 基础月付折前价 | ¥18 / 月 | ¥18 / 月 |
| 基础月流量 | 120 GB | 100 GB |
| 折合单 GB 成本 | ¥0.15 / GB | ¥0.18 / GB |
| 优惠码 | \`GNT80\` | \`JLY888\` |
| 独立实测状态 | 待核实 | 待核实 |

在已知参数层面，光年梯以相同 18 元折前价提供多出 20GB 的月流量；极连云则适合作为同价位备选或双订阅组合。点击查看 [光年梯评测](/reviews/guangnianti/) 与 [极连云评测](/reviews/jilianyun/)。
`,
  },
  {
    section: 'compare',
    slug: 'kuaili-vs-sujie-vs-kexinyun',
    archiveNo: 'TZ-CP-004',
    title: '快狸 vs 速界 vs 可信云：15元轻量月付档位客观对比',
    category: '品牌对比',
    parentTopic: '比较中心',
    parentUrl: '/compare/',
    description: '三家 15 元起步的轻量月付品牌参数对比，如实呈现流量差异，不虚构未实测的性能结论。',
    keywords: ['快狸', '速界', '可信云', '15元机场对比'],
    body: `
## 15 元档位公开参数对照

| 项目 | 快狸 | 速界 | 可信云 |
| --- | --- | --- | --- |
| 基础月付折前价 | ¥15 / 月 | ¥15 / 月 | ¥15 / 月 |
| 基础月流量 | 50 GB | 50 GB | 60 GB |
| 折合单 GB 成本 | ¥0.30 / GB | ¥0.30 / GB | ¥0.25 / GB |
| 优惠码 | \`kl888\` | \`sujie888\` | \`kxy80\` |

**客观说明**：快狸与速界的已知月付价格和流量完全一致，本站不虚构两者之间的速度差异；可信云在同价下提供 60GB 月流量，多出 10GB 空间。
`,
  },

  // --- 网络基础知识 (4) ---
  {
    section: 'network-knowledge',
    slug: 'iplc-iepl-zhuanxian',
    archiveNo: 'TZ-NW-001',
    title: 'IPLC、IEPL与内网专线是什么？如何读懂机场线路宣传',
    category: '线路原理',
    parentTopic: '网络基础知识',
    parentUrl: '/network-knowledge/',
    description: '科普 IPLC（国际私用出租线路）与 IEPL 的技术含义，以及普通用户如何理性看待品牌线路宣传。',
    keywords: ['IPLC机场', 'IEPL是什么', '专线机场', '内网专线机场'],
    body: `
## IPLC 与 IEPL 的基本概念

- **IPLC（International Private Leased Circuit）**：端到端国际私有专线，物理层面点对点传输，延迟低且不受公网国际出口晚高峰拥塞影响。
- **IEPL（International Ethernet Private Line）**：基于以太网技术的国际专线，灵活度更高。

## 如何理性看待“专线机场”宣传？

真正的商业专线带宽采购成本高昂。普通用户无法仅凭一句宣传文案验证后端是否为纯物理专线，因此**不要将品牌宣传直接等同于独立技术验证**，应以实际晚高峰的延迟稳定度与丢包表现为最终判断依据。
`,
  },
  {
    section: 'network-knowledge',
    slug: 'bgp-zhongzhuan-zhilian',
    archiveNo: 'TZ-NW-002',
    title: 'BGP、中转线路与直连线路有什么区别？路由结构科普',
    category: '线路原理',
    parentTopic: '网络基础知识',
    parentUrl: '/network-knowledge/',
    description: '解释直连、国内中转与多线 BGP 入口在三网（电信/联通/移动）跨网访问中的差异。',
    keywords: ['BGP机场', '中转机场', '直连机场'],
    body: `
## 三种常见路由架构

1. **直连线路**：你的设备直接连接海外服务器。成本最低，但晚高峰极易受普通国际出口拥塞影响。
2. **中转线路**：流量先进入国内或周边中转服务器，再通过优化链路转发到海外落地机，可显著改善丢包。
3. **BGP 多线入口**：入口机房同时接入电信、联通、移动等多家运营商线路，通过 BGP 协议自动选择最优路径，解决跨网访问绕路问题。
`,
  },
  {
    section: 'network-knowledge',
    slug: 'yuansheng-jiakuan-zhuzhai-ip',
    archiveNo: 'TZ-NW-003',
    title: '原生IP、家宽IP与住宅IP有什么区别？概念边界与误区',
    category: 'IP 知识',
    parentTopic: '网络基础知识',
    parentUrl: '/network-knowledge/',
    description: '明确区分数据中心原生 IP、广播 IP 与真实住宅家宽 IP，澄清常见的营销混淆。',
    keywords: ['原生IP机场', '家宽IP机场', '住宅IP机场'],
    body: `
## 千万不要把这三个概念混为一谈

- **原生 IP（Native IP）**：指 IP 的注册归属地与服务器实际所在物理机房一致，但它依然属于**数据中心（IDC）IP**。
- **广播 IP（Broadcast IP）**：将某地区注册的 IP 段通过路由广播到另一地区机房使用，常被流媒体识别为跨区。
- **家宽 IP / 住宅 IP（Residential ISP IP）**：由当地宽带运营商（ISP）分配给真实家庭宽带用户的 IP，在风控系统中信任度最高，但带宽成本昂贵、通常不适合大流量下载。
`,
  },
  {
    section: 'network-knowledge',
    slug: 'dns-yanchi-diubao',
    archiveNo: 'TZ-NW-004',
    title: 'DNS解析、延迟、带宽与丢包基础原理：看懂网络质量指标',
    category: '网络基础',
    parentTopic: '网络基础知识',
    parentUrl: '/network-knowledge/',
    description: '用清晰例子讲透 DNS 解析、RTT 延迟、带宽上限与丢包率如何共同决定你的实际网页打开速度。',
    keywords: ['DNS', '延迟', '带宽', '丢包'],
    body: `
## 四个决定上网体感的基础指标

- **DNS 解析**：把域名翻译成 IP 地址的“电话簿”。如果 DNS 配置不当导致解析到错误地址，就会出现“连上了但打不开网页”。
- **延迟（Latency / RTT）**：数据包往返一次的时间（毫秒 ms）。决定网页点击后的“响应跟手度”。
- **带宽（Bandwidth）**：管道的粗细（Mbps）。决定下载大文件与播放 4K 视频的上限。
- **丢包（Packet Loss）**：传输中途丢失的数据包比例。高丢包会导致 TCP 反复重传，体感比高延迟更糟糕。
`,
  },

  // --- 编辑部最新刊物 (3) ---
  {
    section: 'journal',
    slug: 'issue-001-editorial-manifesto',
    archiveNo: 'TZ-JRN-001',
    title: '发刊词｜为什么我们要把网络工具指南做成一本“复印机独立出版物”',
    category: '编辑部手记',
    parentTopic: '最新文章',
    parentUrl: '/journal/',
    description: '梯子馆 ISSUE 001 创刊说明：拒绝虚构测速与榜单焦虑，建立可核查、可检索的中文网络工具档案。',
    keywords: ['梯子馆', '编辑方法', '独立出版物'],
    body: `
## 创刊初衷

中文互联网上关于“机场推荐”与“梯子推荐”的信息并不少，但真正对读者负责的档案却很稀缺：大量页面充斥着来源不明的测速截图、混淆概念的营销词与过期失效的链接。

梯子馆（TIZIGUAN CLUB）以独立纸本出版物的编纂逻辑重新整理这一领域：**每一条价格标注来源与日期，每一份推广关系明确披露，每一处缺失数据如实标注待核实**。
`,
  },
  {
    section: 'journal',
    slug: '2026-ai-and-network-workflow',
    archiveNo: 'TZ-JRN-002',
    title: '2026 中文知识工作者的 AI 与网络工具组合观察',
    category: '深度观察',
    parentTopic: '最新文章',
    parentUrl: '/journal/',
    description: '梳理 ChatGPT、Claude、Gemini 在日常写作、研究与编程中的分工，以及如何配置稳定低干扰的网络环境。',
    keywords: ['AI办公', 'ChatGPT', 'Claude', 'Gemini'],
    body: `
## 从单一模型到多模型协同

越来越多中文开发者与写作者不再只依赖单一 AI 工具，而是形成了清晰的分工：用 ChatGPT 处理联网检索与数据分析，用 Claude 负责长文档精读与代码重构，用 Gemini 承接多模态与 Google 文档协同。

配套的网络环境也不必盲目追求高价年付，选择透明的 15–18 元月付方案并搭配规则分流，已足以覆盖绝大多数知识工作者的日常需求。
`,
  },
  {
    section: 'journal',
    slug: 'how-to-read-brand-archive',
    archiveNo: 'TZ-JRN-003',
    title: '如何正确阅读梯子馆的 29 家机场品牌档案与可信度标签',
    category: '使用说明',
    parentTopic: '最新文章',
    parentUrl: '/journal/',
    description: '说明“用户提供价格”“品牌宣传”“历史测速”“独立实测”与“待核实”五类标签的含义。',
    keywords: ['品牌档案', '资料可信度'],
    body: `
## 五类资料可信度标签说明

在梯子馆的 [29 家品牌档案库](/brands/) 中，我们严格区分资料来源：

1. **用户提供价格**：由运营方于特定日期（如 2026-11-28）核对提交的公开套餐快照。
2. **品牌宣传**：来自品牌官网的自述文案，未经第三方独立验证。
3. **历史测速记录**：过去某时间点的测试记录，不代表当前实时表现。
4. **独立实测**：在统一可复现环境下完成的实测数据。
5. **待核实**：尚未导入完整资料或未核实的字段，绝不靠猜测补全。
`,
  },
];

articles.forEach((a) => {
  writeMd(
    a.section,
    a.slug,
    {
      title: a.title,
      seoTitle: `${a.title}｜梯子馆`,
      description: a.description,
      category: a.category,
      parentTopic: a.parentTopic,
      parentUrl: a.parentUrl,
      publishedAt: DATE,
      updatedAt: DATE,
      author: '梯子馆编辑部',
      sourceNote: '梯子馆编辑部原创整理与公开文档核实',
      keywords: a.keywords,
      readingTime: '5 分钟',
      archiveNo: a.archiveNo,
      relatedLinks: [
        { title: '机场推荐核心指南', href: '/jichang-tuijian/' },
        { title: '梯子推荐核心指南', href: '/tizi-tuijian/' },
        { title: 'AI使用教程专栏', href: '/ai-jiaocheng/' },
      ],
    },
    a.body
  );
});

console.log(`Generated ${brandReviews.length + articles.length} Markdown articles successfully.`);
