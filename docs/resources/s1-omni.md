---
title: S1-Omni
description: 中科院磐石团队的科学多模态统一推理模型，把语言指令与科学对象放进统一表征。
category: 通用
thumbChar: 磐
logo: ''
thumbTone: data
access: free
quota: 54B 参数 · 科学多模态统一推理
quotaNote: 中科院磐石·科学基础大模型
source: 中国科学院 ScienceOne 团队
verified: "2026-11-29"
officialUrl: https://modelscope.cn/models/ScienceOne-AI/S1-Omni
officialLabel: 打开模型卡片
steps:
  - label: 下载
    text: <a href="https://modelscope.cn/models/ScienceOne-AI/S1-Omni" target="_blank" rel="noopener">ModelScope 卡片</a>取权重（54.83B）
  - label: 按模态准备输入
    text: 先把要处理的对象（文本 / 结构 / 图像）整理成 README 要求的格式
  - label: 推理
    text: 按卡片给的方式加载，注意不同模态的预处理差异
---

<ResourceHeader />

## 是什么

中国科学院「磐石·科学基础大模型」（ScienceOne）团队研发的科学多模态统一推理模型，面向科学理解、预测与生成；把自然语言指令与不同模态的科学对象组织成统一表征，官方称覆盖材料等科学场景。

## 适合场景

- 跨模态的科学任务：文字描述 + 结构/图像一起给模型
- 需要统一表征做科学预测与生成的场景
- 对比国产科学基础模型与国际模型

## 限制与注意事项

- 多模态输入格式要求较严，格式不对会直接报错
- 权重体积大，需要多卡与足够存储
- 能力边界以官方 README 为准，别外推到未覆盖的学科
