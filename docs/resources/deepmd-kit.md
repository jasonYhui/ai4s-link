---
title: DeePMD-kit
description: 深度学习多体势的事实标准之一，把 DFT 数据训成能跑大规模 MD 的势函数。
category: 工具
thumbChar: D
logo: '/logos/deepmd-kit.png'
thumbTone: work
access: free
quota: 开源 · LGPL-3.0 · Python
quotaNote: 2096 star
source: DeepModeling
verified: "2026-11-29"
officialUrl: https://github.com/deepmodeling/deepmd-kit
officialLabel: 打开官网
steps:
  - label: 安装
    text: <code>pip install deepmd-kit</code>，或按官方文档装 GPU 版
  - label: 准备数据
    text: 用 <code>dpdata</code> 把 DFT 输出转成训练集
  - label: 训练
    text: 写 input.json 跑 <code>dp train</code>，再 <code>dp test</code> 看误差
  - label: 跑 MD
    text: 导出模型给 LAMMPS 用，做生产模拟
---

<ResourceHeader />

## 是什么

DeePMD-kit 是 DeepModeling 社区的核心工具：用第一性原理计算的数据训练深度学习势函数，再在 LAMMPS / GROMACS / ASE 里跑大规模分子动力学，精度接近 DFT、速度快几个数量级。

## 适合场景

- 用机器学习势替代 DFT 跑大体系 MD
- 材料相变、缺陷、热导等长时模拟
- 给 DPA 类通用势做微调

## 限制与注意事项

- 训练集覆盖的构型空间决定可用范围，外推不可靠
- 训练与调参需要 GPU 与经验
- LGPL-3.0：链接使用可以，修改分发要注意协议
