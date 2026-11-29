---
title: Groq
description: 以推理速度著称的模型服务，免费层提供 gpt-oss、Qwen 等开源模型，用 OpenAI 兼容接口调用。
category: 模型
thumbChar: G
logo: '/logos/groq.png'
thumbTone: model
access: free
quota: 免费层可用开源模型
quotaNote: 有分钟级与每日限流，数值以官方 Rate Limits 页为准
source: Groq
verified: "2026-11-29"
officialUrl: https://console.groq.com/
officialLabel: 打开官网
steps:
  - label: 注册
    text: 访问 <a href="https://console.groq.com/" target="_blank" rel="noopener">console.groq.com</a>，用 Google 或 GitHub 账号登录
  - label: 建 Key
    text: 在 API Keys 页创建密钥
  - label: 调接口
    text: 用 OpenAI SDK，base_url 换成 <code>https://api.groq.com/openai/v1</code>
  - label: 看限流
    text: 在 Rate Limits 页确认当前档位的 RPM / RPD / TPD
---

<ResourceHeader />

## 是什么

Groq 用自研的 LPU 做推理加速，主打低延迟输出。免费层覆盖 gpt-oss、Qwen 等开源模型，接口是 OpenAI 兼容格式，把 base_url 换成 Groq 的地址即可。限流按三个维度卡：每分钟请求数、每日请求数、每个模型每日 token 数。

## 适合场景

- 需要极低延迟的场景：实时对话、流式输出、Agent 循环
- 跑开源模型（gpt-oss、Qwen）做对比评测
- 已有 OpenAI SDK 代码，改 base_url 即可切

## 限制与注意事项

- 免费层限流较紧，超出直接 429，长批量任务要自己排队重试
- 限流数值随账号与模型调整，官方只保证「以 Rate Limits 页为准」
- 模型更新很快，某天在的模型可能下架
