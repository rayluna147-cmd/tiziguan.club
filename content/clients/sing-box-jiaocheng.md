---
title: "sing-box全平台客户端使用入门：新一代通用代理平台"
seoTitle: "sing-box全平台客户端使用入门：新一代通用代理平台｜梯子馆"
description: "介绍开源通用代理内核 sing-box 在 Android、iOS、Windows 与 macOS 上的优势与配置注意事项。"
category: "全平台客户端"
parentTopic: "客户端知识库"
parentUrl: "/clients/"
publishedAt: "2026-11-28"
updatedAt: "2026-11-28"
author: "梯子馆编辑部"
sourceNote: "梯子馆编辑部原创整理与公开文档核实"
keywords:
  - "sing-box使用教程"
  - "sing-box机场"
readingTime: "5 分钟"
archiveNo: "TZ-CL-006"
relatedLinks:
  - title: "机场推荐核心指南"
    href: "/jichang-tuijian/"
  - title: "梯子推荐核心指南"
    href: "/tizi-tuijian/"
  - title: "AI使用教程专栏"
    href: "/ai-jiaocheng/"
---

## 什么是 sing-box？

sing-box 是近年来发展迅速的新一代通用代理内核，性能开销低、内存占用小，原生支持 VLESS、Hysteria2、TUIC、ShadowTLS 等前沿协议，且官方提供 Android、iOS（SFI）、macOS（SFM）等图形化客户端。

## 新手使用注意事项

sing-box 原生配置文件采用 JSON 格式，与传统 Clash YAML 不直接通用。使用前请确认你的机场面板是否提供 **sing-box 专用订阅格式**，或通过支持 sing-box 内核的客户端（如 v2rayN）间接导入。
