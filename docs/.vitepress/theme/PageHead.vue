<script setup lang="ts">
import { computed } from 'vue'
import { skillCategories, skillRepos } from './skills'
import { articles } from './articles'
import { breakthroughs } from './breakthroughs'
import { recentBreakthroughs } from './breakthroughs-recent'

/**
 * 列表页统一页头：Skill / 文章 / 突破 三页共用，和首页 hero 同一套视觉。
 * 用法：在 markdown 里写 <PageHead kind="skills" />，数字自动从数据文件里算。
 */
// 其他页面也可以不传 kind，直接写文字：<PageHead eyebrow="…" title="…" lead="…" note="…" />
const props = defineProps<{ kind?: 'skills' | 'articles' | 'breakthroughs'; eyebrow?: string; title?: string; lead?: string; note?: string }>()

const latest = (dates: string[]) => [...dates].sort().at(-1) ?? ''

const head = computed(() => {
  if (!props.kind) {
    return { eyebrow: props.eyebrow ?? '', title: props.title ?? '', lead: props.lead ?? '', stats: [] as { n: number; t: string }[], note: props.note ?? '' }
  }
  if (props.kind === 'skills') {
    return {
      eyebrow: 'Skill 目录',
      title: '装上就能用的科研 Skill',
      lead: '第三方 Agent Skill 的中文索引：每个都写清它能做什么、怎么装、用什么许可证。按场景筛选，或直接搜索。',
      stats: [
        { n: skillRepos.length, t: '个 Skill' },
        { n: skillCategories.filter((c) => skillRepos.some((s) => s.category === c)).length, t: '个场景分类' }
      ],
      note: ''
    }
  }
  if (props.kind === 'articles') {
    return {
      eyebrow: '文章',
      title: '值得读的 AI4S 论文与长文',
      lead: '近期论文和深度文章的中文译述：标题、摘要译成中文，点开直达原文。只做索引，不转载全文。',
      stats: [{ n: articles.length, t: '篇文章' }],
      note: `最近更新 ${latest(articles.map((a) => a.date))}`
    }
  }
  return {
    eyebrow: '突破',
    title: '近一年的 AI4S 突破',
    lead: '只收把某个科研环节的能力边界推过去的进展，每条附期刊出处和中文摘要。榜单涨点、发布会一律不收。',
    stats: [
      { n: recentBreakthroughs.length, t: '项近一年进展' },
      { n: breakthroughs.length, t: '条经典里程碑' }
    ],
    note: `最近更新 ${latest(recentBreakthroughs.map((b) => b.date))}`
  }
})
</script>

<template>
  <header class="ph">
    <p class="ph-eyebrow">{{ head.eyebrow }}</p>
    <h1 class="ph-title">{{ head.title }}</h1>
    <p class="ph-lead">{{ head.lead }}</p>
    <ul class="ph-stats">
      <li v-for="s in head.stats" :key="s.t"><b>{{ s.n }}</b>{{ s.t }}</li>
      <li v-if="head.note" class="ph-note">{{ head.note }}</li>
    </ul>
  </header>
</template>
