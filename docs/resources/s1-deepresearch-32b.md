---
title: S1-DeepResearch-32B
description: S1-DeepResearch 的旗舰版，32B 参数，端到端做深度研究，官方强调落地能力。
category: 通用
thumbChar: 磐
logo: ''
thumbTone: data
access: free
quota: 33B 参数 · 长程研究 Agent
quotaNote: 旗舰版
source: 中国科学院 ScienceOne 团队
verified: "2026-11-29"
officialUrl: https://modelscope.cn/models/ScienceOne-AI/S1-DeepResearch-32B
officialLabel: 打开模型卡片
steps:
  - label: 下载
    text: <a href="https://modelscope.cn/models/ScienceOne-AI/S1-DeepResearch-32B" target="_blank" rel="noopener">ModelScope 卡片</a>取权重
  - label: 配环境
    text: 按 README 接检索、代码执行与文件读写工具
  - label: 设上限
    text: 给任务设置步数与预算上限，避免无限循环烧 token
---

<ResourceHeader />

## 是什么

S1-DeepResearch 系列的端到端旗舰模型，32.76B 参数（2026-04 发布）。官方说明它更侧重真实场景落地：除了长链复杂推理，还强化了工具使用与任务闭环。

## 适合场景

- 自动做一轮文献综述草稿（再人工补）
- 把「查资料 + 算数 + 写报告」串起来的重复任务
- 对比不同 Agent 基座的表现

## 限制与注意事项

- Agent 类模型会编造引用与数据，必须逐条核对
- 长任务消耗 token 多，要有预算控制
- 部署成本高于 8B 版
