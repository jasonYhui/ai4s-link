---
title: Cloudflare Workers AI
description: 在边缘节点上跑模型推理，免费额度是每日 10,000 Neurons，按模型折算成实际用量。
category: 模型
thumbChar: C
logo: '/logos/cloudflare-workers-ai.png'
thumbTone: model
access: free
quota: 每日 10,000 Neurons 免费
quotaNote: 免费版与付费版都有，超出按 $0.011/1000 Neurons 计费
source: Cloudflare
verified: "2026-11-29"
officialUrl: https://developers.cloudflare.com/workers-ai/
officialLabel: 打开官网
steps:
  - label: 注册
    text: 注册 Cloudflare 账号，进入 Workers & Pages
  - label: 开通
    text: 启用 Workers AI，创建 API Token
  - label: 调用
    text: REST 接口按 <code>/ai/run/@cf/模型名</code> 调用，或在 Worker 里绑定
  - label: 看用量
    text: 在控制台监控 Neuron 消耗，避免超出免费额度
---

<ResourceHeader />

## 是什么

Cloudflare Workers AI 把推理跑在全球边缘节点上，用「Neurons」计量——官方定义是执行一次请求所需的 GPU 计算量，不同模型折算率不同。官方定价页写明：免费分配允许任何人每天使用 10,000 Neurons 不收费，Workers Free 与 Workers Paid 两个计划都有这 10,000 的免费量，超出部分按 $0.011 / 1,000 Neurons 计费。

## 适合场景

- 需要全球低延迟的推理（边缘节点就近执行）
- 跑轻量模型：文本分类、embedding、语音识别、图像生成
- 已有 Cloudflare 项目，想直接挂一个推理能力

## 限制与注意事项

- 10,000 Neurons 是每日额度，旗舰模型（如部分大参数模型）可能要求付费计划
- Neurons 与 token 不是一比一，换模型前先看它的折算率
- 免费额度按日重置，用超了当天直接不可用
- 边缘节点对模型尺寸有限制，跑不了超大模型
