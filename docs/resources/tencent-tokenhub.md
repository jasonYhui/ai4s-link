---
title: 腾讯云 TokenHub
description: 腾讯云的大模型统一入口，整合混元与 Kimi、DeepSeek、MiniMax 等第三方模型，新用户注册即送 100 万 tokens
category: 模型
thumbChar: 腾
logo: '/logos/tencent-tokenhub.png'
thumbTone: model
access: free
quota: 新用户 100 万 tokens
quotaNote: 注册即送，超出按量计费
source: 腾讯云
verified: "2026-11-29"
officialUrl: https://cloud.tencent.com/product/tokenhub
officialLabel: 打开 TokenHub
steps:
  - label: 注册
    text: 注册腾讯云账号并完成实名，新用户即送 100 万 tokens 体验包
  - label: 领额度
    text: 在 <a href="https://cloud.tencent.com/product/tokenhub" target="_blank" rel="noopener">TokenHub 页</a>点「免费领取」，或到控制台的免费额度页领取
  - label: 建 Key
    text: 进控制台创建 API Key，可为不同项目分多个 Key 管控用量
  - label: 调用
    text: 按文档用 OpenAI 兼容或腾讯云 SDK 调用；模型名换成混元 / Kimi / DeepSeek 即可切换
---

<ResourceHeader />

## 是什么

腾讯云的大模型服务平台，把自家混元系列与第三方模型（Kimi、MiniMax、DeepSeek 等）放进同一个入口，覆盖文本生成、深度推理、代码生成、视觉理解、图像与视频生成、3D 生成、语音生成。

官方写明：**新用户注册即送 100 万 tokens**，零门槛领取；超出后按量计费，另有保障型资源与专属部署等形态。

## 适合场景

- 想一次对比混元、Kimi、DeepSeek 等多个模型，不想逐家开户
- 免费额度够做原型验证：接一个 Agent、跑一批评测
- 团队用多个 API Key 做用量与权限隔离

## 限制与注意事项

- 100 万 tokens 是**新用户一次性体验额度**，用完后按量计费，不是每月刷新
- 各模型单价不同，同样的 token 数在不同模型上花的钱差别很大
- 调用需要腾讯云账号实名；部分模型为「原厂直供」，计费与限流规则跟随提供方
- 免费额度能否用于全部模型以活动页规则为准，领取前先看适用范围
