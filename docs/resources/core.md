---
title: CORE
description: 聚合全球机构仓储的开放获取全文，能直接下 PDF，不只是题录。
category: 检索入口
thumbChar: C
logo: '/logos/core.png'
thumbTone: doc
access: free
quota: 免费使用，含 API
quotaNote: 全文下载有限流
source: CORE / 英国开放大学
verified: "2026-11-28"
officialUrl: https://core.ac.uk/
officialLabel: 打开官网
steps:
  - label: 打开
    text: 访问 <a href="https://core.ac.uk/" target="_blank" rel="noopener">core.ac.uk</a>，无需注册
  - label: 检索
    text: 搜关键词，勾选 Full text 只看有全文的条目
  - label: 下载
    text: 点结果里的 PDF 链接直接下载（与题录库不同，它是全文聚合）
  - label: 批量
    text: 数据量大时申请 API，或下载其开放数据集
---

<ResourceHeader />

## 是什么

把上千个机构仓储与期刊的开放获取论文聚在一起，做全文检索与下载。与只给题录的检索站不同，它更像一个「开放全文池」。

检索到题录后，拿不到全文就去 CORE 或 Unpaywall 找开放版本；需要批量元数据时改用 OpenAlex 的 API。

## 适合场景

- 想快速拿到某一批论文的 PDF
- 做文本挖掘、需要大量全文语料
- 找某篇论文的录用稿版本（不一定与出版社排版稿一致）

## 限制与注意事项

- 只覆盖允许开放获取的版本，可能是录用稿而非最终稿
- 全文下载有频率限制，不要当爬虫站用
- 元数据来自各仓储，字段质量参差
