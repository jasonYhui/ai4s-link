---
title: DrugClaw（QSong 版）
description: 面向药物情报的 Agentic RAG，覆盖 DTI、ADR、DDI、药物重定位等 15 类任务。
category: 工具
thumbChar: 药
logo: '/logos/drugclaw-qsong.png'
thumbTone: work
access: free
quota: 开源 · Agentic RAG · Python
quotaNote: 120 star
source: QSong
verified: "2026-11-29"
officialUrl: https://github.com/QSong-github/DrugClaw
officialLabel: 打开官网
steps:
  - label: 克隆
    text: <code>git clone https://github.com/QSong-github/DrugClaw</code>
  - label: 建知识库
    text: 按 README 灌入药物数据库或自有文献
  - label: 提问
    text: 用它列的技能跑 DTI / ADR 等具体任务
---

<ResourceHeader />

## 是什么

DrugClaw（QSong 版）是面向药物情报的 Agentic RAG 系统，官方列出 57 个技能、15 类任务，覆盖药物—靶点相互作用（DTI）、不良反应（ADR）、药物相互作用（DDI）、药物基因组学（PGx）与药物重定位。

## 适合场景

- 药物情报问答与证据汇总
- 新靶点、新适应证的前期调研
- 把药物相关文献做成可检索知识库

## 限制与注意事项

- 未标注许可证，商用前确认
- RAG 的答案取决于知识库质量，幻觉仍会出现
- 不同任务需要不同数据源，配齐成本不低
