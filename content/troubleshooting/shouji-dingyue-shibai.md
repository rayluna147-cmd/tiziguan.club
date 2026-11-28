---
title: "iOS小火箭订阅失败与安卓无法导入订阅排查指南"
seoTitle: "iOS小火箭订阅失败与安卓无法导入订阅排查指南｜梯子馆"
description: "解决 iPhone Shadowrocket 与 Android v2rayNG 导入订阅时无响应、格式错误或节点为空的问题。"
category: "移动端排障"
parentTopic: "故障排查中心"
parentUrl: "/troubleshooting/"
publishedAt: "2026-11-28"
updatedAt: "2026-11-28"
author: "梯子馆编辑部"
sourceNote: "梯子馆编辑部原创整理与公开文档核实"
keywords:
  - "iOS小火箭订阅失败"
  - "安卓无法导入订阅"
readingTime: "5 分钟"
archiveNo: "TZ-TR-007"
relatedLinks:
  - title: "机场推荐核心指南"
    href: "/jichang-tuijian/"
  - title: "梯子推荐核心指南"
    href: "/tizi-tuijian/"
  - title: "AI使用教程专栏"
    href: "/ai-jiaocheng/"
---

## iPhone Shadowrocket 排查

1. 确认复制订阅链接时没有多余空格或换行符。
2. 在小火箭“设置 → 订阅”中确认已开启“打开时更新”，并尝试关闭代理后手动左滑该订阅点击“更新”。
3. 若提示证书错误，检查手机系统时间是否为自动同步。

## Android v2rayNG 排查

1. 确认导入的是**通用订阅（Base64）**而非 Clash YAML 订阅。
2. 授予 v2rayNG 后台运行与网络权限，避免系统省电策略拦截更新请求。
