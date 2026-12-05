<script setup lang="ts">
import { computed, ref, toRef, watch } from 'vue'
import { resources, topics } from './resources'
import { resFilter } from './store'

/** 当前选中的筛选标签（任务维度）；null 表示「全部」 */
const active = toRef(resFilter, 'topic')

/** 搜索关键词；空串表示不筛选 */
const keyword = toRef(resFilter, 'keyword')

/** 排序档：default 为数据原顺序，new 按上线日期，hot 按热度权重 */
type SortKey = 'default' | 'new' | 'hot'
const sort = ref<SortKey>('default')

const sorts = [
  { key: 'new' as const, label: '最新' },
  { key: 'hot' as const, label: '最热' }
]

/** 再点一次已选中的档，回到默认顺序 */
function toggleSort(key: SortKey) {
  sort.value = sort.value === key ? 'default' : key
}

const tabs = computed(() => [
  { key: null as string | null, label: '全部', count: resources.length },
  ...topics
    .map((t) => ({
      key: t as string | null,
      label: t,
      // 一条资源可以同时属于多个标签，所以各标签计数相加会大于「全部」
      count: resources.filter((r) => r.topics.includes(t)).length
    }))
    // 空分类不显示，避免点进去是一片空白；「全部」始终保留
    .filter((t) => t.count > 0)
])

/** 关键词在标题、定位、额度、提供方、分类、标签里匹配，忽略大小写与首尾空格 */
const visible = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  const list = resources.filter((r) => {
    if (active.value !== null && !r.topics.includes(active.value)) return false
    if (!kw) return true
    return [r.title, r.desc, r.quota, r.source, r.category, r.topics.join(' '), r.char]
      .join(' ')
      .toLowerCase()
      .includes(kw)
  })

  if (sort.value === 'new') {
    // 同一天上线的按热度兜底，避免顺序随机
    return [...list].sort((a, b) => b.added.localeCompare(a.added) || b.heat - a.heat)
  }
  if (sort.value === 'hot') {
    return [...list].sort((a, b) => b.heat - a.heat)
  }
  return list
})

/** 只有额度类资源（算力、token）才说「领取」，文献库、工具这类说「使用」更贴切 */
const claimable = (r: { topics: string[] }) => r.topics.some((t) => t === '找算力' || t === '找 token')

/** 一次只显示一屏，避免首页拉得太长（手机上 100 多条要滑很久）；筛选或排序变了就回到第一屏 */
const PAGE = 12
const limit = ref(PAGE)
watch([active, keyword, sort], () => { limit.value = PAGE })
const shown = computed(() => visible.value.slice(0, limit.value))
const rest = computed(() => visible.value.length - shown.value.length)
</script>

<template>
  <div class="res-search">
    <svg class="res-search-icon" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6" />
      <path d="M12.8 12.8 17 17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
    </svg>
    <input
      v-model="keyword"
      type="search"
      class="res-search-input"
      aria-label="搜索资源"
      placeholder="搜索资源，如「算力」「arXiv」"
      autocomplete="off"
    />
    <button
      v-if="keyword"
      type="button"
      class="res-search-clear"
      aria-label="清空搜索"
      @click="keyword = ''"
    >×</button>
  </div>

  <nav class="res-tabs" aria-label="资源筛选">
    <button
      v-for="t in tabs"
      :key="t.label"
      type="button"
      class="res-tab"
      :class="{ 'is-active': active === t.key }"
      :aria-pressed="active === t.key"
      @click="active = t.key"
    >
      {{ t.label }}
      <span class="res-tab-count">{{ t.count }}</span>
    </button>

    <span class="res-sort" role="group" aria-label="排序">
      <button
        v-for="s in sorts"
        :key="s.key"
        type="button"
        class="res-sort-btn"
        :class="{ 'is-active': sort === s.key }"
        :aria-pressed="sort === s.key"
        @click="toggleSort(s.key)"
      >
        {{ s.label }}
      </button>
    </span>
  </nav>

  <div v-if="visible.length" class="rlist">
    <a v-for="r in shown" :key="r.slug" class="ritem" :href="`/resources/${r.slug}`">
      <div class="rthumb" :class="r.logo ? 'rthumb--logo' : `rthumb--${r.tone}`">
        <img v-if="r.logo" :src="r.logo" :alt="r.title" loading="lazy" />
        <template v-else>{{ r.char }}</template>
      </div>
      <div class="rmain">
        <div class="rtitle">
          <span class="rtag">{{ r.category }}</span>
          <span v-if="r.access === 'paid'" class="rtag rtag--paid">需订阅</span>
          <span v-else-if="r.access === 'mixed'" class="rtag rtag--mixed">部分免费</span>
          {{ r.title }}
        </div>
        <div class="rquota">{{ r.quota }}</div>
        <p class="rdesc">{{ r.desc }}</p>
        <div class="rfoot">
          <span>{{ r.source }}</span><i>·</i><span>验证 {{ r.verified }}</span>
          <span class="rbtn" :class="{ 'rbtn--plain': r.access === 'paid' }">
            {{ r.cta || (r.access === 'free' ? (claimable(r) ? '免费领取 ›' : '免费使用 ›') : r.access === 'mixed' ? '查看入口 ›' : r.access === 'sub' ? '查看价格 ›' : '查看官网 ›') }}
          </span>
        </div>
      </div>
    </a>
  </div>

  <div v-if="rest > 0" class="rmore">
    <button type="button" class="rmore-btn" @click="limit += PAGE">再看 {{ Math.min(PAGE, rest) }} 条</button>
    <button type="button" class="rmore-all" @click="limit = visible.length">显示全部 {{ visible.length }} 条</button>
  </div>

  <p v-else-if="!visible.length" class="rlist-empty">
    没有匹配「{{ keyword.trim() }}」的资源。换个关键词，或切到「全部」再看看。
  </p>
</template>
