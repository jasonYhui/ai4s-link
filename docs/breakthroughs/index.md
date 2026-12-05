---
title: 突破
description: AI4S 近一年重要突破，按学科与时间筛选，每条附期刊出处与中文摘要
aside: false
pageClass: page-wide
discuss: false
---

<PageHead kind="breakthroughs" />

<BreakthroughTimeline />

<PageRules
  title="收录口径"
  :rules="[
    { t: '把能力边界推过去', d: '某个科研环节从「做不了」到「能做」，或从「一个月」到「一天」。' },
    { t: '有可核对的出处', d: '期刊论文页、机构公告或正式发布；只有预印本的会标出来。' },
    { t: '别人能用', d: '开源、开放 API，或至少方法写得能复现。' },
    { t: '来源与更新', d: '主要看 Nature Machine Intelligence、Nature Computational Science、Nature、Science、PNAS；arXiv 只作线索。每月巡检一次，顶部显示数据截止日期。' }
  ]"
  footnote="模型榜单涨点、产品发布会、纯评论与展望，一律不收。「突破」和「重要进展」是本站的判断，看它改变了哪个科研环节，不看引用数。"
  :fields="['论文或公告链接', '它推进了哪个科研环节', '代码或 API 是否公开']"
  submit="推荐一项进展"
  template="4-article.yml"
/>
