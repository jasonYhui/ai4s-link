---
title: ToolUniverse
description: 哈佛 Zitnik 实验室开源的科学工具平台，把 2,700 多个模型、数据库、API 和软件包统一成大模型能调用的工具。
category: 工具
thumbChar: T
logo: ''
thumbTone: work
access: free
quota: 开源 · Apache-2.0 · 2,700+ 工具
quotaNote: 1854 star
source: 哈佛医学院 Zitnik 实验室
verified: "2026-12-09"
officialUrl: https://aiscientist.tools
officialLabel: 打开官网
steps:
  - label: 接入 Agent
    text: 在 MCP 配置里加一个 <code>tooluniverse</code> 服务器，命令写 <code>uvx tooluniverse</code>；Claude Code 可以直接 <code>claude plugin marketplace add mims-harvard/ToolUniverse</code> 再 <code>claude plugin install tooluniverse@tooluniverse</code>
  - label: 或装 Python SDK
    text: 先装 <a href="https://docs.astral.sh/uv/" target="_blank" rel="noopener">uv</a>，再 <code>uv pip install tooluniverse</code>（需要 Python 3.10 及以上）；本地模型、化学信息学等工具要装扩展，如 <code>tooluniverse[all]</code>
  - label: 配密钥
    text: 部分工具调用的上游服务需要自己的 API 密钥，按官网 <a href="https://aiscientist.tools/setup.md" target="_blank" rel="noopener">setup.md</a> 配置；运行 <code>tooluniverse-doctor</code> 查缺哪些扩展
---

<ResourceHeader />

## 是什么

ToolUniverse 是哈佛医学院 Marinka Zitnik 实验室开源的平台，用统一的 AI-工具交互协议，把 2,700 多个机器学习模型、数据集、API 和科学软件包包装成大模型能发现、能调用的工具，用来搭建「AI 科学家」系统。它自带 MCP 服务器，可以接入 Claude、Gemini、Qwen 等模型的客户端；工具多时可以开「精简模式」，只暴露四五个检索工具，省掉大部分上下文。论文 2026-12-07 发表于 Nature Methods（[ToolUniverse: an open platform for democratizing AI scientists](https://www.nature.com/articles/s41592-026-03412-3)），代码为 Apache-2.0。

## 适合场景

- 让 Claude Code、Gemini CLI 等 Agent 直接查 UniProt、openFDA、Open Targets 这类生物医学数据库和工具
- 搭建自己的科研智能体时，不想逐个对接上游 API
- 把多个工具串成固定的分析流程，例如靶点发现、药物信息检索

## 限制与注意事项

- 「2,700+」按工具名计数，论文里写明底层对应 454 个上游 API 或服务、167 个软件包（2026 年 7 月快照）
- 论文对应 v1.3.1（已在 Zenodo 存档），PyPI 上已更新到 1.6 版本，用法以 GitHub 仓库为准
- 官方不建议用系统自带的 <code>pip</code>：新版 macOS 上会报 externally-managed-environment，推荐用 uv
- 软件本身免费，但部分上游服务要自己申请 API 密钥；调用工具时参数会发给对应的数据提供方，其他内容留在本地
- 工具结果的质量取决于上游数据库和模型，不能替代研究者自己的判断
