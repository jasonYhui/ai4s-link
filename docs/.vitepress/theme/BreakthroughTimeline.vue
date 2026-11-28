<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { breakthroughs } from './breakthroughs'

/** 时间线容器，用于观察条目是否进入视口 */
const root = ref<HTMLElement | null>(null)
let io: IntersectionObserver | undefined

const span = computed(() => {
  const years = breakthroughs.map((b) => b.date.slice(0, 4))
  return `${years[years.length - 1]}–${years[0]}`
})
const latest = computed(() => breakthroughs[0].date)

onMounted(() => {
  // 尊重系统的「减少动态效果」设置：不做入场动画
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.value?.querySelectorAll('.bt-item').forEach((el) => el.classList.add('is-in'))
    return
  }
  io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          io?.unobserve(e.target)
        }
      })
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.1 }
  )
  root.value?.querySelectorAll('.bt-item').forEach((el) => io!.observe(el))
})

onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <section ref="root" class="bt" aria-label="AI4S 重大突破时间线">
    <header class="bt-head">
      <h2 class="bt-title">AI4S 重大突破时间线</h2>
      <p class="bt-sub">从 2020 年 AlphaFold 2 到 2025 年 AlphaEvolve，按时间倒序排列。每条都能点开原文。</p>
      <div class="bt-stats">
        <span class="bt-stat"><b>{{ breakthroughs.length }}</b> 条突破</span>
        <span class="bt-sep">·</span>
        <span class="bt-stat">时间跨度 <b>{{ span }}</b></span>
        <span class="bt-sep">·</span>
        <span class="bt-stat">最近一条 <b>{{ latest }}</b></span>
      </div>
    </header>

    <ol class="bt-list">
      <li v-for="(b, i) in breakthroughs" :key="b.date + b.title" class="bt-item" :class="{ 'is-latest': i === 0 }">
        <span class="bt-year" aria-hidden="true">{{ b.date.slice(0, 4) }}</span>
        <span class="bt-dot" aria-hidden="true">
          <span v-if="i === 0" class="bt-pulse" />
        </span>

        <article class="bt-card">
          <div class="bt-card-top">
            <time class="bt-date">{{ b.date }}</time>
            <span v-if="i === 0" class="bt-badge">最新</span>
            <span class="bt-org">{{ b.org }}</span>
          </div>
          <h3 class="bt-card-title">{{ b.title }}</h3>
          <p class="bt-card-summary">{{ b.summary }}</p>
          <div class="bt-card-foot">
            <span class="bt-tags">
              <span v-for="t in b.tags" :key="t" class="bt-tag">{{ t }}</span>
            </span>
            <a class="bt-source" :href="b.sourceUrl" target="_blank" rel="noopener">
              {{ b.sourceLabel }} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </li>
    </ol>
  </section>
</template>
