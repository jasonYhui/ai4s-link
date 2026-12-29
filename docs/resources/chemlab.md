---
title: ChemLab
description: MBZUAI 开源的仿真化学实验室，AI Agent 用命令行或 MCP 操作 203 台仿真仪器，完成从单台操作到整套合成的任务，可用来评测和训练模型。
category: 工具
thumbChar: C
logo: ''
thumbTone: work
access: free
quota: 代码 MIT · 仪器与数据 CC BY-NC 4.0
quotaNote: 仪器、实验室和数据仅限非商业用途
source: MBZUAI
verified: "2026-12-29"
officialUrl: https://github.com/mbzuai-nlp/ChemLab
officialLabel: 打开仓库
steps:
  - label: 下载代码
    text: 准备 Linux、Python 3.12 和 C 编译器，克隆 <a href="https://github.com/mbzuai-nlp/ChemLab" target="_blank" rel="noopener">mbzuai-nlp/ChemLab</a>，再运行 <code>pip install -r chemlab/requirements.txt</code>
  - label: 下载仪器数据
    text: 运行 <code>python tools/download_assets.py --data-only</code>，约 0.9 GB，命令行模式不需要 GPU
  - label: 试一道题
    text: 进入 <code>chemlab</code> 目录，用 <code>python -m chemlab.labtasks show 任务名</code> 看题，写好命令后用 <code>run</code> 让检查器判分
  - label: 接入自己的模型
    text: 用 <code>python -m chemlab.rl.play</code> 连接兼容 OpenAI 协议的模型，跑完会给出各级通过率；也可以用 <code>python -m chemlab.gserve --mcp</code> 启动 MCP 服务
---

<ResourceHeader />

## 是什么

ChemLab 是穆罕默德·本·扎耶德人工智能大学（MBZUAI）团队开源的仿真化学实验室，2.0 版于 2026 年 12 月发布。里面有 203 台仪器，分别照着 119 个厂商的一款商用产品建模，包括天平、热板、气相色谱、核磁等。Agent 用 `chemlab` 命令查仪器、设参数、等待、读数，像在实验台前一样按顺序操作。

每个容器都记着里面有什么、有多少、温度多高，加热会反应，敞口会蒸发，称量和熔点都按容器里的实际内容算。判分看的是实验室的状态，不是 Agent 自己的说法。

现成任务有 2,267 个，分六级，从操作一台仪器（L1）、排除故障（L3），到完整合成（L5）和整间实验室的实验（L6）。

## 适合场景

- 想评测大模型能不能按步骤做化学实验
- 做 Agent 强化学习，需要能自动判分的环境，仓库带训练代码
- 做实验室机器人，需要带物理仿真的实验室场景

## 限制和注意事项

- **全部是仿真，不能操作真实仪器。** 与泊菲莱（PerfectLight）设备的对接还在实机测试，对接代码没有发布
- 仪器行为按公开资料编写，没有用真机校准，不能拿结果代替真实实验
- 长实验仍然很难：作者训练后的 9B 模型在 504 个 L2、L3 任务上通过率从 62.1% 升到 91.5%，但从头做 L4 只有 11.6%，L5 为 0。这些是作者自测，训练好的模型没有放出
- MCP 目前只有列出、读取、写入、等待等通用命令，`chemlab run` 这类仪器专用操作要用命令行
- 机器人模式需要 NVIDIA 显卡、45 GB 磁盘和 Isaac Sim，作者只在 Linux 加 H200 上跑过
- 测试题是公开的，作者请大家不要拿标为测试的任务去训练
