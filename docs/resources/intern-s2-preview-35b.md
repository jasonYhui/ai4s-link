---
title: Intern-S2-Preview-35B
description: Intern-S2 的小尺寸预览版，36B 参数，卡片直接标注「通用学科」，适合先跑通再上大模型。
category: 通用
thumbChar: 内
logo: ''
thumbTone: data
access: free
quota: 36B 参数 · Apache-2.0
quotaNote: 卡片标注「通用学科」
source: 上海人工智能实验室
verified: "2026-11-29"
officialUrl: https://modelscope.cn/models/Shanghai_AI_Laboratory/Intern-S2-Preview
officialLabel: 打开模型卡片
steps:
  - label: 下载
    text: 从 <a href="https://modelscope.cn/models/Shanghai_AI_Laboratory/Intern-S2-Preview" target="_blank" rel="noopener">ModelScope 卡片</a>取权重
  - label: 起服务
    text: 用 README 给的 vLLM 命令起一个 OpenAI 兼容服务
  - label: 验证
    text: 先用几条图文样本确认效果，再决定要不要上 397B
---

<ResourceHeader />

## 是什么

Intern-S2 的 Preview 版本，36.10B 参数，ModelScope 卡片上的学科标签直接写着「通用学科」，Apache-2.0 开源。相比 397B 版本，它更适合单机多卡验证流程。

## 适合场景

- 本机或实验集群只有几张卡时的首选
- 先在 36B 上跑通流程，再决定要不要迁移到 397B
- 教学演示与课程实验

## 限制与注意事项

- Preview 版能力弱于正式版，别拿它当最终基线
- 36B 仍需较大显存（建议多卡）
- 后续可能被新版替换，注意卡片上的更新日期
