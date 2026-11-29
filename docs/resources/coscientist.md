---
title: Coscientist
description: 能自主设计并操作云实验室的化学实验 agent，论文登过 Nature。
category: 工具
thumbChar: 实
logo: '/logos/coscientist.png'
thumbTone: work
access: free
quota: 开源 · 许可需确认 · Python
quotaNote: 215 star
source: Gomes group（CMU）
verified: "2026-11-29"
officialUrl: https://github.com/gomesgroup/coscientist
officialLabel: 打开官网
steps:
  - label: 克隆
    text: <code>git clone https://github.com/gomesgroup/coscientist</code>
  - label: 准备接口
    text: 需要可用的模型 API 与实验平台接口（如云实验室账号）
  - label: 跑流程
    text: 从 README 的单步示例开始，再串多步实验
---

<ResourceHeader />

## 是什么

Coscientist 是卡内基梅隆 Gomes 组的自主化学实验智能体：用 LLM 规划实验、查文献、写代码控制设备，曾通过云实验室完成实际合成，论文见 Nature（2023）。

## 适合场景

- 研究自主实验（self-driving lab）的可行性
- 演示 LLM 如何连接真实实验设备
- 实验自动化的课程案例

## 限制与注意事项

- 许可协议标注为 NOASSERTION，商用前必须确认
- 真跑实验依赖云实验室与硬件，纯软件环境只能跑规划部分
- 实验安全责任在使用方，不要无人值守跑反应
