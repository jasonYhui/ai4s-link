---
title: MDCrow
description: 把分子动力学模拟交给 LLM agent：准备体系、跑模拟、分析结果。
category: 工具
thumbChar: 分
logo: '/logos/mdcrow.png'
thumbTone: work
access: free
quota: 开源 · MIT · Jupyter
quotaNote: 250 star
source: ur-whitelab
verified: "2026-11-29"
officialUrl: https://github.com/ur-whitelab/MDCrow
officialLabel: 打开官网
steps:
  - label: 克隆
    text: <code>git clone https://github.com/ur-whitelab/MDCrow</code>
  - label: 装环境
    text: 按 README 装 OpenMM 等 MD 依赖（这一步最耗时）
  - label: 跑模拟
    text: 先用小体系（几百个原子）验证流程，再放大
---

<ResourceHeader />

## 是什么

MDCrow 是同一团队做的分子动力学（MD）智能体：用自然语言描述要做的模拟，agent 负责准备结构、设置参数、调用 OpenMM 等引擎并汇总轨迹分析。

## 适合场景

- 快速搭一个 MD 流程，不必手写长脚本
- 教学：把 MD 参数的含义讲清楚
- 批量跑同类体系的预处理

## 限制与注意事项

- 力场、系综、步长选错结果就没意义，agent 的建议要人工把关
- 大体系的计算时间与显存是瓶颈
- 依赖 OpenMM 环境，Windows 上配置麻烦
