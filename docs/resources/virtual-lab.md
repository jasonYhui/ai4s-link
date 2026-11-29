---
title: Virtual Lab
description: 用一群 LLM agent 开「虚拟组会」，围绕研究问题自我讨论并给出方案。
category: 工具
thumbChar: 虚
logo: '/logos/virtual-lab.png'
thumbTone: work
access: free
quota: 开源 · MIT · Jupyter
quotaNote: 778 star
source: Stanford Zou group
verified: "2026-11-29"
officialUrl: https://github.com/zou-group/virtual-lab
officialLabel: 打开官网
steps:
  - label: 克隆
    text: <code>git clone https://github.com/zou-group/virtual-lab</code>
  - label: 配 Key
    text: 按 README 配置模型 API，支持多家模型混用
  - label: 定议题
    text: 给一个具体研究问题，让它自己开会、分工、汇总
---

<ResourceHeader />

## 是什么

Zou 组（Stanford）开源的 Virtual Lab：由多个角色化 LLM agent 组成虚拟实验室，围绕同一个研究问题开多轮讨论，最后由 PI agent 汇总出研究方案，论文见 Nature（2025）。

## 适合场景

- 开题前的头脑风暴：一次跑出多个研究角度
- 模拟同行评审，挑方案漏洞
- 教学：演示多 agent 协作

## 限制与注意事项

- 讨论质量高度依赖模型能力与提示词
- 产出的是「想法」不是「结论」，必须人工筛选
- 多 agent 多轮对话很烧 token，先小额试
