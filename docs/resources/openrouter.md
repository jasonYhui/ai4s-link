---
title: OpenRouter
description: 一个 Key 调几百个模型的聚合网关，其中 13 个免费模型（含多个 100 万上下文），用 :free 后缀调用。
category: 模型
thumbChar: O
logo: '/logos/openrouter.png'
thumbTone: model
access: free
quota: 13 个 :free 模型，含 100 万上下文
quotaNote: 免费模型另有每分钟与每日请求上限
source: OpenRouter
verified: "2026-11-29"
officialUrl: https://openrouter.ai/
officialLabel: 打开官网
steps:
  - label: 注册
    text: 访问 <a href="https://openrouter.ai/" target="_blank" rel="noopener">openrouter.ai</a>，注册并创建 API Key
  - label: 挑免费模型
    text: 在模型页按价格筛 0，或直接选带 <code>:free</code> 后缀的模型
  - label: 调用
    text: OpenAI 兼容接口，模型名填完整 ID（含 :free）
  - label: 注意开关
    text: 部分免费模型要求先在设置里允许数据用于训练，否则调用失败
---

<ResourceHeader />

## 是什么

OpenRouter 是模型聚合网关，用统一接口转发到各家提供商。它有一批标价为零的免费模型，模型 ID 带 <code>:free</code> 后缀。按官方模型列表接口核对（2026-11-29）：共 475 个模型，其中 13 个输入输出价格均为 0，包括 ERNIE-5.5-Flash、Particle、NVIDIA Nemotron 系列等，多个支持 100 万上下文。

## 适合场景

- 想一个 Key 横向对比多个厂商的模型
- 需要超长上下文（100 万 token）但不想付费
- 做模型路由：贵的任务给付费模型，常规任务走免费模型

## 限制与注意事项

- 免费模型有每分钟与每日请求上限，购买 credits 可提高每日上限
- 免费模型可能要求开放数据用于训练，敏感内容别走免费通道
- 免费通道高峰期排队，延迟不稳定
- 模型 ID 与免费名单变动频繁，用前重新核对
