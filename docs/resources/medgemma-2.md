---
title: MedGemma 2
description: Google 基于 Gemma 4 的医疗开放模型，有 4B（E4B）和 26B MoE 两个版本，能读医学影像和病历，支持原生工具调用，本地部署免调用费。
category: 模型
thumbChar: M
logo: ''
thumbTone: model
access: free
quota: 开放权重 · HAI-DEF 条款 · 需接受条款
quotaNote: 非临床认证，输出不能直接用于诊断或治疗决策
source: Google
verified: "2026-12-07"
officialUrl: https://developers.google.com/health-ai-developer-foundations/medgemma/model-card
officialLabel: 打开模型卡片
steps:
  - label: 同意条款
    text: 登录 Hugging Face，打开 <a href="https://huggingface.co/google/medgemma-2-E4B-it" target="_blank" rel="noopener">google/medgemma-2-E4B-it</a> 或 <a href="https://huggingface.co/google/medgemma-2-26B-A4B-it" target="_blank" rel="noopener">google/medgemma-2-26B-A4B-it</a>，接受 HAI-DEF 使用条款（自动审批，接受后即可下载）
  - label: 选版本
    text: 笔记本、单卡 24 GB 或手机选 4B（E4B）；有单张 80 GB 显存的卡再考虑 26B MoE
  - label: 跑起来
    text: 用 transformers（官方建议 5.15.0 及以上）加载，或者直接 <code>ollama run medgemma2</code>；官方博客也列了 vLLM、llama.cpp、MLX 等方式
  - label: 先验证
    text: 上线前用自己的数据评估和适配，不要拿模型输出直接做临床判断
---

<ResourceHeader />

## 是什么

Google 2026-12-03 发布的医疗领域开放模型，在 Gemma 4 基础上用去标识化的医学文本、病历（含 FHIR）、放射、病理、眼科、皮肤影像等数据继续训练。有两个指令微调版本：4B（E4B，文本、图像，另支持音频输入，上下文窗口最长 128K）和 26B MoE（约 4B 激活参数，文本和图像输入）。相比前代 MedGemma 1.5，新增原生工具调用（可生成 FHIR 查询、SQL 和 Python 代码）和基于给定资料作答的引用能力。

权重放在 Hugging Face，许可证是 Google 自己的 Health AI Developer Foundations 使用条款（不是 Apache-2.0 这类常见开源协议），需要在 Hugging Face 上先接受条款，之后自动获得访问权限。本地部署没有调用费用；通过 Google Cloud Model Garden 部署则是云上资源，费用以 Google Cloud 为准。

## 适合场景

- 给医疗和生命科学方向的应用做起点模型，再用自己的数据微调
- 医学影像问答、病历和长文档理解、PDF 化验单转 JSON
- 搭建能查 FHIR 或 SQL 病历库的临床数据 Agent 原型（代码需在沙箱里验证）
- 需要数据不出本机或医院内网的场合

## 限制与注意事项

- 不是临床认证设备：官方明确写着输出不用于直接指导诊断、患者管理或治疗建议，使用前必须自行验证和适配
- 使用条款禁止「可能让 Google 被监管机构认定为医疗器械制造商」的用途，并附有禁用政策，商用或分发衍生模型前先读完条款
- 硬件（据官方博客）：26B MoE 以 16 位精度需单张 80 GB 以上显卡（如 H100、A100、RTX PRO 6000），推理显存约 58 GB；E4B 以 16 位精度需单张 24 GB 显卡，4 位量化可跑在手机上
- 量化版和社区转换版（GGUF、LiteRT、MLX 等）表现可能与原始 BF16 权重不同，模型卡要求单独验证
- 部分基准分数来自 Google 内部数据集（如 PathMCQA、Grounded Clinical QA 等），外部无法复现
- 有资料作答时，模型仍可能给出资料里没有的内容；生成的工具调用和代码要在有权限控制的沙箱里执行
- 评估以英文提示词为主
