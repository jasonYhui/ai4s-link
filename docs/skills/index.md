---
title: Skill
description: 科研用得上的第三方 Skill 索引，按场景分类、可搜索
aside: false
pageClass: page-wide
discuss: false
---

<PageHead kind="skills" />

<SkillDirectory />

<PageRules
  :rules="[
    { t: '能跑通', d: '不是概念，复制过去就能用，或按 README 能装起来。' },
    { t: '写清依赖', d: '需要什么模型能力、什么数据、什么许可证，一条不落。' },
    { t: '写明坑', d: '已知的失败情况必须写，不能只写优点。' },
    { t: '可核实', d: '给出仓库地址和许可证，写清核对日期。' }
  ]"
  footnote="许可证照 GitHub 的识别结果写；显示「非标准许可证」或「未标注许可证」的，商用前请自己看仓库里的说明。"
  :fields="['仓库地址', '一句话说明它做什么', '适合哪个学科或场景', '已知的坑']"
  submit="推荐一个 Skill"
  template="3-skill.yml"
/>
