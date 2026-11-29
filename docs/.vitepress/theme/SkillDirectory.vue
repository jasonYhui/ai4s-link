<script setup lang="ts">
import { computed, ref } from 'vue'
import { skillRepos } from './skills'

const CATEGORIES = ['全部', '全流程', '检索', '写作', '绘图', '校验', '交付'] as const
const activeCat = ref<string>('全部')
const keyword = ref('')

const list = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  return skillRepos
    .filter((s) => (activeCat.value === '全部' ? true : s.category === activeCat.value))
    .filter((s) =>
      !kw
        ? true
        : [s.name, s.repo, s.summary, s.covers.join(' '), s.category].join(' ').toLowerCase().includes(kw)
    )
    .sort((a, b) => b.stars - a.stars)
    .map((s) => ({
      ...s,
      starsText: s.stars >= 10000 ? `${(s.stars / 10000).toFixed(1)} 万` : s.stars.toLocaleString('en-US')
    }))
})

function count(cat: string) {
  return cat === '全部' ? skillRepos.length : skillRepos.filter((s) => s.category === cat).length
}
function starText(n: number) {
  return n >= 10000 ? `${(n / 10000).toFixed(1)} 万` : n.toLocaleString('en-US')
}
</script>

<template>
  <section class="skd" aria-label="Skill 目录">
    <header class="skd-head">
      <h1 class="skd-title">全部技能</h1>
      <p class="skd-sub">
        快速发现科研技能，让 AI 从通用走向专用 · 共
        <b>{{ skillRepos.length }}</b> 个技能库
      </p>
    </header>

    <div class="skd-bars">
      <div class="skd-tabs" role="tablist">
        <button
          v-for="c in CATEGORIES"
          :key="c"
          type="button"
          role="tab"
          class="skd-tab"
          :class="{ 'is-active': activeCat === c }"
          :aria-selected="activeCat === c"
          @click="activeCat = c"
        >
          {{ c }}<span class="skd-tab-count">{{ count(c) }}</span>
        </button>
      </div>
      <div class="skd-filters">
        <span class="skd-filter">所有来源：GitHub</span>
        <span class="skd-filter">按 star 排序</span>
      </div>
    </div>

    <label class="skd-search">
      <span class="skd-search-icon" aria-hidden="true">⌕</span>
      <input v-model="keyword" type="search" placeholder="搜索技能名称、描述或关键词…" />
    </label>

    <ul v-if="list.length" class="skd-list">
      <li v-for="s in list" :key="s.repo" class="skd-item">
        <a class="skd-link" :href="`https://github.com/${s.repo}`" target="_blank" rel="noopener">
          <img class="skd-icon" :src="`/logos/${s.slug}.png`" :alt="s.name" width="48" height="48" loading="lazy" />
          <div class="skd-main">
            <div class="skd-name-row">
              <strong class="skd-name">{{ s.name }}</strong>
              <span class="skd-verified" title="仓库已核实">✓</span>
              <span class="skd-chip">{{ s.category }}</span>
              <span class="skd-chip skd-chip--lic">{{ s.license }}</span>
            </div>
            <p class="skd-desc">{{ s.summary }}</p>
            <p class="skd-repo">{{ s.repo }}</p>
          </div>
          <div class="skd-meta">
            <span class="skd-meta-item" title="GitHub star">★ {{ s.starsText }}</span>
            <span class="skd-source">{{ s.source }}</span>
          </div>
        </a>
      </li>
    </ul>

    <p v-else class="skd-empty">没有匹配的技能，换个关键词试试。</p>

    <p class="skd-note">
      star 与许可证核对于 2026-11-29，只作量级参考。点任意一行跳到对应仓库。
    </p>
  </section>
</template>
