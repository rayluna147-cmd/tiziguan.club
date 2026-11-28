---
title: "机场订阅是什么？订阅链接与订阅地址的区别及安全用法"
seoTitle: "机场订阅是什么？订阅链接与订阅地址的区别及安全用法｜梯子馆"
description: "详解机场订阅链接的工作机制、Clash订阅与通用订阅的区别，以及为什么绝对不能将个人订阅地址泄露给他人。"
category: "机场百科"
parentTopic: "机场百科"
parentUrl: "/jichang-baike/"
publishedAt: "2026-11-28"
updatedAt: "2026-11-28"
author: "梯子馆编辑部"
sourceNote: "梯子馆编辑部原创整理与公开文档核实"
keywords:
  - "机场订阅"
  - "订阅链接"
  - "订阅地址"
readingTime: "5 分钟"
archiveNo: "TZ-BK-002"
relatedLinks:
  - title: "机场推荐核心指南"
    href: "/jichang-tuijian/"
  - title: "梯子推荐核心指南"
    href: "/tizi-tuijian/"
  - title: "AI使用教程专栏"
    href: "/ai-jiaocheng/"
---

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
