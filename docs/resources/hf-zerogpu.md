---
title: Hugging Face ZeroGPU
description: 在 Spaces 里跑带 GPU 的演示应用，零成本托管给社区试用。
category: 算力
thumbChar: H
logo: '/logos/hf-zerogpu.png'
thumbTone: compute
access: free
quota: 免费共享 GPU（限额）
quotaNote: 需账号与网络条件
source: Hugging Face
verified: "2026-11-29"
officialUrl: https://huggingface.co/spaces
officialLabel: 打开链接
steps:
  - label: 打开
    text: 访问 <a href="https://huggingface.co/spaces" target="_blank" rel="noopener">huggingface.co/spaces</a>
  - label: 新建 Space
    text: 选 Gradio 或 Streamlit 模板，选 ZeroGPU 硬件
  - label: 写应用
    text: 在 app.py 里用 <code>@spaces.GPU</code> 装饰需要 GPU 的函数
  - label: 发布
    text: 推送到仓库即自动构建上线
---

<ResourceHeader />

## 是什么

Hugging Face Spaces 的 ZeroGPU 能力：把 Gradio / Streamlit 应用托管在社区，由平台按需分配共享 GPU，作者不用自己买卡，访客可直接试用模型。

## 适合场景

- 想给模型做一个可分享的在线 demo
- 课程或论文附录需要一个可交互的演示
- 没有 GPU 资源，但想让人试用模型

## 限制与注意事项

- ZeroGPU 额度按账号共享，热门时段会排队
- 单次运行有时限，长任务会被中断
- 只适合推理演示，不能做训练
