---
title: 七牛云 AI 大模型平台
description: Conatus 聚合模型，实名认证后每日 1 亿 Token 免费额度，充值单笔满 100 元升至每日 10 亿，每日 0 点重置
category: 模型
thumbChar: 七
logo: '/logos/qiniu.png'
thumbTone: model
access: free
quota: 每日 1 亿 Token（实名认证）
quotaNote: 充值单笔 >100 元升至每日 10 亿，每日 0 点重置
source: 七牛云
verified: "2026-11-29"
officialUrl: https://www.qiniu.com/ai/free-models/conatus-2026
officialLabel: 打开活动页
steps:
  - label: 注册
    text: 注册七牛云账号（<a href="https://www.qiniu.com/ai" target="_blank" rel="noopener">AI 大模型平台</a>首页右上角「免费注册」）
  - label: 实名
    text: 完成实名认证——这是领取每日免费额度的前提，未认证不能调用
  - label: 开通
    text: 进 <a href="https://www.qiniu.com/ai/free-models/conatus-2026" target="_blank" rel="noopener">Conatus 免费模型活动页</a>登录并开通
  - label: 调用
    text: 在模型广场拿统一 API 地址与 Key，按 OpenAI 风格调用
---

<ResourceHeader />

## 是什么

七牛云的 AI 大模型平台，把一个「Conatus」聚合模型（官方描述为「聚合多个顶级模型的通用能力，统一 API 即刻接入」）接到自己的调用入口上，同时提供 DeepSeek、GLM、MiniMax、Kimi 等直连模型。

免费机制比较特别：**不扣账户余额、资源包、订阅额度或积分**，只消耗活动的每日免费 Token 额度——实名认证用户每日 1 亿 Token，单笔充值满 100 元后升到每日 10 亿，每日 00:00 重置，未用完不结转。

## 适合场景

- 需要**大额度、按天刷新**的免费配额跑批量实验（每日 1 亿 Token 对学生和课题组很有用）
- 做多模型横向对比，一个聚合入口换着调
- 已有 OpenAI 风格代码，换 base_url 就能接

## 限制与注意事项

- 免费额度**只对 Conatus 聚合模型**有效，不是任意模型都能白嫖
- 额度用尽后调用**直接报错**，不会自动转成扣余额，跑批要先算好量
- **活动期限**：官方文案写的是「1024 程序员节至 11 月底」，本页验证于 2026-11-29；是否续期以活动页为准
- 必须实名认证；充值判定为「单笔大于 100 元且已到账」，多笔不累计
