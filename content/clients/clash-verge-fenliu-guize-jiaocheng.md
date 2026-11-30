---
title: "Clash Verge 分流规则与策略组深度配置指南：AI 工具固定节点、国内直连与广告拦截实操"
seoTitle: "Clash Verge分流规则教程：ChatGPT/Claude固定节点与覆写配置｜梯子馆"
description: "系统讲解 Clash Verge（Mihomo 内核）分流规则工作原理、Merge 与 Script 全局覆写实操，教你为 ChatGPT、Claude、Gemini 绑定固定地区节点，避免账号风控并兼顾国内直连速度。"
category: "客户端进阶"
parentTopic: "客户端知识库"
parentUrl: "/clients/"
publishedAt: "2026-11-30"
updatedAt: "2026-11-30"
author: "梯子馆编辑部"
sourceNote: "梯子馆编辑部基于 Mihomo/Clash Verge 公开配置规范整理"
keywords:
  - "Clash Verge分流规则"
  - "Clash规则配置"
  - "ChatGPT固定节点"
  - "Claude分流"
  - "Clash覆写脚本"
readingTime: "16 分钟"
archiveNo: "TZ-CL-008"
marginNote: "本教程基于 Clash Verge Rev 与 Mihomo（原 Clash Meta）内核的公开配置语法编写。不同机场下发的原始策略组名称可能略有差异，套用覆写脚本前请先核对自己的策略组命名。"
faq:
  - q: "为什么导入机场订阅后，不能直接修改原 YAML 文件里的规则？"
    a: "因为每次执行“更新订阅”时，客户端都会用服务端最新拉取的 YAML 覆盖本地原文件，你在原文件里手动添加的规则会全部丢失。正确做法是使用 Clash Verge 内置的 Merge（合并）或 Script（脚本）覆写功能，让自定义规则在每次更新订阅后依然自动生效。"
  - q: "把 ChatGPT、Claude、Gemini 绑定到固定地区节点有什么好处？"
    a: "一是避开不支持的地区（例如部分 AI 平台不支持香港 IP）；二是防止自动测速（URL Test）在对话或 API 调用中途把出口 IP 从日本切到美国再切到新加坡，显著降低触发安全验证码或账号风控的概率。"
  - q: "开启分流规则后，为什么某些国内小众网站还是走代理变慢了？"
    a: "通常是因为该网站域名未收录在规则集的国内白名单中，且其 CDN 节点解析到了海外 IP，导致命中了兜底规则（MATCH）。可以在覆写规则顶部为其手动添加一条 DOMAIN-SUFFIX 直连规则。"
  - q: "规则数量越多越好吗？会不会拖慢电脑网速？"
    a: "不是越多越好。虽然 Mihomo 内核的规则匹配速度极快，但动辄数万条冗余或过期的规则集不仅会增加内存占用，还容易引发规则冲突。保持精简、按需启用的规则结构最稳妥。"
relatedLinks:
  - title: "Clash Verge 基础安装与 Mihomo 内核入门教程"
    href: "/clients/clash-verge-jiaocheng/"
  - title: "Clash 导入订阅失败与 YAML 配置错误排查"
    href: "/troubleshooting/clash-peizhi-cuowu/"
  - title: "ChatGPT、Claude、Gemini 网络环境科普"
    href: "/jichang-baike/jichang-liumeiti-ai/"
  - title: "梯子推荐：从入门选择到客户端使用的完整指南"
    href: "/tizi-tuijian/"
  - title: "机场推荐：品牌、套餐与使用需求的完整选择指南"
    href: "/jichang-tuijian/"
---

## 一、为什么“会装客户端”和“用得顺手”之间差了一套分流规则？

很多用户在完成 [Clash Verge 基础安装](/clients/clash-verge-jiaocheng/) 后，很快会遇到三类让人头疼的日常问题：

