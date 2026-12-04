<script setup lang="ts">
import { computed, ref } from 'vue'
import { breakthroughs } from './breakthroughs'
import { recentBreakthroughs, recentCategories } from './breakthroughs-recent'

const activeCat = ref('全部')
const window_ = ref<'30' | '90' | '365'>('365')

const TODAY = new Date()

function daysAgo(d: string) {
  return Math.floor((TODAY.getTime() - new Date(d).getTime()) / 86400000)
}
function agoLabel(d: string) {
  const n = daysAgo(d)
  if (n <= 0) return '今天'
  if (n === 1) return '昨天'
  if (n < 30) return `${n} 天前`
  if (n < 365) return `${Math.floor(n / 30)} 个月前`
  return `${Math.floor(n / 365)} 年前`
}
function monthLabel(d: string) {
  const [y, m] = d.split('-')
  return `${y} 年 ${Number(m)} 月`
}

const recent = computed(() => {
  const limit = Number(window_.value)
  return recentBreakthroughs
    .filter((b) => daysAgo(b.date) <= limit)
    .filter((b) => (activeCat.value === '全部' ? true : b.category === activeCat.value))
    .sort((a, b) => b.date.localeCompare(a.date))
})

/** 按月分组 */
const grouped = computed(() => {
  const m = new Map<string, typeof recentBreakthroughs>()
  for (const b of recent.value) {
    const k = b.date.slice(0, 7)
    if (!m.has(k)) m.set(k, [])
    m.get(k)!.push(b)
  }
  return Array.from(m.entries()).sort((x, y) => y[0].localeCompare(x[0]))
})

const counts = computed(() => {
  const m: Record<string, number> = {}
  for (const b of recentBreakthroughs) m[b.category] = (m[b.category] || 0) + 1
  return m
})

const lastUpdated = computed(() => recentBreakthroughs.map((b) => b.date).sort().pop() ?? '')
const thisMonth = computed(() => {
  const now = '2026-12'
  return recentBreakthroughs.filter((b) => b.date.startsWith(now)).length
})

const classics = computed(() => [...breakthroughs].sort((a, b) => b.date.localeCompare(a.date)))
</script>

<template>
  <section class="bt" aria-label="AI4S 突破">
    <header class="bt-head">
      <div>
        <h2 class="bt-title">近一年突破</h2>
        <p class="bt-sub">
          只看 2025 年 12 月以来的进展 · 共 {{ recentBreakthroughs.length }} 条 · 本月新增 {{ thisMonth }} 条
          <span class="bt-updated">最后更新 {{ lastUpdated }}</span>
        </p>
      </div>
    </header>

    <div class="bt-bar">
      <div class="bt-tabs">
        <button
          v-for="c in recentCategories.filter((c) => c === '全部' || counts[c])"
          :key="c"
          type="button"
          class="bt-tab"
          :class="{ 'is-active': activeCat === c }"
          @click="activeCat = c"
        >
          {{ c }} <span v-if="counts[c]" class="bt-n">{{ counts[c] }}</span>
        </button>
      </div>
      <div class="bt-window">
        <button v-for="w in [{ k: '30', t: '近 30 天' }, { k: '90', t: '近 90 天' }, { k: '365', t: '近一年' }]"
                :key="w.k" type="button" class="bt-win" :class="{ 'is-active': window_ === w.k }"
                @click="window_ = w.k as '30' | '90' | '365'">{{ w.t }}</button>
      </div>
    </div>

    <div v-for="[month, items] in grouped" :key="month" class="bt-month">
      <div class="bt-month-label"><span>{{ monthLabel(month + '-01') }}</span></div>
      <ul class="bt-list">
        <li v-for="b in items" :key="b.url" class="bt-item">
          <a class="bt-card" :href="b.url" target="_blank" rel="noopener">
            <div class="bt-date">
              <b>{{ b.date.slice(8) }}</b>
              <em>{{ agoLabel(b.date) }}</em>
            </div>
            <div class="bt-body">
              <div class="bt-meta">
                <span class="bt-lvl" :class="b.impact === '突破' ? 'is-break' : 'is-progress'">{{ b.impact }}</span>
                <span class="bt-cat">{{ b.category }}</span>
                <span class="bt-journal">{{ b.journal }}</span>
              </div>
              <h3 class="bt-item-title">{{ b.title }}</h3>
              <p class="bt-en">{{ b.titleEn }}</p>
              <p class="bt-sum">{{ b.summary }}</p>
            </div>
          </a>
        </li>
      </ul>
    </div>

    <p v-if="!recent.length" class="bt-empty">这个筛选条件下没有条目，放宽时间范围试试。</p>

    <details class="bt-classic">
      <summary>经典里程碑（2020–2025，{{ classics.length }} 条）</summary>
      <p class="bt-classic-note">
        这段时间的方法奠基性进展，作为背景保留。它们不是「近一年」，所以默认折叠。
      </p>
      <ul class="bt-clist">
        <li v-for="c in classics" :key="c.title" class="bt-citem">
          <span class="bt-cdate">{{ c.date }}</span>
          <div>
            <b>{{ c.title }}</b>
            <p>{{ c.summary }}</p>
            <a v-if="c.link" :href="c.link" target="_blank" rel="noopener">出处 ↗</a>
          </div>
        </li>
      </ul>
    </details>
  </section>
</template>
