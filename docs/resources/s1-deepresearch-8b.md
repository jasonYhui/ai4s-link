---
title: S1-DeepResearch-8B-Preview
description: 面向长程深度研究任务的轻量智能体，8B 参数，会自己调用工具查资料。
category: 通用
thumbChar: 磐
logo: ''
thumbTone: data
access: free
quota: 8B 参数 · 长程研究 Agent
quotaNote: 轻量版
source: 中国科学院 ScienceOne 团队
verified: "2026-11-29"
officialUrl: https://modelscope.cn/models/ScienceOne-AI/S1-DeepResearch-8B-Preview
officialLabel: 打开模型卡片
steps:
  - label: 下载
    text: <a href="https://modelscope.cn/models/ScienceOne-AI/S1-DeepResearch-8B-Preview" target="_blank" rel="noopener">ModelScope 卡片</a>取权重
  - label: 接工具
    text: 按 README 配置检索 / 代码执行等工具，模型会自己决定调用顺序
  - label: 跑任务
    text: 给它一个研究问题，看它自己拆解；过程中要有人盯着纠偏
---

<ResourceHeader />

## 是什么

S1-DeepResearch 系列的轻量版，8.19B 参数，Apache-2.0。卡片标签包含 agent、deep-research、tool-calling，定位是做端到端的深度研究任务：拆问题、调工具、汇总成报告。

## 适合场景

- 预算有限时的研究 Agent 基座
- 文献调研初筛：让它先跑一遍再人工核实
- 教学演示 Agent 的工作过程

## 限制与注意事项

- 8B 的规划能力有限，长任务容易跑偏
- 工具调用依赖你搭的环境，缺工具会退化成聊天
- 产出必须逐条核实来源，Agent 容易编造引用
