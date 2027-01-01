---
title: DPA4-OpenMD 与 OpenMD 数据集
description: 覆盖 83 种元素的通用原子间势和它的训练数据，面向有限温度下的分子动力学，可算相变、熔点、晶格热导率和离子扩散。模型文件只有 7.4 MB。
category: 材料
thumbChar: 材
logo: ''
thumbTone: data
access: free
quota: 模型 7.4 MB（LGPL-3.0）· 数据 3.54 GB
quotaNote: 数据集的使用许可没有写清楚
source: AIS Square
verified: "2027-01-01"
officialUrl: https://www.aissquare.com/models/detail?pageType=models&name=DPA4-OpenMD&id=453
officialLabel: 打开模型页
steps:
  - label: 下载模型
    text: 在 <a href="https://www.aissquare.com/models/detail?pageType=models&amp;name=DPA4-OpenMD&amp;id=453" target="_blank" rel="noopener">AIS Square 模型页</a>下载 <code>DPA4-OpenMD-Mini.pt</code>
  - label: 接 DeePMD
    text: 安装支持 DPA4 的 <a href="https://github.com/deepmodeling/deepmd-kit" target="_blank" rel="noopener">DeePMD-kit</a>，论文用它的接口在 LAMMPS 里跑分子动力学
  - label: 先验证
    text: 拿自己体系里已知的结构，和 DFT 的能量、受力对一遍
  - label: 需要时微调
    text: 训练数据在<a href="https://www.aissquare.com/datasets/detail?pageType=datasets&amp;name=OpenMD&amp;id=454" target="_blank" rel="noopener">数据集页</a>，精度不够时可用自己的 DFT 数据微调
---

<ResourceHeader />

## 是什么

DPA4-OpenMD 是一个通用机器学习原子间势，用来代替昂贵的 DFT 计算，给分子动力学提供能量和受力。它采用 DPA4 的小型版本 DPA4-Mini，训练数据 OpenMD 有约 310 万个 DFT 标注的结构，覆盖 83 种元素，其中约 127 万个取自 50–4000 K、0–10 GPa 的分子动力学轨迹。

论文 2026-12-29 发布在 [arXiv](https://arxiv.org/abs/2612.46237)。OpenMD 的数据量约为 OMat24 训练集的 3%，训出的模型在多数测试里持平或超过用 OMat24 训练的同架构模型：

- 22 种材料的熔点，平均误差 130 K，OMat24 版为 138 K
- 21 种晶体的晶格热导率，对数误差 0.235，OMat24 版为 0.252
- 在一张 NVIDIA H20 上算固态电解质 LLZO，估算的饱和吞吐量是 MACE-OMat 和 PET-MAD 的 4.3 倍、MatterSim 的 19.5 倍，能放下的原子数至少是它们的两倍

站内另有用 OMat24 训练的 [DPA4-OMat24](/resources/dpa4-omat24) 和面向分子的 [DPA4-OMol](/resources/dpa4-omol)。

## 适合场景

- 无机材料在不同温度、压力下的分子动力学，如相变、熔化、热输运
- 筛选掺杂或合金成分，先算一遍再挑少数做实验
- 在少量 DFT 数据上微调，研究固态电解质里的离子扩散

## 限制与注意事项

- **数据集的许可不清楚。** 模型页写的是 LGPL-3.0，数据集页的许可证一栏只写了「Privacy」，用之前最好先问发布者
- 论文是预印本，未经同行评议，对比结果都是作者自己测的
- 个别材料误差不小：硅的熔点差 277 K，TiO₂ 差 254 K
- 直接拿来算锂离子室温扩散会明显偏快，三种电解质上是实验值的 7–74 倍；微调后降到约 1.2–3.7 倍
- 训练标签用 PBE 泛函，换别的泛函需要微调
- 我们没有下载试跑，也没有确认下载是否要先登录 AIS Square