1. **AI 工具频繁报错或跳验证**：平时为了网页快，默认连着香港节点，结果一打开 ChatGPT 或 Claude 就提示地区不支持；手动切到日本或美国节点后，国内网页或者其他需要香港低延迟的工具又受影响，每天来回切节点极度繁琐。
2. **国内应用莫名绕路变慢**：明明开着“规则模式（Rule）”，但下载国内网盘、打开企业内网 OA 或连接本地局域网 NAS 时，流量却悄悄走了代理，不仅速度暴跌，还白白烧掉大量月付套餐流量。
3. **每次更新订阅，自定义配置全部归零**：好不容易在本地配置文件里加了几条公司域名直连规则，结果服务商维护节点、点了一次“更新订阅”，之前改的东西瞬间被覆盖清空。

解决这三个痛点的核心，并不是花更多钱换最贵的套餐，而是掌握 **Clash Verge（Mihomo 内核）的分流规则优先级与非破坏性覆写（Merge / Script）机制**。配置完成后，你可以实现：国内网站与局域网全自动直连、AI 工具自动锁定日本/新加坡/美国固定节点、日常海外网页走低延迟节点、并且每次更新订阅都永久保留你的个性化规则。

---

## 二、核心原理拆解：Mihomo 内核如何决定一个请求的去向？

在动手写配置之前，花 3 分钟理解 Mihomo 内核的匹配逻辑，可以帮你避开 90% 的规则冲突问题。

### 1. 自上而下的“首次命中即停止”原则
Clash/Mihomo 的 `rules` 列表严格按照**从第一行到最后一行**的顺序依次比对。只要某一条规则命中了当前网络请求，内核就会立刻停止往下查找，直接把该请求交给这条规则指定的策略组（如 `DIRECT`、`REJECT` 或某个代理组）。

这意味着**规则的排列顺序直接决定结果**：
- 最精确的个人定制规则（例如公司内网域名、AI 平台专用域名、特定直连站点）必须放在**最顶部**。
- 通用广告拦截或恶意域名拦截放在次高位。
- 常见海外服务与流媒体规则放在中间。
- `GEOIP,CN,DIRECT`（国内 IP 直连）放在倒数第二位。
- `MATCH,代理总组`（兜底规则）永远放在**最后一行**。

### 2. 常见规则类型速查表
日常编写自定义分流时，掌握下面 6 种规则语法就足以覆盖绝大多数桌面与办公需求：

| 规则类型 | 写法示例 | 匹配逻辑说明 | 典型用途 |
| --- | --- | --- | --- |
| `DOMAIN` | `DOMAIN,chat.openai.com,AI-Group` | 精确匹配完整域名 | 针对单个特定子域名精准分流 |
| `DOMAIN-SUFFIX` | `DOMAIN-SUFFIX,anthropic.com,AI-Group` | 匹配主域名及所有子域名 | 最常用，一次性覆盖整个平台 |
| `DOMAIN-KEYWORD` | `DOMAIN-KEYWORD,openai,AI-Group` | 域名中包含指定关键词即命中 | 谨慎使用，范围较大易误伤 |
| `IP-CIDR` | `IP-CIDR,192.168.0.0/16,DIRECT,no-resolve` | 按目标 IP 网段匹配 | 局域网、路由器、NAS、公司内网 |
| `GEOIP` | `GEOIP,CN,DIRECT` | 按 GeoIP 数据库判断 IP 归属国家 | 国内流量兜底直连 |
| `MATCH` | `MATCH,Proxy` | 匹配所有未被前面规则命中的请求 | 必须置于规则列表最后一行 |

> **关键细节：`no-resolve` 参数的作用**  
> 在编写 `IP-CIDR` 规则时，强烈建议在末尾加上 `,no-resolve`。如果不加，客户端在比对纯域名请求时，会先发起一次本地 DNS 解析去查它的 IP，这不仅会拖慢海外域名的首屏响应，还可能在本地遭遇 DNS 污染。加上 `no-resolve` 后，只有当请求本身就是直接访问 IP 时才会触发该规则。

