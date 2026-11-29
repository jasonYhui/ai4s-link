---
title: DeepChem
description: 分子机器学习的老牌工具库，数据加载、特征化、模型训练一条龙。
category: 工具
thumbChar: 深
logo: '/logos/deepchem.png'
thumbTone: work
access: free
quota: 开源 · MIT · Python
quotaNote: 化学机器学习工具库
source: DeepChem 社区
verified: "2026-11-29"
officialUrl: https://deepchem.io/
officialLabel: 打开官网
steps:
  - label: 安装
    text: <code>pip install deepchem</code>（建议用 conda 环境，避免 RDKit 冲突）
  - label: 跑示例
    text: 从 MoleculeNet 的溶解度/毒性任务开始，先把流程跑通
  - label: 换数据
    text: 用 <code>dc.data.CSVLoader</code> 接自己的数据
---

<ResourceHeader />

## 是什么

DeepChem 是化学与药物发现领域的开源机器学习库，提供分子数据的加载与清洗、特征化（图、描述符、指纹）、模型训练与评估，以及 MoleculeNet 等基准数据集，文档在 deepchem.io。

## 适合场景

- 分子性质预测的基线模型
- 教学：把分子机器学习完整流程走一遍
- 快速验证一个新的特征化方法

## 限制与注意事项

- 依赖 RDKit 与科学计算栈，环境冲突是常见问题
- 深度学习框架版本要求严格
- 大规模训练仍需 GPU 与调参
