---
title: DPA-4.1 系列（OMat24 无机材料）
description: 基于 OMat24 训练的 DPA4 机器学习原子间势，覆盖全元素周期表，适合无机材料模拟。
category: 材料
thumbChar: 材
logo: ''
thumbTone: data
access: free
quota: DPA4/SeZM 原子间势 · 覆盖全周期表
quotaNote: SO(3) 等变、能量守恒
source: DeepModeling 社区
verified: "2026-11-29"
officialUrl: https://modelscope.cn/models/DeepModelingCommunity/DPA4-OMat24
officialLabel: 打开模型卡片
steps:
  - label: 下载
    text: <a href="https://modelscope.cn/models/DeepModelingCommunity/DPA4-OMat24" target="_blank" rel="noopener">ModelScope 卡片</a>取权重
  - label: 接 DeePMD
    text: 按 DeePMD-kit 的模型格式接入，做能量与力的计算
  - label: 跑 MD
    text: 用 LAMMPS / ASE 接上做分子动力学
  - label: 验证
    text: 先在已知体系上对一遍能量-体积曲线
---

<ResourceHeader />

## 是什么

DPA4 / SeZM 架构的机器学习原子间势（MLIP），基于 OMat24 数据集训练，具有 SO(3) 等变性与守恒性，覆盖整个元素周期表，适用于 OMat24 涵盖化学空间内的无机材料。官方卡片写明后端仅支持 PyTorch。

## 适合场景

- 无机材料的分子动力学模拟，替代昂贵的 DFT 每一步
- 高通量筛选：先粗筛再上第一性原理
- 热导、缺陷、相变等需要长时间模拟的场景

## 限制与注意事项

- 只覆盖训练数据所在的化学空间，外推要谨慎
- 势函数精度依赖训练集，关键结论仍要 DFT 复核
- 后端仅支持 PyTorch，框架环境要配好
