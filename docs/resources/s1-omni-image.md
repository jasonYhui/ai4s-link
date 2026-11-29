---
title: S1-Omni-Image
description: 面向科学图像的统一多模态模型，能理解、生成与编辑科学图像。
category: 通用
thumbChar: 磐
logo: ''
thumbTone: data
access: free
quota: 科学图像理解 / 生成 / 编辑
quotaNote: 统一多模态模型
source: 中国科学院 ScienceOne 团队
verified: "2026-11-29"
officialUrl: https://modelscope.cn/models/ScienceOne-AI/S1-Omni-Image
officialLabel: 打开模型卡片
steps:
  - label: 下载
    text: <a href="https://modelscope.cn/models/ScienceOne-AI/S1-Omni-Image" target="_blank" rel="noopener">ModelScope 卡片</a>取权重
  - label: 按任务走
    text: 理解 / 生成 / 编辑是三条不同的调用路径，README 里有各自示例
  - label: 控制分辨率
    text: 生成质量与显存强相关，先从小图试
---

<ResourceHeader />

## 是什么

中国科学院磐石（ScienceOne）团队面向科学场景的统一多模态模型，同时支持科学图像理解、生成与编辑三条能力线，权重约 108GB。

## 适合场景

- 给论文配图做示意图（生成 / 编辑）
- 理解科学图像并输出文字描述
- 图表修复与重绘

## 限制与注意事项

- 权重约 108GB，部署门槛高
- 生成结果需要人工核对科学性，不能直接进论文
- 科学图像的专业性要求高，通用提示词效果差
