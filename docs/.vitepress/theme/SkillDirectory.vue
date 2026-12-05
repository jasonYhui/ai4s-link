<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { licenseLabel, skillCategories, skillRepos } from './skills'
import { skillsChecked } from './skills-meta'

type SortKey = 'all' | 'recent'
type ViewKey = 'list' | 'grid'

const sortBy = ref<SortKey>('all')
const keyword = ref('')
const view = ref<ViewKey>('list')

const category = ref<string>('全部分类')
const source = ref<string>('所有来源')

const SOURCES = ['所有来源', 'GitHub', '其他来源']

function countOf(c: string) {
  return skillRepos.filter((s) => s.category === c).length
}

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

/** 一次显示一屏，其余点「再看」展开；筛选、搜索、排序变了就回到第一屏 */
const PAGE = 24
const limit = ref(PAGE)
watch([category, source, keyword, sortBy], () => { limit.value = PAGE })
const shown = computed(() => list.value.slice(0, limit.value))
const rest = computed(() => list.value.length - shown.value.length)
</script>

<template>
  <section ref="rootEl" class="skh" aria-label="Skill 目录">
    <div class="skh-bar">
      <div class="skh-ctrl">
        <button
          type="button"
          class="skh-select"
          :title="'排序：' + (sortBy === 'all' ? '按 star' : '按最近更新')"
          @click="sortBy = sortBy === 'all' ? 'recent' : 'all'"
        >
          {{ sortBy === 'all' ? '按 star 排序' : '按最近更新' }}
        </button>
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
            {{ category === '全部分类' ? '所有场景分类' : category }}
            <span class="skh-caret" :class="{ 'is-open': openMenu === 'category' }" />
          </button>
          <div v-if="openMenu === 'category'" class="skh-radio-panel">
            <div class="skh-radio-head" @click="pick('category', '全部分类')">
              <span class="skh-radio-dot is-on" />
              <b>{{ category === '全部分类' ? '所有场景分类' : '全部分类' }}</b>
              <span class="skh-radio-n">{{ skillRepos.length }}</span>
            </div>
            <ul class="skh-radio-list">
              <li
                v-for="o in skillCategories"
                :key="o"
                :class="{ 'is-on': category === o }"
                @click="pick('category', o)"
              >
                <span class="skh-radio-dot" :class="{ 'is-on': category === o }" />
                <span class="skh-radio-label">{{ o }}</span>
                <span class="skh-radio-n">{{ countOf(o) }}</span>
              </li>
            </ul>
          </div>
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
      <input ref="searchInput" v-model="keyword" type="search" placeholder="搜索 Skill 名称、描述或关键词…" />
    </label>

    <ul v-if="list.length && view === 'list'" class="skh-list">
      <li v-for="s in shown" :key="s.repo" class="skh-item">
        <a class="skh-row" :href="`/skills/${s.slug}`">
          <img class="skh-ico" :src="`/logos/${s.slug}.png`" :alt="s.name" width="48" height="48" loading="lazy" />
          <div class="skh-body">
            <div class="skh-name-row">
              <span class="skh-name">{{ s.name }}</span>
              <span class="skh-chip">{{ s.category }}</span>
              <span class="skh-chip skh-chip--lic">{{ licenseLabel(s.license) }}</span>
            </div>
            <p class="skh-desc">{{ s.summary }}</p>
          </div>
          <div class="skh-meta">
            <span class="skh-star" title="GitHub star">☆ {{ s.starsText }}</span>
            <span class="skh-fork" title="GitHub fork">Fork {{ s.forksText }}</span>
            <span class="skh-src">{{ s.source }}</span>
          </div>
        </a>
      </li>
    </ul>

    <ul v-else-if="list.length" class="skh-grid">
      <li v-for="s in shown" :key="s.repo" class="skh-card">
        <a :href="`/skills/${s.slug}`">
          <img class="skh-ico" :src="`/logos/${s.slug}.png`" :alt="s.name" width="40" height="40" loading="lazy" />
          <div class="skh-name-row">
            <span class="skh-name">{{ s.name }}</span>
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

    <p v-else class="skh-empty">该分类下暂时没有 Skill，换个分类或关键词试试。</p>

    <div v-if="rest > 0" class="rmore">
      <button type="button" class="rmore-btn" @click="limit += PAGE">再看 {{ Math.min(PAGE, rest) }} 个</button>
      <button type="button" class="rmore-all" @click="limit = list.length">显示全部 {{ list.length }} 个</button>
    </div>

    <p class="skh-note">
      star 与 fork 数为 {{ skillsChecked }} 核对的量级参考；点任意一行看简介和安装方法。
    </p>
  </section>
</template>
