---
title: DPA-4.1 系列（OMol25 分子体系）
description: 基于 OMol25 训练的 DPA4 原子间势，面向分子体系，跑构象与反应路径更省算力。
category: 化学
thumbChar: 化
logo: ''
thumbTone: data
access: free
quota: DPA4/SeZM 原子间势 · 分子体系
quotaNote: 覆盖全周期表
source: DeepModeling 社区
verified: "2026-11-29"
officialUrl: https://modelscope.cn/models/DeepModelingCommunity/DPA4-OMol
officialLabel: 打开模型卡片
steps:
  - label: 下载
    text: <a href="https://modelscope.cn/models/DeepModelingCommunity/DPA4-OMol" target="_blank" rel="noopener">ModelScope 卡片</a>取权重
  - label: 接框架
    text: 用 DeePMD-kit 加载，配合 ASE 做构象搜索
  - label: 算性质
    text: 跑能量、力、构象优化，必要时接自由能计算
  - label: 抽查
    text: 拿几条分子用 DFT 抽验
---

<ResourceHeader />

## 是什么

DPA4 / SeZM 架构的机器学习原子间势，基于 OMol25（100M 划分）训练，覆盖全元素周期表，适用于 OMol25 涵盖化学空间内的分子体系。与材料版互补：一个面向周期性固体，一个面向孤立分子。

## 适合场景

- 有机分子的构象搜索与能量排序
- 反应路径粗扫，先筛再精算
- 药物化学里的大量分子性质预估

## 限制与注意事项

- 训练集之外的官能团精度下降明显
- 不能替代高精度电子结构方法
- 分子体系的溶剂效应等靠模型本身表达不了
