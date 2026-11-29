---
title: 魔搭社区 API-Inference
description: 魔搭 ModelScope 的免费推理 API，6 万+ 模型每日可免费调用，支持 Qwen、DeepSeek、GLM、MiniMax 等
category: 模型
thumbChar: 模
logo: '/logos/modelscope.png'
thumbTone: model
access: free
quota: 每日免费调用 6 万+ 模型
quotaNote: 具体次数以模型页与控制台为准
source: 阿里巴巴
verified: "2026-11-29"
officialUrl: https://modelscope.cn/posts/1409
officialLabel: 打开免费资源清单
steps:
  - label: 注册
    text: 注册魔搭账号并<strong>绑定阿里云账号</strong>，绑定后才能领免费额度
  - label: 找模型
    text: 进 <a href="https://modelscope.cn/models?filter=inference_type&tabKey=task" target="_blank" rel="noopener">模型库</a>，筛选「支持体验 / 推理 API-Inference」
  - label: 拿凭证
    text: 在账号设置里获取 API Token（SDK 与 HTTP 都支持）
  - label: 调用
    text: 按模型页给出的调用代码跑；免费额度按日刷新，用超会报错
---

<ResourceHeader />

## 是什么

魔搭（ModelScope）的推理 API 服务。官方免费资源清单（2026-10-20 更新）写明：**多达 6 万+ 模型，每日可免费调用**，覆盖 Qwen、DeepSeek、GLM、MiniMax 等热门模型，以及多模态、文生图等任务。

同一个帖子里还列了另外几项免费资源：AIGC 专区的文生图 / 图生视频、ModelScope Notebook（注册并绑定阿里云账号后送算力）、创空间免费部署（CPU 完全免费，GPU 需 xGPU 资格）。

## 适合场景

- 想试国产开源模型（Qwen、DeepSeek、GLM）的对话与推理效果，不想先充钱
- 批量跑文生图、图像理解这类任务，按日额度够用
- 模型上线前的快速验证，直接拿官方 demo 代码改

## 限制与注意事项

- 「每日免费」有**次数上限**，具体数值以模型页标注与控制台为准，官方文章里没有写死数字
- 免费调用高峰期会排队，延迟不稳定
- 商用前要逐个模型看许可证，不是所有模型都能商用
- GPU 部署能力（xGPU）需要「应用搭子 LV2」资格，不是注册即得
- 站内已另有「魔搭社区免费算力」条目（Notebook 算力），本条只讲推理 API，两者是不同资源
