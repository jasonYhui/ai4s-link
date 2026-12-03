<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { skillRepos } from './skills'

type SortKey = 'all' | 'recent'
type ViewKey = 'list' | 'grid'

const sortBy = ref<SortKey>('all')
const keyword = ref('')
const view = ref<ViewKey>('list')

const category = ref<string>('全部分类')
const source = ref<string>('所有来源')

const CATEGORIES = ['全部分类', ...Array.from(new Set(skillRepos.map((s) => s.category)))]
const SOURCES = ['所有来源', 'GitHub', '其他来源']

/** 下拉菜单：一次只开一个 */
type MenuKey = 'source' | 'category' | null
const openMenu = ref<MenuKey>(null)
const rootEl = ref<HTMLElement | null>(null)

function toggleMenu(key: Exclude<MenuKey, null>) {
  openMenu.value = openMenu.value === key ? null : key
}
function pick(key: Exclude<MenuKey, null>, value: string) {
  if (key === 'source') source.value = value
  if (key === 'category') category.value = value
  openMenu.value = null
}
function onDocClick(e: MouseEvent) {
  if (rootEl.value && !rootEl.value.contains(e.target as Node)) openMenu.value = null
}
onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))

const list = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  let arr = skillRepos.filter((s) => (category.value === '全部分类' ? true : s.category === category.value))
  if (source.value === 'GitHub') arr = arr.filter((s) => s.source === 'GitHub')
  if (source.value === '其他来源') arr = arr.filter((s) => s.source !== 'GitHub')
  if (kw) {
    arr = arr.filter((s) =>
      [s.name, s.repo, s.summary, s.covers.join(' '), s.category].join(' ').toLowerCase().includes(kw)
    )
  }
  return [...arr]
    .sort((a, b) => (sortBy.value === 'recent' ? b.pushed.localeCompare(a.pushed) : b.stars - a.stars))
    .map((s) => ({
      ...s,
      starsText: s.stars >= 10000 ? `${(s.stars / 10000).toFixed(1)} 万` : s.stars.toLocaleString('en-US'),
      forksText: s.forks >= 10000 ? `${(s.forks / 10000).toFixed(1)} 万` : s.forks.toLocaleString('en-US')
    }))
})
</script>

<template>
  <section ref="rootEl" class="skh" aria-label="Skill 目录">
    <!-- 视觉上不显示标题，保留给屏幕阅读器与搜索引擎 -->
    <h1 class="skh-sr">全部技能</h1>

    <div class="skh-bar">
      <div class="skh-tabs" role="tablist">
        <button type="button" class="skh-tab" :class="{ 'is-active': sortBy === 'all' }" @click="sortBy = 'all'">
          全部
        </button>
        <button type="button" class="skh-tab" :class="{ 'is-active': sortBy === 'recent' }" @click="sortBy = 'recent'">
          最近更新
        </button>
      </div>

      <div class="skh-ctrl">
        <div class="skh-dd">
          <button type="button" class="skh-select" @click="toggleMenu('source')">
            {{ source }} <span class="skh-caret" />
          </button>
          <ul v-if="openMenu === 'source'" class="skh-menu">
            <li v-for="o in SOURCES" :key="o" :class="{ 'is-on': source === o }" @click="pick('source', o)">{{ o }}</li>
          </ul>
        </div>
        <div class="skh-dd">
          <button type="button" class="skh-select" @click="toggleMenu('category')">
            {{ category }} <span class="skh-caret" />
          </button>
          <ul v-if="openMenu === 'category'" class="skh-menu">
            <li v-for="o in CATEGORIES" :key="o" :class="{ 'is-on': category === o }" @click="pick('category', o)">{{ o }}</li>
          </ul>
        </div>
        <button type="button" class="skh-icon" aria-label="搜索" @click="($refs.searchInput as HTMLInputElement)?.focus()">
          <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
            <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="1.6" />
            <path d="M13.5 13.5 18 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
        </button>
        <div class="skh-view" role="group" aria-label="视图">
          <button type="button" :class="{ 'is-active': view === 'list' }" aria-label="列表视图" @click="view = 'list'">
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
              <circle cx="3.6" cy="5" r="1.1" fill="currentColor" />
              <circle cx="3.6" cy="10" r="1.1" fill="currentColor" />
              <circle cx="3.6" cy="15" r="1.1" fill="currentColor" />
              <path d="M7.2 5h9.2M7.2 10h9.2M7.2 15h9.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
          </button>
          <button type="button" :class="{ 'is-active': view === 'grid' }" aria-label="网格视图" @click="view = 'grid'">
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
              <rect x="3" y="3" width="6" height="6" rx="1" fill="none" stroke="currentColor" stroke-width="1.5" />
              <rect x="11" y="3" width="6" height="6" rx="1" fill="none" stroke="currentColor" stroke-width="1.5" />
              <rect x="3" y="11" width="6" height="6" rx="1" fill="none" stroke="currentColor" stroke-width="1.5" />
              <rect x="11" y="11" width="6" height="6" rx="1" fill="none" stroke="currentColor" stroke-width="1.5" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <label class="skh-search">
      <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
        <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="1.6" />
        <path d="M13.5 13.5 18 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
      </svg>
      <input ref="searchInput" v-model="keyword" type="search" placeholder="搜索技能名称、描述或关键词…" />
    </label>

    <ul v-if="list.length && view === 'list'" class="skh-list">
      <li v-for="s in list" :key="s.repo" class="skh-item">
        <a class="skh-row" :href="`https://github.com/${s.repo}`" target="_blank" rel="noopener">
          <img class="skh-ico" :src="`/logos/${s.slug}.png`" :alt="s.name" width="48" height="48" loading="lazy" />
          <div class="skh-body">
            <div class="skh-name-row">
              <span class="skh-name">{{ s.name }}</span>
              <span class="skh-check" title="仓库已核实">✓</span>
              <span class="skh-chip">{{ s.category }}</span>
              <span class="skh-chip skh-chip--lic">{{ s.license }}</span>
            </div>
            <p class="skh-desc">{{ s.summary }}</p>
          </div>
          <div class="skh-meta">
            <span class="skh-star" title="GitHub star">☆ {{ s.starsText }}</span>
            <span class="skh-fork" title="GitHub fork">⑂ {{ s.forksText }}</span>
            <span class="skh-src">{{ s.source }}</span>
          </div>
        </a>
      </li>
    </ul>

    <ul v-else-if="list.length" class="skh-grid">
      <li v-for="s in list" :key="s.repo" class="skh-card">
        <a :href="`https://github.com/${s.repo}`" target="_blank" rel="noopener">
          <img class="skh-ico" :src="`/logos/${s.slug}.png`" :alt="s.name" width="40" height="40" loading="lazy" />
          <div class="skh-name-row">
            <span class="skh-name">{{ s.name }}</span>
            <span class="skh-check">✓</span>
          </div>
          <span class="skh-chip">{{ s.category }}</span>
          <p class="skh-desc">{{ s.summary }}</p>
          <div class="skh-meta">
            <span class="skh-star">☆ {{ s.starsText }}</span>
            <span class="skh-src">{{ s.source }}</span>
          </div>
        </a>
      </li>
    </ul>

    <p v-else class="skh-empty">没有匹配的技能，换个筛选条件或关键词试试。</p>

    <p class="skh-note">
      star 与 fork 数为 2026-12-03 核对的量级参考；点任意一行跳到对应仓库。
    </p>
  </section>
</template>
