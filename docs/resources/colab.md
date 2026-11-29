---
title: Google Colab
description: 最省事的在线 Notebook，免费额度给 T4，适合跑通代码和教学。
category: 算力
thumbChar: C
logo: '/logos/colab.png'
thumbTone: compute
access: free
quota: 免费 T4（共享）
quotaNote: 需 Google 账号与网络条件
source: Google
verified: "2026-11-29"
officialUrl: https://colab.research.google.com/
officialLabel: 打开官网
steps:
  - label: 打开
    text: 访问 <a href="https://colab.research.google.com/" target="_blank" rel="noopener">colab.research.google.com</a>，用 Google 账号登录
  - label: 新建
    text: 新建 Notebook 或打开 GitHub 上的 ipynb
  - label: 切 GPU
    text: 运行时 → 更改运行时类型 → 选 GPU
  - label: 挂载
    text: 需要持久存储时挂载 Google Drive
---

<ResourceHeader />

## 是什么

Google 的在线 Notebook 环境，浏览器打开即用，免费层提供共享 GPU（常见为 T4），付费层可选更强卡型。与 Google Drive、GitHub 打通，是入门深度学习最常用的环境。

## 适合场景

- 跑通别人的开源 notebook，几分钟就能开始
- 教学演示与课程作业
- 小模型的微调与推理验证

## 限制与注意事项

- 免费 GPU 是共享资源，随时可能被回收或断连
- 会话有时长上限，断开后环境重置，数据要存到 Drive
- 需要能访问 Google 的网络环境
