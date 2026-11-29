---
title: AMD Developer Cloud
description: 用 MI300X 做大模型推理与微调的开发者云，按额度发放。
category: 算力
thumbChar: A
logo: '/logos/amd-cloud.png'
thumbTone: compute
access: free
quota: 试用额度
quotaNote: 需绑卡激活
source: AMD
verified: "2026-11-29"
officialUrl: https://www.amd.com/en/developer/resources/cloud-access.html
officialLabel: 打开官网
steps:
  - label: 打开
    text: 访问 <a href="https://www.amd.com/en/developer/resources/cloud-access.html" target="_blank" rel="noopener">AMD 云访问页</a>
  - label: 申请
    text: 填写开发者信息，申请试用额度
  - label: 选择镜像
    text: 用预装 ROCm 的镜像启动实例
  - label: 验证
    text: 跑推理或微调，注意 ROCm 与 CUDA 的差异
---

<ResourceHeader />

## 是什么

AMD 面向开发者的云端 GPU 资源计划（Developer Cloud），提供 Instinct MI300X 等加速卡的实例，用于 ROCm 生态下的模型推理、微调与性能验证，通常以试用额度形式发放。

## 适合场景

- 需要在 MI300X 上验证模型能否跑通
- 做大显存推理（长上下文、大模型）
- 评估 ROCm 生态对自家项目的兼容性

## 限制与注意事项

- 以试用额度形式发放，用完需另行申请或付费
- 需要绑定支付方式才能激活
- ROCm 生态与 CUDA 不完全兼容，部分算子要改
