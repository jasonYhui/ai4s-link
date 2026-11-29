---
title: 商汤 SenseNova Token Plan
description: 商汤日日新的模型订阅方案，公测期 ¥0/月 完全免费，可用 SenseNova 6.8 Flash 与 U1.6 Lite，接口兼容 OpenAI SDK
category: 模型
thumbChar: 商
logo: '/logos/sensenova.png'
thumbTone: model
access: free
quota: 公测期 ¥0/月，完全免费
quotaNote: 限时放量，额度以控制台为准
source: 商汤科技
verified: "2026-11-29"
officialUrl: https://www.sensenova.cn/token-plan
officialLabel: 打开 Token Plan
steps:
  - label: 打开
    text: 访问 <a href="https://www.sensenova.cn/token-plan" target="_blank" rel="noopener">sensenova.cn/token-plan</a>，点「免费开始」
  - label: 注册
    text: 用手机号注册商汤账号并登录控制台，创建 API Key
  - label: 接 SDK
    text: 把 OpenAI SDK 的 base_url 换成 <code>https://token.sensenova.cn/v1</code>
  - label: 调用
    text: 模型名填 <code>SenseNova-6.8-Flash</code> 等，按文档传 Bearer Key
---

<ResourceHeader />

## 是什么

商汤日日新（SenseNova）的订阅方案 Token Plan，官方定位是「不止折扣，更是办公生产力能力包」——精选模型加用量保障，让长链路任务能一次跑完。

订阅页写明：**公测期完全免费开放，付费档位即将上线**，Free 档 ¥0/月（限时放量）。Free 档可用的模型是 SenseNova 6.8 Flash 与 SenseNova U1.6 Lite，原生多模态（理解与生成统一），并配套 SenseNova Skills 办公场景能力。

接口方面官方文档写明：请求基址是 `https://token.sensenova.cn/v1`，**替换 OpenAI SDK 的 base_url 即可调用**，同时提供 Anthropic Messages 兼容与 Responses 兼容接口。

## 适合场景

- 想零成本试商汤的多模态模型（读文档、图片、表格，也能生成图文）
- 已有 OpenAI SDK 的代码，改 base_url 与模型名即可切换
- 在 Hermes Agent、OpenClaw、Cursor 这类工具里接自定义模型（Cursor 需 Pro 以上）

## 限制与注意事项

- **公测期免费，付费档位即将上线**：免费不是长期承诺，商业项目要有切换预案
- 官方页面没有公布具体 token 额度，只说「富裕用量保障」「限时放量」，实际以控制台为准
- Free 档只覆盖 6.8 Flash 与 U1.6 Lite 两个模型，更大的模型不在免费范围内
- 文档里提到无水印生成（watermark=false）当前免费公测、后续将转付费，做产品要显式传参避免默认值变更
