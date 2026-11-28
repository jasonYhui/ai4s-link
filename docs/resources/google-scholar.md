---
title: Google Scholar
description: 覆盖全学科的跨库检索入口，靠被引次数判断一篇论文的分量。
category: 检索入口
thumbChar: 谷
logo: '/logos/google-scholar.png'
thumbTone: doc
access: free
quota: 免费使用
quotaNote: 不存全文，反爬严格
source: Google
verified: "2026-11-28"
officialUrl: https://scholar.google.com/
officialLabel: 打开官网
steps:
  - label: 打开
    text: 访问 <a href="https://scholar.google.com/" target="_blank" rel="noopener">scholar.google.com</a>，无需注册
  - label: 检索
    text: 搜关键词、篇名或作者；英文文献覆盖最全，中文建议换知网或百度学术
  - label: 看影响
    text: 点结果下方的「被引用 N 次」，按引用数判断这篇的分量
  - label: 取全文
    text: 点结果右侧的出版社链接或 [PDF]；没有免费版时走机构订阅或 Unpaywall
---

<ResourceHeader />

## 是什么

聚合出版社、机构仓储与预印本平台的题录，按相关度和被引次数排序。它不生产文献，只做索引，所以覆盖广、更新快，是大多数人查文献的第一站。

检索到题录后，拿不到全文就去 CORE 或 Unpaywall 找开放版本；需要批量元数据时改用 OpenAlex 的 API。

## 适合场景

- 只有一个模糊关键词时，用它先发散出一批相关论文
- 判断某篇论文在领域里的分量（被引数比任何单篇摘要都直观）
- 顺着「相关文章」和引用链，把某个方向摸清楚

## 限制与注意事项

- 只索引题录，多数情况要点进出版社页面才能看全文
- 中文文献覆盖明显弱于知网、百度学术
- 脚本批量访问会被拦截（反爬严格），做计量分析请改用 OpenAlex
