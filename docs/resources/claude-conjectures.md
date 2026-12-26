---
title: Claude Conjectures
description: Anthropic 公开的生物学猜想目录，由 AI 智能体从公共基因组和蛋白数据里找出，附证据和后续实验建议，可以拿来找课题。
category: 学科库
thumbChar: C
logo: ''
thumbTone: work
access: free
quota: 免费浏览 · 资助不接受中国机构
quotaNote: 绝大多数猜想未经实验验证
source: Anthropic
verified: "2026-12-26"
officialUrl: https://conjectures.claude.com
officialLabel: 打开目录
steps:
  - label: 浏览目录
    text: 打开 <a href="https://conjectures.claude.com" target="_blank" rel="noopener">conjectures.claude.com</a>，按主题挑感兴趣的猜想，每条都写了具体主张、证据、为什么重要和后续研究建议
  - label: 核对证据
    text: 每条猜想的数据包列有公共数据库的登录号，先用原始数据自己复核一遍，再查文献确认没有人做过
  - label: 做实验
    text: 任何人都可以研究目录里的猜想，不需要申请资助
  - label: 申请资助（限符合条件的机构）
    text: 先读<a href="https://conjectures.claude.com/grant-terms" target="_blank" rel="noopener">资助条款</a>确认资格，再在猜想页面填申请表，每条猜想单独申请，还要机构授权人签字
---

<ResourceHeader />

## 是什么

Claude Conjectures 是 Anthropic 2026-12-17 公开的生物学猜想目录。他们让大量 Claude 智能体在公开的基因组、转录组和蛋白结构数据里找反常现象，再由自家科学家筛选、追问，整理成一条条可以检验的猜想。配套论文提到目录有 270 条，内容涉及非标准遗传密码、天然基因编辑工具、RNA 剪接、鲨鱼嗅觉受体等。

一起放出的还有蛋白结构比对工具 [VIA-align](https://github.com/anthropics/via-align)（Apache-2.0），以及宏基因组数据库 mgdb 的公开版，后者以 Claude 连接器的形式提供。

## 适合场景

- 做分子生物学、微生物或基因组学，想找还没人验证过的课题
- 想看 AI 智能体提出的科学猜想是什么质量，证据怎么组织
- 在符合条件的机构工作，想申请经费去验证其中一条

## 资助计划

总额最高 1 亿美元。每个入选项目给机构 12 万美元现金（其中最多 2 万美元可作间接费用），所在地区受支持的另给 10 万美元 Claude 额度。没有固定截止日期，2027 年 1 月开始评审，每条猜想只资助一个项目。获资助者要在六个月内公开分享结果，包括阴性结果。

## 限制和注意事项

- **中国的机构不能申请资助。** 条款 2.4 规定，机构所在地、实验地点在中国，或申请书里列名的人是中国的法定居民，都不符合条件；俄罗斯、伊朗、缅甸等地同样排除。目录本身可以免费浏览
- 只有 4 条有 Anthropic 自己实验室的初步证据，其余都没有实验验证。官方也说明，有些会被证伪，有些可能早有科学家知道
- 资助只给大学、医院、非营利研究机构，营利公司和个人不行；学生和博士后要导师同意
- 申请人要通过所在机构加入 Claude Team 或 Enterprise 计划。生命科学验证计划（Life Sciences Verification Program）只是建议加入，不是必须
- 申请材料不保密，不要写未公开的发现或患者信息。Claude 额度发放一年后过期，没有现金价值
- 猜想、筛选和验证都来自 Anthropic 一家，目录也在推广它自己的模型，判断时要考虑这一点
