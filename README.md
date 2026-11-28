# 梯子馆 TIZIGUAN CLUB（tiziguan.club）

> **THE XEROX INTERNET FIELD GUIDE / 网络工具独立出版物**

面向中文用户的网络工具选择、知识科普、AI 使用教程、客户端知识库、网络故障排查与机场品牌档案平台。

## 核心架构
- **技术栈**：Next.js App Router + TypeScript + CSS Modules + GSAP + Motion + Markdown + Pagefind
- **静态导出**：`output: 'export'`、`trailingSlash: true`、`images.unoptimized: true`，输出目录 `out/`
- **双核心 SEO 矩阵**：`/jichang-tuijian/`（机场推荐）与 `/tizi-tuijian/`（梯子推荐）同等权重

## 常用命令
```bash
npm run dev          # 本地开发
npm run check        # TypeScript 类型检查
npm run validate     # 29家品牌数据与关键词注册表校验
npm run build        # Next.js 静态导出 + Pagefind 中文索引 + Sitemap/RSS 生成
npm run seo:audit    # 全站 HTML SEO/GEO/合规自动化审计
npm run indexnow     # IndexNow 提交（默认 dry-run）
```

Windows 用户可直接双击 `一键预览.bat` 启动本地预览。
