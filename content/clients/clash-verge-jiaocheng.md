---
title: "Clash Verge使用教程与Clash Meta（Mihomo）内核配置指南"
seoTitle: "Clash Verge使用教程与Clash Meta（Mihomo）内核配置指南｜梯子馆"
description: "完整讲解 Clash Verge 在 Windows 与 macOS 上的安装、订阅导入、系统代理与 TUN 模式开启方法。"
category: "桌面端客户端"
parentTopic: "客户端知识库"
parentUrl: "/clients/"
publishedAt: "2026-11-28"
updatedAt: "2026-11-28"
author: "梯子馆编辑部"
sourceNote: "梯子馆编辑部原创整理与公开文档核实"
keywords:
  - "Clash Verge使用教程"
  - "Clash Meta使用教程"
  - "Clash for Windows机场"
readingTime: "5 分钟"
archiveNo: "TZ-CL-001"
relatedLinks:
  - title: "机场推荐核心指南"
    href: "/jichang-tuijian/"
  - title: "梯子推荐核心指南"
    href: "/tizi-tuijian/"
  - title: "AI使用教程专栏"
    href: "/ai-jiaocheng/"
---

## 为什么现在推荐使用 Clash Verge（Mihomo 内核）？

早期的 Clash for Windows 已停止维护，目前社区主流替代方案是开源的 **Clash Verge Rev**，默认内置 Mihomo（原 Clash Meta）内核，原生支持 VLESS、Hysteria2、TUIC、Trojan、Shadowsocks 等现代协议。

## 四步完成配置

1. **导入订阅**：打开左侧“订阅（Profiles）”，粘贴机场提供的 Clash 订阅链接，点击“导入”。
2. **选中配置**：点击刚刚导入的卡片使其高亮生效。
3. **选择节点**：进入“代理（Proxies）”，在“规则（Rule）”模式下点击延迟测试图标，选择可用节点。
4. **开启代理**：进入“设置（Settings）”，打开“系统代理（System Proxy）”。若需代理命令行或游戏，再按需开启 TUN 模式。

遇到配置报错请查阅 [Clash导入订阅失败排查](/troubleshooting/clash-peizhi-cuowu/)。
