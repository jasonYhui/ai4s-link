---
title: Intern-S2-397B
description: 上海 AI 实验室 397B 科学多模态模型，视觉理解与科学推理一体，Apache-2.0 开源。
category: 通用
thumbChar: 内
logo: ''
thumbTone: data
access: free
quota: 403B 参数 · Apache-2.0
quotaNote: 开源权重，可商用
source: 上海人工智能实验室
verified: "2026-11-29"
officialUrl: https://modelscope.cn/models/Shanghai_AI_Laboratory/Intern-S2-397B
officialLabel: 打开模型卡片
steps:
  - label: 下载
    text: 从 <a href="https://modelscope.cn/models/Shanghai_AI_Laboratory/Intern-S2-397B" target="_blank" rel="noopener">ModelScope 卡片</a>下载权重，或用 modelscope CLI 拉取
  - label: 看部署
    text: 卡片里有 vLLM / SGLang 等推理框架的启动方式，按显存选量化版本
  - label: 调用
    text: 按 README 里的 chat template 组织多模态输入（图 + 文）
  - label: 注意
    text: 403B 需要多卡，先算显存再下载，别拉下来才发现跑不动
---

<ResourceHeader />

## 是什么

上海人工智能实验室的 Intern-S2 系列旗舰，403B 参数的原生多模态模型，卡片标注任务为「视觉多模态理解」，权重以 Apache-2.0 协议在 ModelScope 开源（2026-09 更新）。

## 适合场景

- 需要同时读图（图表、谱图、显微图）和文字的科学问答
- 给文献里的图表做结构化抽取
- 多模态推理的基线对比

## 限制与注意事项

- 403B 规模对显存要求极高，单卡基本跑不动
- 权重体积大，下载与存储成本高
- 开源协议是 Apache-2.0，可商用，但要注意数据来源与合规
