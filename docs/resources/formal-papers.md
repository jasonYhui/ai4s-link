---
title: Formal Papers
description: Google DeepMind 开源的论文形式化合集，用 AI 把数学与计算机论文翻成 Lean 4 并配共享库 PaperLib。
category: 工具
thumbChar: F
logo: ''
thumbTone: work
access: free
quota: 开源 · Apache-2.0 · Lean 4
quotaNote: 1081 star
source: Google DeepMind
verified: "2026-12-07"
officialUrl: https://github.com/google-deepmind/formal-papers
officialLabel: 打开 GitHub
steps:
  - label: 装工具
    text: 准备 git（2.25 及以上）、curl，并用 <a href="https://github.com/leanprover/elan" target="_blank" rel="noopener">elan</a> 安装 Lean 工具链
  - label: 取论文
    text: 到按发表年份或年代分片的 <code>formal-papers-&lt;年份&gt;</code> 仓库，用 <code>git sparse-checkout set</code> 只取目标论文目录，例如 <code>arxiv/2407.14091</code>
  - label: 编译
    text: 进入论文目录，运行 <code>lake exe cache get</code> 下载预编译缓存，再 <code>lake build</code>
  - label: 查公理
    text: 运行 <code>lake exe axioms --root Papers</code>，确认这篇依赖了哪些 megatheorem 公理
---

<ResourceHeader />

## 是什么

Formal Papers 是 Google DeepMind 在 GitHub 上开放的一批 Lean 4 形式化成果，把已发表的数学与计算机科学论文翻译成能被 Lean 内核检查的代码，并配有共享库 PaperLib，收纳各篇论文用到、但 Mathlib 等上游库里还没有的定义和定理。主仓库 <code>formal-papers</code> 只放 PaperLib，具体论文按发表年份或年代分在 <code>formal-papers-&lt;年份&gt;</code> 等仓库里。仓库创建于 2026-12-04，代码和文档为 Apache-2.0。

## 适合场景

- 想看某篇论文有没有现成的 Lean 形式化，从中找可复用的定义和引理
- 做形式化时先在 PaperLib 里检索已有内容，避免重复造轮子（仓库带 <code>scripts/search_paper_lib.py</code>）
- 研究 AI 自动形式化的产出质量和常见偏差

## 限制与注意事项

- README 明确写着「Expect Mistakes」：形式化由 AI 系统自主生成。Lean 内核检查的是证明，定义和定理陈述仍可能误述、过度简化或特化原文，使用前要逐条核对
- 带 <code>megatheorem</code> 标记的声明靠私有公理支撑、没有被证明；用 <code>lake exe axioms</code> 或 <code>#print axioms</code> 查每篇的公理依赖。陈述写错的话，证明检查发现不了
- 各篇目录里的形式化说明记录了翻译中遇到的差异，官方说明这不代表原论文有错
- 只收录许可宽松的论文（如 CC BY、CC0、MIT、Apache-2.0、公有领域），不含付费墙文章，也不重新分发论文本身
- 论文有多个版本时，形式化的可能不是最新版
- 需要装 Lean 工具链；官方是实验性研究产物，且声明「不是 Google 官方支持的产品」
