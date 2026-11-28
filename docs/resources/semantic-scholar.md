---
title: Semantic Scholar
description: 亿级文献检索，自带一句话摘要和引文网络，判断一篇值不值得读比 Scholar 快。
category: 检索入口
thumbChar: S
logo: '/logos/semantic-scholar.png'
thumbTone: doc
access: free
quota: 免费使用，含免费 API
quotaNote: 有速率限制
source: Allen Institute for AI
verified: "2026-11-28"
officialUrl: https://www.semanticscholar.org/
officialLabel: 打开官网
steps:
  - label: 打开
    text: 访问 <a href="https://www.semanticscholar.org/" target="_blank" rel="noopener">semanticscholar.org</a>，无需注册
  - label: 检索
    text: 搜关键词，或直接粘贴论文标题 / DOI 精确定位
  - label: 读摘要
    text: 看右侧 TLDR 一句话摘要，判断要不要展开读
  - label: 继续追踪
    text: 点 Citations / References 顺藤摸瓜；批量取数去免费申请 API key
---

<ResourceHeader />

## 是什么

覆盖期刊、会议与预印本的学术搜索引擎，为每篇论文生成一句话摘要（TLDR），并整理引用与被引用关系。相比 Google Scholar，它在「快速判断一篇值不值得读」这件事上更省时间。

检索到题录后，拿不到全文就去 CORE 或 Unpaywall 找开放版本；需要批量元数据时改用 OpenAlex 的 API。

## 适合场景

- 读论文前做第一轮筛选，避免点开一堆不相关的 PDF
- 从一篇种子论文扩展到一批相关工作（引文网络比关键词准）
- 做文献计量或项目调研，用免费 API 批量拉元数据

## 限制与注意事项

- 新兴期刊与区域性期刊收录不全
- TLDR 是模型生成的摘要，可能漏掉关键限制条件，重要结论仍要回原文
- 免费 API 有速率限制，大规模抓取需要申请 key
