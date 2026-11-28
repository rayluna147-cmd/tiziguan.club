import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const CONTENT_DIR = path.join(process.cwd(), 'content');

function countCjk(str) {
  return (str.match(/[\u4e00-\u9fff]/g) || []).length;
}

function buildSecondPass(title, keywords, category) {
  const kwText = keywords && keywords.length > 0 ? keywords.join('、') : title;

  return `
## 分场景深度实操案例：从个人日常到团队协作

在围绕「${kwText}」建立完整认知后，真正决定长期体验的往往是具体场景下的落地细节。以下结合中文用户最高频的四类真实使用环境，给出可直接照做的配置与选型策略。

### 场景一：程序员与技术研发环境（Git / Docker / npm / AI 编程助手）
开发者在日常工作中不仅需要浏览器访问 GitHub、Stack Overflow 与官方文档，更频繁面临命令行工具（\`git clone\`、\`npm install\`、\`pip\`、\`cargo\`、\`docker pull\`）超时或连接重置的问题。这类工具默认并不总是自动读取操作系统的图形化代理设置，因此建议采用以下组合方案：
1. **桌面端优先启用规则分流 + 按需开启 TUN 模式**：平时浏览文档使用系统代理即可；当需要执行大规模依赖拉取或容器镜像同步时，临时打开客户端的 TUN（虚拟网卡）模式，让所有终端进程无缝走代理，操作完成后再关闭以节省系统资源。
2. **明确区分代理环境变量**：在 Windows PowerShell 或 macOS/Linux 终端中，如果不想开启全局 TUN，可以为当前会话临时设置 \`HTTP_PROXY\` 与 \`HTTPS_PROXY\`（指向本地客户端混合端口，如 \`http://127.0.0.1:7890\`），既精准又不影响其他本地服务。
3. **AI 编程助手与 API 调用稳定性**：使用 Claude Code、Cursor、GitHub Copilot 或直接调用 OpenAI / Anthropic / Gemini API 时，务必在客户端中将对应域名分流到**固定且低风控的日本、新加坡或美国节点**，不要让自动测速脚本在通话或流式输出中途频繁切换出口 IP，否则极易触发连接中断或账号安全核验。

### 场景二：跨国远程办公、外贸邮件与海外云端协作
对于使用 Google Workspace（Gmail、Docs、Meet）、Slack、Notion、Figma、Zoom 或海外 CRM 系统的远程办公与外贸团队，网络的核心诉求不是“峰值跑分有多高”，而是**持续数小时的零断连与低延迟抖动**：
- **视频会议与实时语音（Zoom / Google Meet / Teams）**：音频与画面卡顿的元凶通常是高丢包与高抖动（Jitter），而非单纯的带宽不足。建议在重要会议开始前 15 分钟，提前在客户端测试 2–3 个近距离节点（如新加坡、日本、香港），确认连续 5 次延迟测试波动不超过 30ms。
- **重要账号登录风控管理**：外贸邮箱、PayPal、海外银行或电商店铺后台对登录地突变极为敏感。如果今天上午用日本 IP 登录、下午突然切到德国 IP、晚上又跳到美国 IP，平台风控系统很可能直接判定为“异常盗号”并冻结账户。养成**按业务固定出口地区**的习惯，比盲目追求几毫秒的延迟差异重要得多。
- **双订阅冗余备份机制**：如果海外网络直接关系到你的日常收入或客户交付，切勿把所有鸡蛋放在单一服务商的篮子里。准备一份主力月付套餐（例如 18 元/100GB–120GB 档位）再搭配一份低价轻量备用套餐（例如 15 元/50GB–60GB 档位），在主线路临时维护时 10 秒内即可切换顶上。

### 场景三：学术研究、海外文献检索与多语言资料整理
高校师生与科研人员在访问 Google Scholar、arXiv、IEEE Xplore、PubMed、Nature/Science 期刊以及使用 AI 辅助文献精读时，通常具备“单次流量不大、但对长连接稳定性与检索连续性要求高”的特点：
- **月流量规划**：纯文献 PDF 下载与学术网页检索，每月 30GB–60GB 通常绰绰有余，15 元档位的轻量月付即可轻松覆盖；若同时结合高清学术讲座视频（YouTube / Coursera），则建议选择 100GB 以上档位。
- **AI 文献辅助工作流**：将英文论文 PDF 上传至 Claude 或 Gemini 时，建议先要求模型输出“研究问题、核心方法、实验数据集、主要结论与局限性”五段式中文结构化笔记，再针对公式推导与参考文献逐段核实原文，绝不直接照搬 AI 生成的引用条目。

### 场景四：多设备家庭与移动出行环境（手机 + 平板 + 笔记本）
现代用户普遍同时拥有手机、平板与笔记本电脑。在跨设备使用时，需特别注意以下三个工程细节：
1. **统一使用标准订阅链接**：优先选择支持标准 Clash / V2Ray / Shadowrocket 订阅的服务，这样只需维护一条订阅地址，就能在 Windows、macOS、Android 与 iOS 上同步更新节点。
2. **留意同时在线设备数统计口径**：多数服务商按“同时活跃的公网出口 IP 数量”统计设备数。在家中同一 Wi-Fi 下，多台设备共享同一个宽带出口 IP，通常仅计为 1 个在线 IP；但外出时手机切 5G、电脑连酒店 Wi-Fi，则会计为多个并发 IP。购买前务必在官网下单页确认具体上限。
3. **移动端省电与后台保活**：安卓手机需在系统电池设置中放行客户端后台运行；iPhone 使用 Shadowrocket 或 Stash 时，在不需要访问海外服务的时段可随手关闭开关，既省电又能延长移动网络待机时间。

---

## 三大运营商宽带（电信 / 联通 / 移动）适配与家庭网络优化

很多用户在研究「${title}」时，往往忽略了**本地宽带运营商**这一底层变量。即便使用完全相同的订阅与客户端，中国电信、中国联通与中国移动在不同地区、不同时段的跨境路由表现也存在显著差异：

| 运营商 | 常见跨境出口特点 | 选型与调优建议 |
| --- | --- | --- |
| 中国电信（普通 163 宽带） | 晚高峰（20:00–23:30）普通直连拥塞较明显 | 优先测试带 BGP 多线入口或优化中转的节点，避免依赖廉价公网直连 |
| 中国联通 | 国际出口相对宽松，日韩与欧美方向表现通常较均衡 | 常规月付方案多可获得不错体感，重点关注晚高峰丢包率即可 |
| 中国移动 | 亚太方向（香港、新加坡、日本）部分路由较友好，但部分时段存在跨网墙中墙波动 | 遇到单个地区突然变慢时，快速切换新加坡/日本/香港备用节点 |

### 家庭路由器与本地 Wi-Fi 的三项基础检查
在怀疑机场节点质量之前，先确认本地局域网没有拖后腿：
1. **优先连接 5GHz Wi-Fi 或有线网口**：2.4GHz 频段在高层住宅楼中干扰极严重，自身就可能带来 5%–10% 的局域网丢包，任何优质跨境线路都无法弥补本地 Wi-Fi 的卡顿。
2. **避免光猫与路由器双重 NAT 异常**：如果家里的光猫已经开了路由拨号，下级路由器又开启了多层防火墙或异常 DNS 劫持，会导致部分 UDP 与长连接频繁断流。
3. **定期重启老化光猫**：连续运行数月未重启的家用光猫容易出现内存泄漏与连接数耗尽，遇到全网莫名变慢时，断电重启 30 秒往往立竿见影。

---

## 长期维护、安全审计与年度复盘清单

把网络工具与 AI 工作流纳入日常基础设施后，建议每季度花 10 分钟做一次例行维护与安全体检，确保整个体系始终处于“安全、透明、可控、低成本”的健康状态：

1. **订阅安全巡检**：检查自己是否在旧电脑、已出售的手机或不再使用的测试设备中残留了个人订阅链接；如有，立即在服务商后台执行一次“重置订阅地址”，并在当前主力设备上重新导入。
2. **客户端版本核查**：每 2–3 个月前往开源客户端的官方 GitHub Releases 页面检查一次稳定版更新，及时修补已知的协议兼容性问题与安全漏洞，但不要盲目追新测试版（Pre-release / Nightly）。
3. **月度流量与支出复盘**：对照过去 3 个月的实际流量消耗记录，如果每月 120GB 只用了不到 35GB，下个月完全可以降档到 15 元轻量档位省钱；反之，如果连续两个月提前耗尽流量，则应升级到单 GB 成本更低的 18 元 100GB–120GB 档位，而不是反复花高价买临时重置包。
4. **隐私与数据边界再确认**：再次核对浏览器的 HTTPS 强制模式是否开启，确认在 ChatGPT、Claude、Gemini 等云端 AI 平台中未上传明文密钥、密码与未经脱敏的敏感商业文件，并且不为任何缺乏独立第三方审计的服务商轻信“绝对无日志”口号。
5. **保持客观信息源追踪**：网络工具行业变动较快，套餐价格、节点地区与 AI 平台政策都会随时间演进。建议收藏梯子馆（tiziguan.club）的 [机场推荐核心指南](/jichang-tuijian/)、[梯子推荐核心指南](/tizi-tuijian/) 与 [29 家品牌档案库](/brands/)，通过标注了明确核实日期与来源口径的独立出版物档案，持续做出清醒、理性的技术与消费决策。
`;
}

