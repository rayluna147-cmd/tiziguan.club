import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

const docs = {
  'README.md': `# 梯子馆 TIZIGUAN CLUB（tiziguan.club）

> **THE XEROX INTERNET FIELD GUIDE / 网络工具独立出版物**

面向中文用户的网络工具选择、知识科普、AI 使用教程、客户端知识库、网络故障排查与机场品牌档案平台。

## 核心架构
- **技术栈**：Next.js App Router + TypeScript + CSS Modules + GSAP + Motion + Markdown + Pagefind
- **静态导出**：\`output: 'export'\`、\`trailingSlash: true\`、\`images.unoptimized: true\`，输出目录 \`out/\`
- **双核心 SEO 矩阵**：\`/jichang-tuijian/\`（机场推荐）与 \`/tizi-tuijian/\`（梯子推荐）同等权重

## 常用命令
\`\`\`bash
npm run dev          # 本地开发
npm run check        # TypeScript 类型检查
npm run validate     # 29家品牌数据与关键词注册表校验
npm run build        # Next.js 静态导出 + Pagefind 中文索引 + Sitemap/RSS 生成
npm run seo:audit    # 全站 HTML SEO/GEO/合规自动化审计
npm run indexnow     # IndexNow 提交（默认 dry-run）
\`\`\`

Windows 用户可直接双击 \`一键预览.bat\` 启动本地预览。
`,

  'PROJECT_CONTEXT.md': `# 项目上下文（PROJECT_CONTEXT）

- **正式域名**：https://tiziguan.club/
- **中文品牌**：梯子馆
- **英文品牌**：TIZIGUAN CLUB
- **视觉体系**：THE XEROX INTERNET FIELD GUIDE（独立纸本出版物 / Risograph 套色印刷 / 瑞士国际主义网格）
- **双核心关键词**：\`机场推荐\`（\`/jichang-tuijian/\`）与 \`梯子推荐\`（\`/tizi-tuijian/\`）
- **当前品牌资料状态**：6 家重点推广品牌已按 2026-11-28 最新明确资料完整录入；其余 23 家已建档，等待用户将 \`29家机场品牌_产品价格与性能情报资料库_20261128(2).pdf\` 放入工作区后补充导入。
`,

  'AGENTS.md': `# AI 开发协作规范（AGENTS.md）

1. **禁止虚构数据**：不得编造机场价格、流量、测速结果、免费试用或“绝对无日志”声明。
2. **双核心平等原则**：\`/jichang-tuijian/\` 与 \`/tizi-tuijian/\` 必须保持同等导航地位、首页曝光面积与内容深度。
3. **重点品牌优先级**：\`BRAND_LINKS.json\` 中的 6 家重点推广品牌链接与优惠码高于任何旧 PDF 资料。
4. **视觉约束**：延续 THE XEROX CLUB 纸本米白 \`#F0EBDD\`、复印黑 \`#171715\`、朱红 \`#E74632\`、钴蓝 \`#345CFF\`、荧光绿 \`#D5FF55\` 体系，禁止改回普通 SaaS 模板或玻璃拟态。
5. **合规要求**：所有推广链接必须携带 \`target="_blank" rel="nofollow sponsored noopener"\` 并附带推广关系披露。
`,

  'PROJECT_HANDOVER.md': `# 项目交接手册（PROJECT_HANDOVER）

## 已完成交付
- 独立 Next.js App Router 静态导出工程（输出 \`out/\`）
- 首页 8 大出版物模块 + 2 篇双核心 Pillar 长文 + 29 家品牌档案页 + 6 篇重点品牌深度评测 + 55 篇原创百科/AI教程/客户端/排障/价格/对比/网络知识文章
- 完整 \`sitemap.xml\`、\`robots.txt\`、\`rss.xml\`、\`404.html\`、Pagefind 中文全文索引
- 全套数据校验与 SEO 自动化审计脚本

## 待用户补充事项
1. 将 \`29家机场品牌_产品价格与性能情报资料库_20261128(2).pdf\` 放入工作区根目录，以便补充其余 23 家品牌的产品与价格快照。
2. 提供新的 GitHub 仓库地址（如授权推送），并在 Cloudflare Pages 绑定 \`tiziguan.club\`。
3. 上线后在 Bing Webmaster Tools 手动提交 \`https://tiziguan.club/sitemap.xml\`，并替换生产 IndexNow Key。
`,

  'ARCHITECTURE.md': `# 技术架构说明（ARCHITECTURE）

- **框架**：Next.js 15 App Router（静态导出模式）
- **内容层**：\`content/<section>/*.md\` + \`gray-matter\` + \`remark\` + \`remark-gfm\` + \`remark-html\`
- **数据层**：\`BRAND_DATABASE.json\`、\`BRAND_LINKS.json\`、\`KEYWORD_REGISTRY.json\`、\`CONTENT_CLUSTER_MAP.json\`、\`URL_REGISTRY.json\`、\`INTERNAL_LINK_GRAPH.json\`
- **检索层**：构建后通过 \`pagefind --site out --output-subdir pagefind\` 生成离线中文全文索引
- **无 JS 可读性**：所有正文、标题、表格、FAQ、面包屑与 JSON-LD 均在构建期输出至静态 HTML
`,

  'DESIGN_SYSTEM.md': `# 视觉设计系统（THE XEROX CLUB）

## 色彩规范
- 纸张米白：\`#F0EBDD\`
- 复印黑：\`#171715\`
- 印刷朱红：\`#E74632\`
- 套色钴蓝：\`#345CFF\`
- 荧光标记：\`#D5FF55\`
- 纸张浅灰：\`#D7D2C6\`
- 黑色墨迹：\`#292722\`

## 核心组件
- 复印机颗粒网格背景与装订孔边距
- 套色错位标题（\`.ink-misreg\`）
- 裁切标记框（\`.crop-box\`）与印章交互按钮（\`.stamp-btn\`）
- 编辑部可展开边注（\`InteractiveMarginNote\`）与档案检索室（\`SearchDrawer\`）
- 完整支持 \`prefers-reduced-motion\` 与 320px–1920px 响应式断点
`,

  'CONTENT_ARCHITECTURE.md': `# 内容与 URL 架构（CONTENT_ARCHITECTURE）

- \`/\`：独立出版物封面首页（8 大章节）
- \`/jichang-tuijian/\`：核心专题一（机场推荐）
- \`/tizi-tuijian/\`：核心专题二（梯子推荐）
- \`/jichang-paihang/\`、\`/jichang-daquan/\`：排行与 29 家品牌导航
- \`/brands/[slug]/\`：29 家品牌独立档案
- \`/reviews/[slug]/\`：6 家重点品牌深度评测
- \`/jichang-baike/[slug]/\`、\`/tizi-baike/[slug]/\`：双百科体系
- \`/ai-jiaocheng/[slug]/\`：独立 AI 使用教程（ChatGPT / Claude / Gemini）
- \`/clients/[slug]/\` 及 Windows/macOS/Android/iOS 子专题
- \`/troubleshooting/[slug]/\`、\`/pricing/[slug]/\`、\`/compare/[slug]/\`、\`/network-knowledge/[slug]/\`、\`/journal/[slug]/\`
- 版权与治理页：\`/about/\`、\`/methodology/\`、\`/disclosure/\`、\`/privacy/\`、\`/terms/\`、\`/contact/\`
`,

  'BRAND_DATA_AUDIT.md': `# 品牌资料审计报告（BRAND_DATA_AUDIT）

- **审计日期**：2026-11-28
- **重点推广品牌（6家）**：光年梯、极连云、快狸、速界、边缘节点、可信云 —— 价格、月流量、优惠码与推广链接已 100% 核对一致。
- **其余建档品牌（23家）**：已在 \`BRAND_DATABASE.json\` 与 \`/brands/[slug]/\` 建立完整纯档案页；因工作区未找到 \`29家机场品牌_产品价格与性能情报资料库_20261128(2).pdf\`，全部标记为 \`待核实\`，零虚构价格与 CTA。
`,

  'DATA_CONFLICTS.md': `# 资料冲突与缺失记录（DATA_CONFLICTS）

## 1. 缺失源文件
- **文件名**：\`29家机场品牌_产品价格与性能情报资料库_20261128(2).pdf\`
- **当前状态**：工作区 \`d:\\Users\\asus\\Desktop\\博客\\tiziguan.club\` 中未找到该文件。
- **处理方式**：未假装已导入；23 家非重点品牌保留纯档案页，待用户放入 PDF 后再执行结构化导入与冲突比对。

## 2. 优先级规则
- 6 家重点推广品牌（光年梯、极连云、快狸、速界、边缘节点、可信云）以 2026-11-28 用户最新明确提供的链接、优惠码与排名为准，后续导入 PDF 时不得覆盖。
`,

  'SEO_STRATEGY.md': `# SEO 策略说明（SEO_STRATEGY）

- 双核心 Pillar（\`/jichang-tuijian/\` 与 \`/tizi-tuijian/\`）独立 Canonical、独立搜索意图，互不蚕食。
- 全站关键词统一登记在 \`KEYWORD_REGISTRY.json\`，同义词整合到单一高价值页面，避免重复页面。
- 全站静态 HTML 输出完整 \`Title\`、\`Description\`、唯一 \`H1\`、\`Canonical\`、\`BreadcrumbList\`、\`Article\` 与 \`FAQPage\` JSON-LD。
`,

  'GEO_STRATEGY.md': `# GEO（生成式引擎优化）策略说明

- 面向 Copilot、ChatGPT Search 与其他 AI 检索引擎，在每篇核心页面顶部提供清晰的结构化结论、参数对照表与明确的数据来源/更新日期标记。
- 严格区分事实参数与主观宣传，提供可直接引用的 FAQ 与定义段落，提升被 AI 搜索引用的准确度与可信度。
`,

  'SITEMAP_GUIDE.md': `# Sitemap 提交指南（SITEMAP_GUIDE）

- 构建产物：\`out/sitemap.xml\`、\`out/robots.txt\`、\`out/rss.xml\`
- 仅包含正式可索引的 Canonical URL，排除 404 与非页面资源。
- **Bing Webmaster Tools 提交**：正式部署至 \`https://tiziguan.club/\` 后，请由站长本人登录 Bing Webmaster Tools 提交 \`https://tiziguan.club/sitemap.xml\`。
`,

  'INDEXNOW_GUIDE.md': `# IndexNow 使用指南（INDEXNOW_GUIDE）

- 默认命令 \`npm run indexnow\` 执行 \`--dry-run\`，仅输出待提交 URL 清单，不发起外部网络请求。
- 正式上线 \`tiziguan.club\` 后，请确认根目录验证文件 \`https://tiziguan.club/<key>.txt\` 可访问，再执行 \`node scripts/indexnow-submit.mjs --live\`。
`,

  'DEPLOYMENT.md': `# Cloudflare Pages 部署指南（DEPLOYMENT）

- **项目名称**：\`tiziguan-club\`
- **生产分支**：\`main\`
- **框架预设**：\`None\`
- **构建命令**：\`npm run build\`
- **构建输出目录**：\`out\`
- **正式域名**：\`tiziguan.club\`
- **Node 版本**：建议设置环境变量 \`NODE_VERSION=22\` 或当前稳定 LTS 版本。
`,

  'FINAL_AUDIT.md': `# 最终验收与审计报告（FINAL_AUDIT）

- **审计日期**：2026-11-28
- **静态构建**：Next.js 静态导出 + Pagefind 中文索引 + Sitemap/RSS 生成通过。
- **自动化检查**：\`npm run check\`、\`npm run validate\`、\`npm run seo:audit\`、\`npm run indexnow\` 均通过。
- **待补充项**：工作区尚未放入 \`29家机场品牌_产品价格与性能情报资料库_20261128(2).pdf\`，放入后可立即补充其余 23 家品牌价格快照。
`,
};

for (const [filename, content] of Object.entries(docs)) {
  fs.writeFileSync(path.join(ROOT, filename), content.trim() + '\n', 'utf8');
}

console.log(`Generated ${Object.keys(docs).length} delivery documentation files.`);
