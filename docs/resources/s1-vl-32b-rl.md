---
title: S1-VL-32B-RL
description: 科学多模态推理模型，原生支持「科学推理」与「结合图像思考」两种范式。
category: 通用
thumbChar: 磐
logo: ''
thumbTone: data
access: free
quota: 33B 参数 · 科学多模态推理
quotaNote: 强化学习后训练
source: 中国科学院 ScienceOne 团队
verified: "2026-11-29"
officialUrl: https://modelscope.cn/models/ScienceOne-AI/S1-VL-32B-RL
officialLabel: 打开模型卡片
steps:
  - label: 下载
    text: <a href="https://modelscope.cn/models/ScienceOne-AI/S1-VL-32B-RL" target="_blank" rel="noopener">ModelScope 卡片</a>取权重
  - label: 选范式
    text: 按任务选「纯文本推理」还是「结合图像思考」，后者更慢但更准
  - label: 输入
    text: 把图与问题一起给，注意图片分辨率会影响判断
---

<ResourceHeader />

## 是什么

中国科学院 ScienceOne 团队的科学多模态大语言模型，33.36B 参数。官方 README 写明它原生支持两种推理范式：科学推理与「结合图像思考」（Thinking with Images），即推理过程中反复看图。

## 适合场景

- 需要「边看图边推理」的科学任务（读图表、比对显微图）
- 多模态问答与图文报告生成
- 做科学 VLM 的对照基线

## 限制与注意事项

- 结合图像思考的推理步数多，token 消耗与延迟都高
- 图分辨率太高会撑爆上下文
- 对结构化输出（表格）仍需后处理
