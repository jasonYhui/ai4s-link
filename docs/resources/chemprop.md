---
title: Chemprop
description: 用消息传递神经网络预测分子性质，MIT 出品，工业界用得很多。
category: 工具
thumbChar: C
logo: '/logos/chemprop.png'
thumbTone: work
access: free
quota: 开源 · 消息传递神经网络
quotaNote: 2538 star
source: MIT CSAIL
verified: "2026-11-29"
officialUrl: https://github.com/chemprop/chemprop
officialLabel: 打开官网
steps:
  - label: 安装
    text: <code>pip install chemprop</code>
  - label: 准备 CSV
    text: 一列 SMILES + 若干性质列，切成 train/val/test
  - label: 训练
    text: <code>chemprop train</code> 起训，GPU 上更快
  - label: 预测
    text: <code>chemprop predict</code> 输出预测值与不确定性
---

<ResourceHeader />

## 是什么

Chemprop 是 MIT 团队维护的分子性质预测工具，核心是消息传递神经网络（MPNN）：把分子当作图，节点是原子、边是键，直接学结构到性质的映射，支持分类、回归、多任务与不确定性估计。

## 适合场景

- 分子性质预测（logP、溶解度、毒性、活性）
- 小数据场景：MPNN 比描述符方法更省特征工程
- 做基线对比

## 限制与注意事项

- 数据少于几百条时容易过拟合
- 超参（深度、隐藏维度、集成数）对结果影响大
- 许可为 NOASSERTION，商用前确认