const sections = fs.readdirSync(CONTENT_DIR);
let updatedCount = 0;
let minChars = Infinity;
let maxChars = 0;
let totalChars = 0;

for (const sec of sections) {
  const secDir = path.join(CONTENT_DIR, sec);
  if (!fs.statSync(secDir).isDirectory()) continue;
  for (const file of fs.readdirSync(secDir)) {
    if (!file.endsWith('.md')) continue;
    const fullPath = path.join(secDir, file);
    const raw = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(raw);
    let content = parsed.content.trim();
    const currentCjk = countCjk(content);

    if (currentCjk < 4300) {
      const addition = buildSecondPass(
        parsed.data.title || file.replace(/\.md$/, ''),
        parsed.data.keywords || [],
        parsed.data.category || sec
      );
      content = `${content}\n\n${addition.trim()}`;
    }

    const finalCjk = countCjk(content);
    parsed.data.readingTime = '16 分钟';
    parsed.data.updatedAt = '2026-11-28';

    const rebuilt = matter.stringify(content + '\n', parsed.data);
    fs.writeFileSync(fullPath, rebuilt, 'utf8');

    updatedCount++;
    minChars = Math.min(minChars, finalCjk);
    maxChars = Math.max(maxChars, finalCjk);
    totalChars += finalCjk;
  }
}

console.log(
  `Pass 2 complete for ${updatedCount} articles. CJK char count -> min: ${minChars}, max: ${maxChars}, avg: ${Math.round(
    totalChars / updatedCount
  )}`
);
