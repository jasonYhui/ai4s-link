---
title: NanaDraw
description: 从论文方法描述自动生成可编辑流程图，输出 draw.io 格式，可导出 SVG / PNG / PPT
category: 工具
thumbChar: 图
logo: '/logos/nanadraw.png'
thumbTone: work
access: free
quota: 粘贴方法描述一键生成流程图
quotaNote: 需登录使用，额度以站点为准
source: Shannon Science
verified: "2026-11-29"
officialUrl: https://shannon.science/nanadraw/
officialLabel: 打开 NanaDraw
steps:
  - label: 打开
    text: 访问 <a href="https://shannon.science/nanadraw/" target="_blank" rel="noopener">shannon.science/nanadraw</a>，建议用 Chrome
  - label: 登录
    text: 点右上角「登录」，按提示注册或登录后进入绘图页
  - label: 粘贴方法
    text: 把论文里「方法 / Method」段落粘进去，选一个风格参考
  - label: 选模式
    text: 草稿模式出草图、生成模式出高保真全景图、组装模式做元素级微调
  - label: 导出
    text: 在 draw.io 编辑器里改完，导出 SVG / PNG / PPT
---

<ResourceHeader />

## 是什么

NanaDraw 是一个把论文方法描述转成流程图的工具：粘贴 Method 段落，它自动解析出关键步骤与组件关系，直接生成 **draw.io 格式的可编辑图**，再导出 SVG / PNG / PPT。

官方给了三种模式：**草稿模式**快速出草图；**生成模式**出高保真全景图，可预览直接用；**组装模式**做元素级精细调整——对应「先看结构、再定风格、最后抠细节」的实际改图流程。

实现上由图片生成模型驱动（GitHub 仓库描述提到 Powered by Nano Banana），项目在 GitHub 的 Shannon4Science/NanaDraw 仓库里（TypeScript）。

## 适合场景

- 论文里的 Pipeline / Framework 图，先出结构再手工精修
- 基金申请、开题报告需要一张清晰的方法流程图
- 读别人的论文时，把方法转成图，理解得更快
- 组会与答辩 PPT 里要一张能改的示意图

## 限制与注意事项

- **需要登录**，网页版额度与收费规则页面未公开，以登录后的界面为准
- 生成的是**结构示意**，方法细节（参数、分支条件、模块名）必须逐条核对，AI 容易漏步骤或张冠李戴
- 官方推荐 Chrome，其他浏览器体验会打折
- 导出前建议在 draw.io 里把文字与箭头全部过一遍，避免出现不存在的模块
- GitHub 仓库协议标注为 NOASSERTION（非标准许可证），要商用或二次分发请先看仓库说明
