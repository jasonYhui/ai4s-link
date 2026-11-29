---
title: S1-Base-1.5-32B-128K
description: 磐石 S1-Base 的 32B 版本，128K 上下文，科学推理更强，适合做主力模型。
category: 通用
thumbChar: 磐
logo: ''
thumbTone: data
access: free
quota: 32B 参数 · 128K 上下文
quotaNote: 通用科学语言模型
source: 中国科学院 ScienceOne 团队
verified: "2026-11-29"
officialUrl: https://modelscope.cn/models/ScienceOne-AI/S1-Base-1.5-32B-128K
officialLabel: 打开模型卡片
steps:
  - label: 下载
    text: <a href="https://modelscope.cn/models/ScienceOne-AI/S1-Base-1.5-32B-128K" target="_blank" rel="noopener">ModelScope 卡片</a>取权重
  - label: 部署
    text: 建议 2 卡以上，用 vLLM / SGLang 起服务
  - label: 评测
    text: 先在自有题目上跑一遍，再决定是否替换现有模型
---

<ResourceHeader />

## 是什么

磐石 S1-Base-1.5 系列的主力尺寸，32.76B 参数、128K 上下文，同样基于 S1-Base 做 SFT + GRPO 后训练。相比 8B 版本，复杂推理与长文档理解明显更强。

## 适合场景

- 作为课题组的主力科研 LLM
- 需要较强的科学推理与长上下文同时具备
- 给 Agent 做基座（工具调用场景）

## 限制与注意事项

- 32B 部署成本明显高于 8B
- 精度敏感任务要做对照实验
- 后训练模型在通用闲聊场景可能不如同尺寸通用模型
