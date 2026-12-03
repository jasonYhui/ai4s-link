<script setup lang="ts">
import { computed, ref } from 'vue'
import { articles, articleCategories } from './articles'

const activeCat = ref('全部')
const keyword = ref('')

const list = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  return articles
    .filter((a) => (activeCat.value === '全部' ? true : a.category === activeCat.value))
    .filter((a) => (!kw ? true : (a.title + a.originalTitle + a.summary + a.authors).toLowerCase().includes(kw)))
    .sort((a, b) => b.date.localeCompare(a.date))
})

const visibleCategories = computed(() =>
  articleCategories.filter((c) => c === '全部' || (counts.value[c] || 0) > 0)
)

const counts = computed(() => {
  const m: Record<string, number> = { 全部: articles.length }
  for (const a of articles) m[a.category] = (m[a.category] || 0) + 1
  return m
})

/** 按日期分组，形成信息流 */
const grouped = computed(() => {
  const m = new Map<string, typeof articles>()
  for (const a of list.value) {
    const k = a.date
    if (!m.has(k)) m.set(k, [])
    m.get(k)!.push(a)
  }
  return Array.from(m.entries()).sort((x, y) => y[0].localeCompare(x[0]))
})

function fmt(d: string) {
  const [y, m, day] = d.split('-')
  return `${m} 月 ${day} 日`
}
</script>

<template>
  <section class="feed" aria-label="文章信息流">
    <div class="feed-bar">
      <div class="feed-tabs" role="tablist">
        <button
          v-for="c in visibleCategories"
          :key="c"
          type="button"
          class="feed-tab"
          :class="{ 'is-active': activeCat === c }"
          @click="activeCat = c"
        >
          {{ c }} <span v-if="counts[c]" class="feed-n">{{ counts[c] }}</span>
        </button>
      </div>
      <label class="feed-search">
        <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
          <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="1.6" />
          <path d="M13.5 13.5 18 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        </svg>
        <input v-model="keyword" type="search" placeholder="搜索标题、摘要或作者…" />
      </label>
    </div>

    <div v-for="[date, items] in grouped" :key="date" class="feed-day">
      <div class="feed-day-label"><span>{{ fmt(date) }}</span></div>
      <ul class="feed-list">
        <li v-for="a in items" :key="a.slug" class="feed-item">
          <a class="feed-card" :href="a.originalUrl" target="_blank" rel="noopener">
            <div v-if="a.image" class="feed-thumb">
              <img :src="a.image" :alt="a.title" loading="lazy" />
            </div>
            <div class="feed-body">
              <div class="feed-meta">
                <span class="feed-chip">{{ a.category }}</span>
                <span class="feed-src">{{ a.source }}</span>
              </div>
              <h3 class="feed-title">{{ a.title }}</h3>
              <p class="feed-en">{{ a.originalTitle }}</p>
              <p class="feed-sum">{{ a.summary }}</p>
              <p class="feed-foot">
                <span class="feed-authors">{{ a.authors }}</span>
                <span class="feed-link">原文 ↗</span>
              </p>
            </div>
          </a>
        </li>
      </ul>
    </div>

    <p v-if="!list.length" class="feed-empty">没有匹配的文章，换个分类或关键词试试。</p>
  </section>
</template>