### 3. 为什么“规则模式”离不开健康的 DNS 配置？
很多新手反馈“规则写对了，但网页还是打不开”，根源往往在于 DNS。在 Clash Verge 的默认 Fake-IP 模式下，客户端会接管系统的域名解析，先返回一个虚拟的内网 IP（如 `198.18.0.x`）让浏览器立刻建立连接，同时在底层根据域名规则决定是否把请求交给远端落地机解析。这种机制能彻底规避本地 DNS 污染，但如果你的浏览器单独开启了自定义 DoH（安全 DNS），请求就会绕过客户端的域名识别，导致域名分流失效。排查类似问题可参考 [机场连上了但打不开网页排查指南](/troubleshooting/lianshang-dabukai-wangye/)。

---

## 三、实操步骤一：用 Merge（合并覆写）实现无痛自定义规则

Clash Verge Rev 提供了两种覆写方式：**全局扩展覆写配置（Merge，YAML 格式）** 和 **全局扩展脚本（Script，JavaScript 格式）**。对于绝大多数不需要复杂编程逻辑的用户，使用 **Merge 覆写** 是最直观、最不容易写崩配置的方案。

### 第一步：确认你当前订阅里的策略组名称
1. 打开 Clash Verge，点击左侧 **代理（Proxies）**。
2. 查看顶部显示的策略组名称。不同机场的命名习惯不同，常见名称包括：`节点选择`、`Proxy`、`手动选择`、`OpenAI`、`AI`、`国外媒体` 等。
3. 记下你想让 AI 流量指向的目标策略组名（如果原订阅里已经自带 `AI` 或 `ChatGPT` 策略组，直接复用即可；如果没有，下文会教你用脚本自动新建一个）。

### 第二步：在“订阅”页启用全局扩展覆写配置
1. 点击左侧 **订阅（Profiles）**。
2. 在界面右上角或底部找到 **全局扩展覆写配置（Global Extend Config）**，右键选择 **编辑文件**。
3. 在打开的 YAML 编辑器中，使用 `prepend-rules` 字段将你的自定义规则插入到原订阅规则的**最前面**（确保最高优先级）：

```yaml
prepend-rules:
  # 1. 本地局域网与常见办公内网强制直连
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - DOMAIN-SUFFIX,local,DIRECT

  # 2. 国内高频直连补充（防止网盘、代码镜像或办公系统绕路）
  - DOMAIN-SUFFIX,aliyundrive.com,DIRECT
  - DOMAIN-SUFFIX,baidupan.com,DIRECT
  - DOMAIN-SUFFIX,feishu.cn,DIRECT
  - DOMAIN-SUFFIX,dingtalk.com,DIRECT

  # 3. AI 平台精准分流（将 "节点选择" 替换为你实际的 AI 策略组名）
  - DOMAIN-SUFFIX,openai.com,节点选择
  - DOMAIN-SUFFIX,chatgpt.com,节点选择
  - DOMAIN-SUFFIX,oaistatic.com,节点选择
  - DOMAIN-SUFFIX,oaiusercontent.com,节点选择
  - DOMAIN-SUFFIX,anthropic.com,节点选择
  - DOMAIN-SUFFIX,claude.ai,节点选择
  - DOMAIN-SUFFIX,gemini.google.com,节点选择
  - DOMAIN-SUFFIX,generativelanguage.googleapis.com,节点选择
  - DOMAIN-SUFFIX,aistudio.google.com,节点选择
```

4. 保存文件后，回到订阅卡片，右键点击当前正在使用的订阅，确认勾选了应用全局覆写，或重新点击一次该订阅使其重载生效。

---

## 四、实操步骤二：用 Script（扩展脚本）自动创建独立“AI 专用策略组”

如果你的机场订阅里**没有**单独的 `AI 专用` 策略组，每次用 ChatGPT 或 Claude 都得去改总开关，非常不方便。此时可以使用 Clash Verge 的 **全局扩展脚本（Global Extend Script）**，通过一段简洁的 JavaScript 代码，自动从你的节点列表里筛选出日本、新加坡、美国节点，动态生成一个独立的 `AI-Fixed` 策略组，并把三大 AI 平台的域名全部绑定过去。

### 完整可用的扩展脚本示例
在 **订阅 → 全局扩展脚本 → 编辑文件** 中写入以下逻辑（保存前请确保没有语法报错）：

