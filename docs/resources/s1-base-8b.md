---
title: S1-Base-1.5-8B-128K
description: 磐石 S1-Base 的 8B 版本，128K 上下文，单卡就能跑，适合批量处理长文献。
category: 通用
thumbChar: 磐
logo: ''
thumbTone: data
access: free
quota: 8B 参数 · 128K 上下文
quotaNote: 通用科学语言模型
source: 中国科学院 ScienceOne 团队
verified: "2026-11-29"
officialUrl: https://modelscope.cn/models/ScienceOne-AI/S1-Base-1.5-8B-128K
officialLabel: 打开模型卡片
steps:
  - label: 下载
    text: <a href="https://modelscope.cn/models/ScienceOne-AI/S1-Base-1.5-8B-128K" target="_blank" rel="noopener">ModelScope 卡片</a>取权重
  - label: 起服务
    text: 用 vLLM 加载，设置 max-model-len 到 128K
  - label: 批量跑
    text: 把长文献按章节切好，一次喂进去做抽取或问答
---

<ResourceHeader />

## 是什么

磐石 S1-Base-1.5 系列的小尺寸版本，8.19B 参数、128K 上下文，基于磐石科学基础大模型 S1-Base 经过 SFT + GRPO 后训练，重点提升超长上下文能力，同时保持科学推理表现。

## 适合场景

- 单卡（24G 级）能跑的科研助手，性价比高
- 整篇论文 / 长报告塞进去做结构化抽取
- 对成本敏感的批量任务

## 限制与注意事项

- 8B 规模的推理深度有限，复杂推理换 32B
- 128K 上下文全开时显存占用高，需要量化或分块
- 生成结果仍要人工核对，尤其是数值与引用
