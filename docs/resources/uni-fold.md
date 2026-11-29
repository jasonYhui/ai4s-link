---
title: Uni-Fold
description: 深势科技开源的蛋白质结构预测模型，单体和复合物都有，可替代 AlphaFold 的推理场景。
category: 生命科学
thumbChar: 深
logo: ''
thumbTone: data
access: free
quota: 蛋白单体/复合物结构预测
quotaNote: 开源可商用
source: 深势科技
verified: "2026-11-29"
officialUrl: https://modelscope.cn/models/DPTech/uni-fold-monomer
officialLabel: 打开模型卡片
steps:
  - label: 下载
    text: 从 <a href="https://modelscope.cn/models/DPTech/uni-fold-monomer" target="_blank" rel="noopener">单体版</a> / <a href="https://modelscope.cn/models/DPTech/uni-fold-multimer" target="_blank" rel="noopener">复合物版</a>取权重
  - label: 准备序列
    text: 按 FASTA 格式整理，复合物要给出各链的对应关系
  - label: 推理
    text: 按仓库脚本跑，输出 PDB 与 pLDDT 置信度
  - label: 评估
    text: 用 pLDDT 判断局部可信度，低置信区不要直接用
---

<ResourceHeader />

## 是什么

深势科技（DPTech）开源的蛋白质结构预测模型，分单体版（uni-fold-monomer）与复合物版（uni-fold-multimer）：输入氨基酸序列，输出三维结构坐标与置信度，权重 Apache-2.0。

## 适合场景

- 需要本地私有化跑结构预测，不能把序列传到外部服务
- 批量预测几十上百条序列
- 教学与复现实验

## 限制与注意事项

- 模型更新于 2023 年，精度不及最新一代（AlphaFold3 类）
- 长序列与多链复合物的显存需求高
- 预测结果是结构假设，实验验证仍需湿实验
