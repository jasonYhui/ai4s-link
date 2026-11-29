---
title: DrugClaw（正式组织版）
description: 用 Rust 写的 AI 药物研发助手，主打速度与可部署性。
category: 工具
thumbChar: 药
logo: '/logos/drugclaw.png'
thumbTone: work
access: free
quota: 开源 · Apache-2.0 · Rust
quotaNote: 89 star
source: DrugClaw
verified: "2026-11-29"
officialUrl: https://github.com/DrugClaw/DrugClaw
officialLabel: 打开官网
steps:
  - label: 克隆
    text: <code>git clone https://github.com/DrugClaw/DrugClaw</code>
  - label: 编译
    text: Rust 项目，用 <code>cargo build --release</code> 编译
  - label: 配数据
    text: 按 README 接数据库与模型服务
---

<ResourceHeader />

## 是什么

DrugClaw 的正式组织版：Apache-2.0 许可、Rust 实现，定位是「加速药物发现的 AI 研究助手」，有独立官网 drugclaw.com。与 QSong 版是同一项目的不同实现。

## 适合场景

- 需要一个可自托管的药物研发助手
- 对性能与资源占用敏感（Rust 编译后体积小）
- 团队内部署并二次开发

## 限制与注意事项

- 两个同名项目容易混淆，选之前先看各自 README 与更新日期
- 功能完整度需按 README 自行评估
- Rust 二次开发门槛高于 Python