```javascript
function main(config) {
  if (!config || !Array.isArray(config.proxies)) return config;

  // 1. 从现有节点中筛选适合 AI 平台的地区（排除香港，保留日本/新加坡/美国/台湾等）
  const aiNodes = config.proxies
    .map((p) => p.name)
    .filter((name) => /日本|JP|新加坡|SG|美国|US|狮城|东京|圣何塞/i.test(name));

  // 如果未匹配到特定关键词，则回退为全部节点，避免策略组为空报错
  const finalAiNodes = aiNodes.length > 0 ? aiNodes : config.proxies.map((p) => p.name);

  // 2. 创建独立的 AI 固定节点策略组（使用 select 手动固定，避免自动测速频繁跳 IP）
  const aiGroup = {
    name: "AI-Fixed",
    type: "select",
    proxies: finalAiNodes,
  };

  config["proxy-groups"] = config["proxy-groups"] || [];
  // 避免重复插入同名策略组
  if (!config["proxy-groups"].some((g) => g.name === "AI-Fixed")) {
    config["proxy-groups"].unshift(aiGroup);
  }

  // 3. 在规则列表最顶部注入 AI 域名规则
  const aiRules = [
    "DOMAIN-SUFFIX,openai.com,AI-Fixed",
    "DOMAIN-SUFFIX,chatgpt.com,AI-Fixed",
    "DOMAIN-SUFFIX,oaistatic.com,AI-Fixed",
    "DOMAIN-SUFFIX,oaiusercontent.com,AI-Fixed",
    "DOMAIN-SUFFIX,anthropic.com,AI-Fixed",
    "DOMAIN-SUFFIX,claude.ai,AI-Fixed",
    "DOMAIN-SUFFIX,gemini.google.com,AI-Fixed",
    "DOMAIN-SUFFIX,generativelanguage.googleapis.com,AI-Fixed",
    "DOMAIN-SUFFIX,aistudio.google.com,AI-Fixed",
  ];

  config.rules = [...aiRules, ...(config.rules || [])];
  return config;
}
```

### 生效后的使用体验
保存并重载配置后，进入 **代理（Proxies）** 页面，你会看到最上方多了一个名为 **`AI-Fixed`** 的手动选择组：
- 日常上网的主策略组可以继续选延迟最低的香港节点；
- 在 **`AI-Fixed`** 组里，手动点选一个表现稳定的日本、新加坡或美国节点并**长期固定**；
- 从此以后，你打开国内网站直连、打开普通海外网页走香港、打开 ChatGPT / Claude / Gemini 自动走你固定的日本或美国节点，全程零手动切换。

---

## 五、四大高频应用场景分流对照表

不同职业和日常习惯对分流规则的侧重点完全不同。下面这张对照表可以帮助你按需微调自己的策略组：

| 使用场景 | 核心分流需求 | 推荐策略组类型 | 关键注意事项 |
| --- | --- | --- | --- |
| AI 写作与代码辅助（ChatGPT / Claude / Gemini） | 避开受限地区，保持出口 IP 长期稳定 | `select`（手动固定单节点） | 切勿绑定到频繁切换的 `url-test` 自动测速组 |
| 程序员研发（GitHub / npm / Docker / pip） | 低丢包、支持终端命令行走代理 | `url-test` 或 `select` + 按需开启 TUN | 大型镜像拉取前注意检查节点倍率，避免烧光流量 |
| 外贸与跨境办公（Gmail / Slack / Zoom / Notion） | 会议不掉线、账号登录地不突变 | `select`（按业务固定国家） | 严禁在登录重要外贸邮箱或支付后台时频繁跨国切节点 |
| 家庭多设备与国内娱乐 | 国内视频、网盘、游戏、NAS 全直连 | `Rule` 规则模式 + 局域网直连规则 | 确认关闭全局模式（Global），避免国内流量绕道海外 |

---

## 六、广告拦截与隐私保护：如何在不误杀正常功能的前提下精简规则？

不少用户希望顺便用 Clash Verge 拦截网页广告，但在实际配置中经常出现“广告没拦干净，反倒把网站登录验证码、支付回调或图片加载给拦死了”的情况。

