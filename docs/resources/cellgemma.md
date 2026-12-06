---
title: CellGemma
description: Google DeepMind 基于 Gemma 4 E4B 的细胞扰动预测模型，输入细胞基线表达和药物或基因扰动，输出表达变化，适合先做虚拟筛选再上湿实验。
category: 模型
thumbChar: C
logo: ''
thumbTone: model
access: free
quota: 开源权重 · Apache-2.0 · 无需申请
quotaNote: 仅限科研用途，不可用于临床
source: Google DeepMind
verified: "2026-12-06"
officialUrl: https://huggingface.co/google/cellgemma-e4b
officialLabel: 打开模型卡片
steps:
  - label: 在线试
    text: 先在 <a href="https://huggingface.co/spaces/google/cellgemma" target="_blank" rel="noopener">Hugging Face Space</a> 里试药物和基因敲低预测，不用写代码
  - label: 下载
    text: 从 <a href="https://huggingface.co/google/cellgemma-e4b" target="_blank" rel="noopener">google/cellgemma-e4b</a> 下载权重（不需要申请），仓库里同时带有各数据集的 ExpressionDecoder 和示例文件
  - label: 跑通
    text: 照 <a href="https://gemma.ai/models/cellgemma/inference/" target="_blank" rel="noopener">官方推理教程</a>用 transformers 加载，固定的提示词模板不要改
  - label: 配解码器
    text: 按实验类型选对应数据集的解码器（药物用 tahoe，K562 CRISPRi 用 k562 等），再把输出还原成连续表达量
---

<ResourceHeader />

## 是什么

Google DeepMind 2026-12-01 发布的开放模型，在 Gemma 4 E4B 上微调，预测人体细胞受到药物、细胞因子、CRISPR 基因扰动或临床治疗后的转录变化。博客称它在 5.64 亿多个细胞状态上训练；模型卡写明先在未扰动的单细胞数据上预训练，再用 10 个公开扰动数据集微调。权重以 Apache-2.0 协议发布，Hugging Face 上不需要申请即可下载。

它分两步工作：CellGemma 先输出相对「平均响应」多出来的上调和下调基因（`+GENE` / `-GENE`），再由各数据集专用的 ExpressionDecoder 还原成连续表达量和 log-fold change。

官方做过一次实验室验证：用它跑了 100 多万次虚拟模拟（近 2 万个人类基因、1.5 万种药物），挑出的候选药物在 GPNMB 低表达的甲状腺癌细胞系里提高了 GPNMB 表达，预处理后 GPNMB CAR T 细胞能清除这些肿瘤细胞，单用 CAR T 则不能。这是官方博客报告的概念验证。

## 适合场景

- 湿实验前，对大批药物或基因靶点做虚拟筛选、排优先级
- 探索已知化合物在新细胞背景下的可能反应
- 作为预训练骨干，在自己的扰动数据上微调或重训解码器

## 限制与注意事项

- 仅限科研用途，模型卡明确写着不得用于临床诊断、患者护理或医疗决策
- 预测只是统计规律，模型卡要求所有假设和候选靶点都在实验室里独立验证
- 不是对话模型，不能靠提示词变成聊天模型；提示词格式固定，改写会降低预测质量
- 解码器和数据集、归一化方式绑定，换成新的实验类型要用少量匹配数据重训解码器
- 硬件：bf16 加载约需 18 GB 显存；16 GB 的 T4 需要 4-bit 量化，官方说明 4-bit 的精度没有正式评测过，只适合演示
- 性能数字来自开发方自己的技术报告，官方称之为预印本；博客另给出 Colab 和 Google AI Studio 入口，两者都要登录 Google 账号
