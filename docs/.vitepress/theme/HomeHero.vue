<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { resources, topics } from './resources'
import { recentBreakthroughs } from './breakthroughs-recent'
import { articles } from './articles'
import { skillRepos } from './skills'
import { competitions } from './competitions'
import { conferences } from './conferences'
import { journals } from './journals'
import { resFilter } from './store'
import HomeEvents from './HomeEvents.vue'

/** 每个分类的一句说明与图标（24×24 线框，stroke 用 currentColor） */
const topicMeta: Record<string, { hint: string; icon: string }> = {
  '找文献': { hint: '检索入口、预印本、学科库', icon: 'M5 4h9l5 5v11H5zM14 4v5h5M8 13h8M8 16.5h6' },
  '找数据': { hint: '国家科学数据中心与开放数据', icon: 'M12 4c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3' },
  '找算力': { hint: '免费 GPU、Notebook、试算机时', icon: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4' },
  '找 token': { hint: '大模型 API 免费额度', icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9 9.5h6M12 9.5V16' },
  '找模型': { hint: '按学科整理的 AI4S 模型', icon: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5' },
  '找工具': { hint: '科研工具与开源项目', icon: 'M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-3-1-1-3z' }
}

const tiles = computed(() =>
  topics.map((t) => {
    const list = resources.filter((r) => r.topics.includes(t))
    return {
      topic: t as string,
      count: list.length,
      samples: [...list].sort((a, b) => b.heat - a.heat).slice(0, 3).map((r) => r.title.split(/[ ·(（]/)[0]),
      ...topicMeta[t]
    }
  })
)

const latestBreak = computed(() =>
  [...recentBreakthroughs].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)
)
const latestArticles = computed(() =>
  [...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)
)

/** 热门 Skill：每个分类取 star 最多的一个，再取前 4，避免一排全是同一类 */
const topSkills = computed(() => {
  const best = new Map<string, (typeof skillRepos)[number]>()
  for (const s of [...skillRepos].sort((a, b) => b.stars - a.stars)) if (!best.has(s.category)) best.set(s.category, s)
  return [...best.values()].slice(0, 4)
})
const wan = (n: number) => (n >= 10000 ? `${(n / 10000).toFixed(1)} 万` : n.toLocaleString('en-US'))

const lastVerified = computed(() =>
  resources.map((r) => r.verified).sort().at(-1) ?? ''
)

function jump(topic: string | null) {
  resFilter.topic = topic
  document.getElementById('all-resources')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/**
 * 全站搜索：输入时在搜索框下方分组显示资源、Skill、文章、突破、竞赛、会议、期刊的匹配结果。
 * 资源的匹配规则跟下方资源列表一致，回车仍然跳到完整的资源列表。
 */
const open = ref(false)
const box = ref<HTMLElement | null>(null)
const has = (kw: string, ...fields: (string | undefined)[]) => fields.join(' ').toLowerCase().includes(kw)

const found = computed(() => {
  const kw = resFilter.keyword.trim().toLowerCase()
  if (!kw) return null
  const res = resources
    .filter((r) => has(kw, r.title, r.desc, r.quota, r.source, r.category, r.topics.join(' '), r.char))
    .sort((a, b) => b.heat - a.heat)
  const sk = skillRepos
    .filter((s) => has(kw, s.name, s.repo, s.summary, s.covers.join(' '), s.category))
    .sort((a, b) => b.stars - a.stars)
  const ar = articles
    .filter((a) => has(kw, a.title, a.originalTitle, a.summary, a.category, a.authors))
    .sort((a, b) => b.date.localeCompare(a.date))
  const br = recentBreakthroughs
    .filter((b) => has(kw, b.title, b.titleEn, b.summary, b.category, b.journal))
    .sort((a, b) => b.date.localeCompare(a.date))
  const cp = competitions.filter((c) => has(kw, c.title, c.org, c.desc, c.category, c.tags.join(' ')))
  const cf = conferences.filter((c) => has(kw, c.abbr, c.name, c.field, c.location, c.note))
  const jr = journals
    .filter((j) => has(kw, j.name, j.abbr, j.publisher, j.field, j.desc))
    .sort((a, b) => (b.jif ?? -1) - (a.jif ?? -1))
  const groups = [
    { name: '资源', total: res.length, items: res.slice(0, 4).map((r) => ({ key: r.slug, title: r.title, sub: r.quota, href: `/resources/${r.slug}`, ext: false })), more: null },
    { name: 'Skill', total: sk.length, items: sk.slice(0, 4).map((s) => ({ key: s.slug, title: s.name, sub: s.summary, href: `/skills/${s.slug}`, ext: false })), more: { href: '/skills/', label: ' Skill 目录' } },
    { name: '文章', total: ar.length, items: ar.slice(0, 3).map((a) => ({ key: a.slug, title: a.title, sub: `${a.source} · ${a.date}`, href: a.originalUrl, ext: true })), more: { href: '/articles/', label: '文章页' } },
    { name: '突破', total: br.length, items: br.slice(0, 3).map((b) => ({ key: b.url, title: b.title, sub: `${b.journal} · ${b.date}`, href: b.url, ext: true })), more: { href: '/breakthroughs/', label: '突破页' } },
    // 竞赛的状态按日期变，搜索结果统一指到竞赛页，由那边分组显示
    { name: '竞赛', total: cp.length, items: cp.slice(0, 3).map((c) => ({ key: c.url, title: c.title, sub: `${c.org} · ${c.rolling ? '常年开放' : `${c.deadline} 截止`}`, href: '/competitions/', ext: false })), more: { href: '/competitions/', label: '竞赛页' } },
    { name: '会议', total: cf.length, items: cf.slice(0, 3).map((c) => ({ key: c.abbr + c.year, title: `${c.abbr} ${c.year}`, sub: `${c.ccf ? `CCF-${c.ccf} · ` : ''}${c.deadline ? `${c.deadline} 截稿` : '截稿日期未公布'}`, href: '/conferences/', ext: false })), more: { href: '/conferences/', label: '会议页' } },
    { name: '期刊', total: jr.length, items: jr.slice(0, 3).map((j) => ({ key: j.name, title: j.name, sub: [j.jif !== null ? `IF ${j.jif.toFixed(1)}` : '', j.cas ? `中科院 ${j.cas.zone} 区` : '', j.ccf ? `CCF-${j.ccf}` : ''].filter(Boolean).join(' · ') || j.publisher, href: '/journals/', ext: false })), more: { href: '/journals/', label: '期刊页' } }
  ].filter((g) => g.total)
  return { groups, resCount: res.length, total: res.length + sk.length + ar.length + br.length + cp.length + cf.length + jr.length }
})

function onSearch() {
  // 资源里没有匹配时留在结果面板，不把人带到一个空列表
  if (found.value && !found.value.resCount) { open.value = true; return }
  open.value = false
  resFilter.topic = null
  jump(null)
}

function onDocClick(e: MouseEvent) {
  if (box.value && !box.value.contains(e.target as Node)) open.value = false
}
onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))

function md(d: string) {
  const [, m, day] = d.split('-')
  return `${Number(m)} 月 ${Number(day)} 日`
}
</script>

<template>
  <section class="home">
    <div class="hh">
      <p class="hh-eyebrow">AI for Science · 交叉学科社区</p>
      <h1 class="hh-title"><span class="hh-l">科研用得上的<em>免费资源</em></span> <span class="hh-l">在这里一次找齐</span></h1>
      <p class="hh-lead">
        算力、数据、文献、模型 API 与工具，每一条都附官方链接、获取方式、限制和验证日期。没核实过的，我们宁可不写。
      </p>

      <div ref="box" class="hh-searchbox">
        <form class="hh-search" role="search" @submit.prevent="onSearch">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6" />
            <path d="M12.8 12.8 17 17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
          <input
            v-model="resFilter.keyword"
            type="search"
            aria-label="搜索资源、Skill、文章和突破"
            placeholder="搜一搜：GPU、arXiv、蛋白质、免费 API…"
            autocomplete="off"
            @focus="open = true"
            @input="open = true"
            @keydown.esc="open = false"
          />
          <button type="submit">搜索</button>
        </form>

        <div v-if="open && found" class="hq" role="region" aria-label="搜索结果">
          <p v-if="!found.total" class="hq-empty">没有找到「{{ resFilter.keyword.trim() }}」。换个关键词试试，比如学科名或工具名。</p>
          <div v-for="g in found.groups" :key="g.name" class="hq-group">
            <p class="hq-name">{{ g.name }}<span>{{ g.total }}</span></p>
            <a
              v-for="i in g.items"
              :key="i.key"
              class="hq-item"
              :href="i.href"
              :target="i.ext ? '_blank' : undefined"
              :rel="i.ext ? 'noopener' : undefined"
            >
              <span class="hq-title">{{ i.title }}<i v-if="i.ext" aria-hidden="true">↗</i></span>
              <span class="hq-sub">{{ i.sub }}</span>
            </a>
            <button v-if="g.name === '资源' && g.total > g.items.length" type="button" class="hq-more" @click="onSearch">
              看全部 {{ g.total }} 条资源 ↓
            </button>
            <a v-else-if="g.more && g.total > g.items.length" class="hq-more" :href="g.more.href">
              去{{ g.more.label }}看全部 {{ g.total }} 条 →
            </a>
          </div>
        </div>
      </div>

      <ul class="hh-stats">
        <li><b>{{ resources.length }}</b>条免费资源</li>
        <li><b>{{ recentBreakthroughs.length }}</b>项近一年突破</li>
        <li><b>{{ skillRepos.length }}</b>个科研 Skill</li>
        <li><b>{{ articles.length }}</b>篇精选文章</li>
        <li class="hh-stats-date">最近核验 {{ lastVerified }}</li>
      </ul>
    </div>

    <div class="ht">
      <button v-for="t in tiles" :key="t.topic" type="button" class="ht-tile" @click="jump(t.topic)">
        <span class="ht-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="t.icon" /></svg>
        </span>
        <span class="ht-head">
          <span class="ht-name">{{ t.topic }}</span>
          <span class="ht-count">{{ t.count }}</span>
        </span>
        <span class="ht-hint">{{ t.hint }}</span>
        <span class="ht-samples">{{ t.samples.join(' · ') }}</span>
      </button>
    </div>

    <HomeEvents />

    <div class="hf">
      <div class="hf-col">
        <div class="hf-head">
          <h2>最新突破</h2>
          <a href="/breakthroughs/">全部 {{ recentBreakthroughs.length }} 项 →</a>
        </div>
        <a v-for="b in latestBreak" :key="b.url" class="hf-item" :href="b.url" target="_blank" rel="noopener">
          <span class="hf-meta"><i :class="b.impact === '突破' ? 'is-hot' : ''">{{ b.impact }}</i>{{ b.category }} · {{ b.journal }} · {{ md(b.date) }}</span>
          <span class="hf-title">{{ b.title }}</span>
          <span class="hf-sum">{{ b.summary }}</span>
        </a>
      </div>
      <div class="hf-col">
        <div class="hf-head">
          <h2>近期文章</h2>
          <a href="/articles/">全部 {{ articles.length }} 篇 →</a>
        </div>
        <a v-for="a in latestArticles" :key="a.slug" class="hf-item" :href="a.originalUrl" target="_blank" rel="noopener">
          <span class="hf-meta"><i>{{ a.source }}</i>{{ a.category }} · {{ md(a.date) }}</span>
          <span class="hf-title">{{ a.title }}</span>
          <span class="hf-sum">{{ a.summary }}</span>
        </a>
      </div>
    </div>

    <div class="hs">
      <div class="hf-head">
        <h2>热门 Skill</h2>
        <a href="/skills/">全部 {{ skillRepos.length }} 个 →</a>
      </div>
      <div class="hs-grid">
        <a v-for="s in topSkills" :key="s.slug" class="hs-card" :href="`/skills/${s.slug}`">
          <img :src="`/logos/${s.slug}.png`" :alt="s.name" width="40" height="40" loading="lazy" />
          <span class="hs-name">{{ s.name }}</span>
          <span class="hs-desc">{{ s.summary }}</span>
          <span class="hs-meta">☆ {{ wan(s.stars) }} · {{ s.category }}</span>
        </a>
      </div>
    </div>

    <div id="all-resources" class="hr-head">
      <h2>全部资源</h2>
      <p>按用途筛选，或直接搜索。点开每一条可以看到申请步骤和踩过的坑。</p>
    </div>
  </section>
</template>
