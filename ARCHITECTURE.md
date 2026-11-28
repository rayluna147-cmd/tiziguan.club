# 技术架构说明（ARCHITECTURE）

- **框架**：Next.js 15 App Router（静态导出模式）
- **内容层**：`content/<section>/*.md` + `gray-matter` + `remark` + `remark-gfm` + `remark-html`
- **数据层**：`BRAND_DATABASE.json`、`BRAND_LINKS.json`、`KEYWORD_REGISTRY.json`、`CONTENT_CLUSTER_MAP.json`、`URL_REGISTRY.json`、`INTERNAL_LINK_GRAPH.json`
- **检索层**：构建后通过 `pagefind --site out --output-subdir pagefind` 生成离线中文全文索引
- **无 JS 可读性**：所有正文、标题、表格、FAQ、面包屑与 JSON-LD 均在构建期输出至静态 HTML
