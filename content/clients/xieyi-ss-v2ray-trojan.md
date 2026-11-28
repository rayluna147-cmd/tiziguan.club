---
title: "代理协议科普：SS、SSR、V2Ray、Trojan与客户端兼容关系"
seoTitle: "代理协议科普：SS、SSR、V2Ray、Trojan与客户端兼容关系｜梯子馆"
description: "区分代理服务商、传输协议与客户端软件三层概念，避免新手混淆 Clash 与 V2Ray。"
category: "协议科普"
parentTopic: "客户端知识库"
parentUrl: "/clients/"
publishedAt: "2026-11-28"
updatedAt: "2026-11-28"
author: "梯子馆编辑部"
sourceNote: "梯子馆编辑部原创整理与公开文档核实"
keywords:
  - "SS机场"
  - "SSR机场"
  - "V2Ray机场"
  - "Trojan机场"
  - "Clash机场"
readingTime: "5 分钟"
archiveNo: "TZ-CL-007"
relatedLinks:
  - title: "机场推荐核心指南"
    href: "/jichang-tuijian/"
  - title: "梯子推荐核心指南"
    href: "/tizi-tuijian/"
  - title: "AI使用教程专栏"
    href: "/ai-jiaocheng/"
---

## 千万不要混淆这三个概念

- **机场（服务商）**：提供服务器与订阅链接的商家。
- **协议（Protocol）**：数据加密与伪装传输的规则，如 Shadowsocks（SS）、VMess/VLESS（V2Ray/Xray）、Trojan、Hysteria2。
- **客户端（Client）**：装在你电脑或手机上的软件，如 Clash Verge、v2rayN、Shadowrocket。

## 常见协议现状速览

- **SS / Shadowsocks**：轻量高效，配合专线中转至今仍被广泛使用。
- **SSR**：早期分支，目前已逐步淘汰，不建议新项目依赖。
- **V2Ray（VMess / VLESS）**：生态最完善，VLESS + Reality 在抗干扰方面表现突出。
- **Trojan**：将代理流量伪装为标准 HTTPS 流量，兼容性好。
