---
title: 讯飞星辰 MaaS
description: 讯飞的大模型服务平台，聚合星火与阿里、深度求索、智谱、MiniMax 等 52 个模型，其中 Spark-X2.6-4B 等 5 个模型限时免费（0 元/百万 tokens）
category: 模型
thumbChar: 星
logo: '/logos/xfyun-maas.png'
thumbTone: model
access: free
quota: 5 个模型限时免费
quotaNote: Spark-X2.6-4B / X2.6-1.7B / X2.5-4B / X2.5-1.7B / PaddleOCR-VL-1.6
source: 科大讯飞
verified: "2026-11-29"
officialUrl: https://maas.xfyun.cn/modelSquare
officialLabel: 打开模型广场
steps:
  - label: 注册
    text: 注册讯飞开放平台账号并完成实名认证
  - label: 选模型
    text: 进 <a href="https://maas.xfyun.cn/modelSquare" target="_blank" rel="noopener">模型广场</a>，按「限时免费」标签筛，或直接搜 Spark-X2.6-4B
  - label: 拿凭证
    text: 在控制台创建应用，拿到 AppID / APIKey / APISecret
  - label: 调用
    text: 按文档走 HTTP 或 WebSocket 接口；官方提供 <strong>OpenAI SDK 调用示例</strong>，改 base_url 与模型名即可
---

<ResourceHeader />

## 是什么

讯飞星辰 MaaS 是大模型服务平台，模型广场当前列出 52 个模型，提供方既有讯飞自研星火（Spark-X2.6 系列），也有阿里、深度求索、智谱 AI、月之暗面、腾讯、MiniMax、上海人工智能实验室、百度飞桨、哈工大讯飞联合实验室。

价格页上标 **0 元/百万 tokens** 且带「限时免费」标签的有 5 个：Spark-X2.6-4B、Spark-X2.6-1.7B、Spark-X2.5-4B、Spark-X2.5-1.7B，以及图像理解模型 PaddleOCR-VL-1.6。

## 适合场景

- 长期跑**大批量、低难度**任务：小参数模型免费，分类、抽取、翻译、改写都不心疼
- OCR / 文档解析（PaddleOCR-VL-1.6 免费，处理 PDF 扫描件很实用）
- 中文场景，讯飞自家模型对中文与方言支持较好
- 已有 OpenAI SDK 代码，官方文档给了直接替换的示例

## 限制与注意事项

- 免费是**「限时免费」**，不是永久免费，随时可能恢复原价，用前看模型页标价
- 免费的都是**小参数模型**（1.7B / 4B）与 OCR，旗舰 Spark-X2.6（293B-A30B）是限时 6 折、按 token 付费
- 需实名认证；部分模型要单独开通
- 接口除 HTTP 外还有 WebSocket 形态，长连接用法与纯 REST 不同
