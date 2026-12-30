---
title: ProteinMoE（GB.Protein-16B）
description: GenBio AI 的 160 亿参数蛋白语言模型，只输入单条序列，可做突变效应预测、性质预测和序列设计，也能提取特征或微调。权重公开下载，仅限非商业用途。
category: 模型
thumbChar: P
logo: ''
thumbTone: model
access: free
quota: 权重约 64 GB · 无需申请 · 仅限非商业
quotaNote: GenBio AI 社区许可，不是标准开源许可
source: GenBio AI
verified: "2026-12-30"
officialUrl: https://huggingface.co/genbio-ai/GB.Protein-16B
officialLabel: 打开模型卡
steps:
  - label: 读许可证
    text: 先看<a href="https://huggingface.co/genbio-ai/GB.Protein-16B/blob/main/LICENSE" target="_blank" rel="noopener">许可证</a>，只能用于非商业用途
  - label: 安装工具包
    text: 按 <a href="https://github.com/genbio-ai/ModelGenerator" target="_blank" rel="noopener">ModelGenerator</a> 的说明安装，基本命令是 <code>pip install modelgenerator</code>，另有两个依赖要从 GitHub 装
  - label: 提取特征
    text: 在 Python 里用 <code>Embed.from_config({"model.backbone":&nbsp;"aido_protein_16b"})</code> 加载，输入氨基酸序列，输出每个残基的向量
  - label: 微调
    text: 用 <code>mgen fit</code> 在自己的数据上训练，<code>--model.backbone</code> 填 <code>aido_protein_16b</code>，支持序列分类、残基分类和回归
---

<ResourceHeader />

## 是什么

ProteinMoE 是 GenBio AI 的蛋白语言模型，论文 2026-12-15 发表在 [Nature Methods](https://www.nature.com/articles/s41592-026-03410-5)。Hugging Face 和 GitHub 上用的名字是 GB.Protein，代码里写作 `aido_protein_16b`，都是同一个系列。

模型有 160 亿参数，每层分成 8 个专家，处理每个氨基酸时只用其中 2 个，实际用到约 28% 的参数。论文称计算量比同规模的普通模型少 67.7%，推理最快约 3 倍。预训练用了 UniRef90 和 ColabFoldDB 里的 1.2 万亿个氨基酸。

论文在 2,829 项任务上做了评测。ProteinGym 的临床突变零样本预测平均 AUROC 为 0.917，在只用单条序列的模型里最高；蛋白性质预测的 18 项任务里，14 项超过 ESM2-15B，9 项超过参数量更大的 xTrimoPGLM-100B。

## 适合场景

- 预测氨基酸突变对蛋白功能的影响，尤其是找不到多少同源序列的蛋白
- 提取蛋白特征，再接小模型做分类或回归
- 在自己的数据上微调，做性质预测

## 限制与注意事项

- **仅限非商业用途。** 许可证还禁止用模型的输出去训练同类模型，分发时要附上许可证并标注「Powered by GenBio AI」
- 权重文件合计约 64 GB，模型卡写 32 位精度下占用内存超过 200 GB，普通显卡跑不动
- 不是每项都第一：在深度突变扫描（DMS）替换突变的零样本预测上，平均 Spearman 为 0.387，比小得多的 ESM2-650M 低 0.027；分组看，同源序列多的蛋白上落后，少的蛋白上领先
- 只看单条序列。要结合同源序列和结构信息，用同系列的 [GB.Protein-RAG-16B](https://huggingface.co/genbio-ai/GB.Protein-RAG-16B)
- 模型卡写的上下文长度是 2,048
