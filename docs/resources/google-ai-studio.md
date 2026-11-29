---
title: Google AI Studio（Gemini）
description: Google 的 Gemini 开发平台，Flash 系列模型在免费层可用，不用绑卡；额度不公开，要靠控制台看实时余量。
category: 模型
thumbChar: 谷
logo: ''
thumbTone: model
access: free
quota: Flash 系列免费用，不用绑卡
quotaNote: 额度不公开，登录后在 rate-limit 页看实时值
source: Google
verified: "2026-11-29"
officialUrl: https://aistudio.google.com/
officialLabel: 打开官网
steps:
  - label: 打开
    text: 访问 <a href="https://aistudio.google.com/" target="_blank" rel="noopener">aistudio.google.com</a>，用 Google 账号登录
  - label: 选模型
    text: 在右侧模型下拉里选 Flash 系列（免费层覆盖的档位）
  - label: 建 Key
    text: 点「Get API key」创建密钥，绑定到项目
  - label: 看额度
    text: 在 rate-limit 页确认当前每分钟 / 每日余量，再决定跑多大批量
---

<ResourceHeader />

## 是什么

Google AI Studio 是 Gemini 系列模型的官方试验平台，网页里可以直接对话、调参数、生成代码，也能一键创建 API Key 给程序用。免费层覆盖 Flash 系列（速度快、成本低的那一档），额度不对外公布，而是在账号的 rate-limit 页面实时显示。

## 适合场景

- 零成本试 Gemini 的 Flash 模型做分类、抽取、翻译
- 网页里直接对比不同模型的输出，再写代码
- 给原型接一个能用的 API，不先充钱

## 限制与注意事项

- 免费层的数据会被用于改进产品，涉密或未发表内容不要放进来
- 额度不公开且会调整，批量跑之前先在 rate-limit 页确认余量
- 需要 Google 账号与可用的网络环境，部分地区不可用
- 免费层有每分钟请求数上限，超了会直接 429
