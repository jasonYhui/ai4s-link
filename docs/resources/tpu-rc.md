---
title: Google TPU Research Cloud
description: 面向研究者的免费 TPU 额度，做大规模训练或 JAX 研究用得上。
category: 算力
thumbChar: T
logo: '/logos/tpu-rc.png'
thumbTone: compute
access: free
quota: 免费 TPU（需申请审核）
quotaNote: 面向研究者
source: Google
verified: "2026-11-29"
officialUrl: https://sites.research.google/trc/about/
officialLabel: 打开官网
steps:
  - label: 打开
    text: 访问 <a href="https://sites.research.google/trc/about/" target="_blank" rel="noopener">TRC 介绍页</a>
  - label: 提交申请
    text: 填写研究计划、用途与预计资源量
  - label: 等待审核
    text: 通过后收到配额与使用说明
  - label: 接入
    text: 用 GCP 项目 + Cloud TPU 或 JAX 调用
---

<ResourceHeader />

## 是什么

Google 的 TPU Research Cloud（TRC）计划，向通过审核的研究者提供免费 TPU 资源，通常以项目申请方式发放，适合 JAX / TensorFlow 生态下的大规模训练与研究。

## 适合场景

- 论文相关的大规模训练实验
- JAX / TensorFlow 生态的模型研究
- 需要多卡 TPU 的并行训练验证

## 限制与注意事项

- 需要研究计划并通过审核，不是注册即用
- 额度有期限，到期需重新申请
- 生态绑定 JAX/TensorFlow，PyTorch 项目适配成本高
