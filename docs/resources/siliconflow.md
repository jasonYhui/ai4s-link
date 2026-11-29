---
title: 硅基流动 SiliconFlow
description: 大模型 API 聚合平台，100+ 主流模型，部分模型完全免费，支持 OpenAI 库直接调用；实名认证可领赠送额度
category: 模型
thumbChar: 硅
logo: '/logos/siliconflow.png'
thumbTone: model
access: free
quota: 部分模型免费调用
quotaNote: 实名认证另有赠送额度，金额以页面为准
source: 硅基流动
verified: "2026-11-29"
officialUrl: https://cloud.siliconflow.cn/models
officialLabel: 打开模型广场
steps:
  - label: 注册
    text: 访问 <a href="https://cloud.siliconflow.cn/" target="_blank" rel="noopener">cloud.siliconflow.cn</a>，用手机号、微信或邮箱注册登录
  - label: 实名
    text: 按提示完成实名认证（<a href="https://cloud.siliconflow.cn/me/campaigns/real-name" target="_blank" rel="noopener">实名页</a>），赠送额度在该页确认
  - label: 建 Key
    text: 在控制台创建 API Key，记下密钥（只显示一次）
  - label: 调用
    text: 用 OpenAI 库把 base_url 指过来即可跑；模型名填 <code>deepseek-ai/DeepSeek-V3</code> 这类带前缀的 ID
---

<ResourceHeader />

## 是什么

硅基流动（SiliconFlow）是国内的大模型 API 聚合平台，官方口径是「1 个 API，100+ 主流模型」，把 DeepSeek、Qwen、GLM、混元、Kimi 等模型统一成一个 OpenAI 风格的接口。官方文档写明「当前平台的大语言模型支持通过 OpenAI 库进行调用」，已有代码基本改个 base_url 和模型名就能跑。

定价页里有一批模型标价 **免费**，例如 GLM-Z1-9B-0414、Hunyuan-MT-7B、PaddleOCR-VL、bge-m3 / bge-reranker 向量与重排模型、Kolors 图像生成、XingChen 语音系列。

## 适合场景

- 想用一个 Key 横跨 DeepSeek、Qwen、GLM 多家模型做对比评测
- 只需要 embedding、rerank、OCR 这类能力，用免费模型就够（做 RAG 最省钱的一种组合）
- 已有 OpenAI SDK 的项目，换个 base_url 即可切换供应方

## 限制与注意事项

- 免费模型通常有**速率与并发限制**，批量跑任务会被限流
- 赠送额度与实名活动规则以登录后的页面为准（本页不写死金额，官方会调整活动）
- 大模型（DeepSeek、Qwen 满血版等）仍按 token 计费，免费的多是小参数或专用模型
- 需要实名认证后才能正式调用，个人开发者用身份证即可
