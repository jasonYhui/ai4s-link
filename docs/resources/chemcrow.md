---
title: ChemCrow
description: 把 LLM 与 18 个化学工具接起来的化学 agent，能自己规划合成与表征步骤。
category: 工具
thumbChar: 化
logo: '/logos/chemcrow.png'
thumbTone: work
access: free
quota: 开源 · MIT · Python
quotaNote: 971 star
source: ur-whitelab（布朗大学）
verified: "2026-11-29"
officialUrl: https://github.com/ur-whitelab/chemcrow-public
officialLabel: 打开官网
steps:
  - label: 克隆
    text: <code>git clone https://github.com/ur-whitelab/chemcrow-public</code>，按 README 装依赖
  - label: 配 Key
    text: 设置 OpenAI API Key（模型可换，但需要能稳定做工具调用的模型）
  - label: 跑任务
    text: 从示例笔记本开始，试「某分子怎么合成」这类多步任务
---

<ResourceHeader />

## 是什么

ChemCrow 是布朗大学（ur-whitelab）开源的化学智能体：把大模型当作调度器，接上 RDKit、反应预测、文献检索等十多个化学工具，让模型自己决定调用顺序完成化学任务。论文发表于 Nature Machine Intelligence（2023）。

## 适合场景

- 把多步化学任务交给 agent 编排（合成路线、表征方案）
- 教学演示 LLM + 化学工具链
- 做化学 agent 的基线对比

## 限制与注意事项

- 模型的工具调用能力决定成败，弱模型会乱调工具
- 工具本身有误差，产出的路线必须人工判断
- 仓库 2024 年后更新较少，依赖版本可能要自行调整