### 稳妥的广告拦截三条原则
1. **浏览器广告优先交给浏览器扩展**：在桌面端，uBlock Origin 等浏览器扩展能精确拦截页面元素且随时可针对单个网站一键放行；Clash 层面的 `REJECT` 规则更适合拦截系统级遥测域名或移动端 App 开屏广告。
2. **不要盲目堆砌超大规则集**：同时引入五六份来源不明的十万级广告规则集，极易造成误杀且难以排查。
3. **善用“连接（Connections）”面板实时排错**：当你发现某个网页按钮点不动或图片裂开时，打开 Clash Verge 左侧的 **连接（Connections）**，在搜索框输入该网站域名，立刻就能看到是哪一条规则把请求导向了 `REJECT` 或错误节点，随后在 `prepend-rules` 顶部加一条 `DIRECT` 放行即可。

---

## 七、分流配置常见避坑与排障清单

在修改规则或脚本的过程中，如果遇到配置报错、无法启动或分流不生效，按以下 6 项逐一核查：

1. **YAML 缩进必须使用空格，严禁使用 Tab 键**：YAML 对缩进极其敏感，混用 Tab 键会直接触发 `invalid yaml` 报错。详见 [Clash 配置错误排查指南](/troubleshooting/clash-peizhi-cuowu/)。
2. **策略组名称必须严格一致（区分大小写与空格）**：如果在 `rules` 里写了 `AI-Fixed`，但 `proxy-groups` 里实际叫 `AI-fixed`，内核会直接拒绝加载配置。
3. **测试规则是否生效时，务必先清空旧连接**：修改分流规则后，浏览器里已经建立好的旧 TCP/QUIC 长连接不会立刻迁移到新节点。点击 Clash Verge「连接」页面右上角的“关闭全部连接”，再刷新网页测试，结果才准确。
4. **注意 QUIC（UDP 443）协议对分流与测速的影响**：部分浏览器访问 Google 或 YouTube 时会默认走 HTTP/3（QUIC），若某些节点对 UDP 转发支持不佳，可能出现视频加载转圈。可在规则或浏览器设置中观察 TCP 与 UDP 表现差异。
5. **警惕免费或低质订阅带来的规则污染**：部分来源不明的免费节点或劣质订阅自带混乱甚至带劫持倾向的规则列表。日常使用建议选择结构透明的月付方案，参考 [机场推荐核心指南](/jichang-tuijian/) 与 [梯子推荐核心指南](/tizi-tuijian/) 合理评估预算。
6. **多设备同步配置思路**：如果你同时使用 Windows/Mac（Clash Verge）与 iPhone（Stash），由于 Stash 原生兼容 Clash YAML 与覆写逻辑，同一套分流思路可以几乎无缝迁移；若是 Android 端，则可在 Clash Meta for Android 中复用相同的策略组逻辑。

---

## 八、长期维护与月度流量成本自查

一套优秀的分流规则不仅能让访问更顺畅，还能实实在在帮你省下套餐流量。建议每月初花 2 分钟做一次复盘：
- 打开 Clash Verge 的流量统计或连接记录，检查是否有国内同步盘、系统更新或局域网设备意外走了代理流量；
- 核对你为 `AI-Fixed` 选定的节点倍率（例如 1x 与 2x 的流量扣除差距一倍），结合 [节点倍率与流量成本计算器](/jichang-tuijian/) 评估当前月付档位是否合适；
- 定期从官方开源仓库检查 Clash Verge Rev 稳定版更新，确保对 VLESS Reality、Hysteria2 等现代协议保持良好兼容。

### 延伸阅读
- [Clash Verge 基础安装与订阅导入教程](/clients/clash-verge-jiaocheng/)
- [ChatGPT 新手教程：注册准备、基础使用与常见问题](/ai-jiaocheng/chatgpt-xinshou-jiaocheng/)
- [Claude 新手教程：长文档分析、中文写作与项目上下文](/ai-jiaocheng/claude-xinshou-jiaocheng/)
- [Gemini 新手教程：多模态文件分析与 Google 生态办公应用](/ai-jiaocheng/gemini-xinshou-jiaocheng/)
- [网络故障排查中心：连不上、订阅失败与速度慢诊断手册](/troubleshooting/)
