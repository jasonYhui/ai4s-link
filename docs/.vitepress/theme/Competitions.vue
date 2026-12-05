<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { competitions, competitionCategories, recurringCompetitions, type Competition } from './competitions'

/**
 * 竞赛页。内容在 theme/competitions.ts。
 * 状态按日期自动算：构建时先用构建当天的日期渲染，页面在浏览器里打开后换成访问当天的日期，
 * 所以就算很久没有重新构建，报名中 / 已截止的分组也是对的。
 */
declare const __BUILD_DATE__: string

type Status = 'open' | 'soon' | 'rolling' | 'closed'

const today = ref(__BUILD_DATE__)
onMounted(() => {
  // 按北京时间取日期
  today.value = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10)
})

const repo = 'https://github.com/jasonYhui/ai4s-link'
const submitUrl = `${repo}/issues/new?template=5-competition.yml`
const host = (u: string) => u.replace(/^https?:\/\//, '').replace(/\/.*$/, '')
const days = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5)

function statusOf(c: Competition): Status {
  if (c.rolling) return 'rolling'
  if (c.opens && today.value < c.opens) return 'soon'
  if (c.deadline && today.value > c.deadline) return 'closed'
  return 'open'
}

/** 卡片上那一行日期说明 */
function when(c: Competition, s: Status) {
  if (s === 'rolling') return { text: '常年开放，随时可以提交', hot: false }
  if (s === 'soon') return { text: `${c.opens} 开放${c.deadline ? `，${c.deadline} 截止` : ''}`, hot: false }
  if (s === 'closed') return { text: `已于 ${c.deadline} 截止`, hot: false }
  if (!c.deadline) return { text: '正在开放，截止日期见官网', hot: false }
  const n = days(today.value, c.deadline)
  if (n === 0) return { text: `今天截止（${c.deadline}）`, hot: true }
  return { text: `${c.deadline} 截止，还剩 ${n} 天`, hot: n <= 14 }
}

const groupMeta: { key: Status; title: string; hint: string }[] = [
  { key: 'open', title: '报名中', hint: '按截止日期排序，快截止的在前' },
  { key: 'soon', title: '即将开放', hint: '已公布日期、还没开始报名' },
  { key: 'rolling', title: '常年开放', hint: '持续进行的评测和挑战，随时可以参加' },
  { key: 'closed', title: '已截止', hint: '保留一段时间，方便等下一届' }
]

const activeCat = ref('全部')
const counts = computed(() => {
  const all = [...competitions, ...recurringCompetitions]
  const m: Record<string, number> = { 全部: all.length }
  for (const c of all) m[c.category] = (m[c.category] || 0) + 1
  return m
})
const recurring = computed(() =>
  recurringCompetitions.filter((c) => activeCat.value === '全部' || c.category === activeCat.value)
)
const visibleCats = computed(() => competitionCategories.filter((c) => counts.value[c]))

const groups = computed(() => {
  const list = competitions.filter((c) => activeCat.value === '全部' || c.category === activeCat.value)
  const sorters: Record<Status, (a: Competition, b: Competition) => number> = {
    open: (a, b) => (a.deadline || '9999').localeCompare(b.deadline || '9999'),
    soon: (a, b) => a.opens.localeCompare(b.opens),
    rolling: (a, b) => a.title.localeCompare(b.title, 'zh'),
    closed: (a, b) => b.deadline.localeCompare(a.deadline)
  }
  return groupMeta
    .map((g) => ({ ...g, items: list.filter((c) => statusOf(c) === g.key).sort(sorters[g.key]) }))
    .filter((g) => g.items.length)
})

const openCount = computed(() => competitions.filter((c) => ['open', 'rolling'].includes(statusOf(c))).length)
const latest = computed(() => competitions.map((c) => c.verified).sort().at(-1) ?? '')

const rules = [
  { t: '赛题是科学问题', d: '要用 AI 或计算去解生命、材料、地球、数学、人文等领域的具体问题。泛泛的图像、文本比赛不收。' },
  { t: '日期以官网为准', d: '报名和提交截止都在官方页面核对过；只在群里流传、说不清截止日的不收。' },
  { t: '报名免费', d: '报名要交钱的不收。主办方提供算力、奖金是加分项，但不是门槛。' },
  { t: '写清参赛资格', d: '是否限学生、限地区、能否组队，有限制就写出来。' }
]
const fields = ['竞赛名称与届次', '主办方', '学科与赛题', '报名开始和截止日期', '参赛资格', '奖金与费用', '官方链接']
</script>

<template>
  <div class="col cp">
    <header class="ph">
      <p class="ph-eyebrow">竞赛</p>
      <h1 class="ph-title">用 AI 解科学问题的竞赛与挑战赛</h1>
      <p class="ph-lead">
        蛋白结构预测、分子鉴定、天气预报、数学难题、古卷识读……这里按学科收集正在进行和即将开始的竞赛、挑战赛与社区评测。
        每条都写明截止日期、参赛资格和奖金，页面按今天的日期自动分组，过了截止日的会自己沉到底部。
      </p>
      <ul class="ph-stats">
        <li><b>{{ competitions.length }}</b>项竞赛</li>
        <li v-if="competitions.length"><b>{{ openCount }}</b>项现在可以参加</li>
        <li v-if="latest" class="ph-note">最近核对 {{ latest }}</li>
        <li v-else class="ph-note">栏目刚开，等第一条投稿</li>
      </ul>
    </header>

    <div v-if="visibleCats.length > 2" class="feed-tabs cp-tabs" role="tablist" aria-label="按学科筛选">
      <button
        v-for="c in visibleCats"
        :key="c"
        type="button"
        class="feed-tab"
        :class="{ 'is-active': activeCat === c }"
        @click="activeCat = c"
      >
        {{ c }} <span class="feed-n">{{ counts[c] }}</span>
      </button>
    </div>

    <template v-for="g in groups" :key="g.key">
      <component :is="g.key === 'closed' ? 'details' : 'section'" class="col-sec cp-group" :class="`is-${g.key}`">
        <component :is="g.key === 'closed' ? 'summary' : 'div'" class="cp-head">
          <h2 class="col-h">{{ g.title }} <span class="cp-count">{{ g.items.length }}</span></h2>
          <span class="cp-hint">{{ g.hint }}</span>
        </component>
        <div class="col-list">
          <article v-for="c in g.items" :key="c.title" class="col-card cp-card">
            <div class="col-top">
              <h3>{{ c.title }}</h3>
            </div>
            <p class="col-org">{{ c.org }} · {{ c.category }}</p>
            <p class="cp-when" :class="{ 'is-hot': when(c, g.key).hot }">{{ when(c, g.key).text }}</p>
            <p class="col-desc">{{ c.desc }}</p>
            <div v-if="c.tags.length" class="cp-tags">
              <span v-for="t in c.tags" :key="t" class="col-tag">{{ t }}</span>
            </div>
            <dl class="col-facts">
              <template v-for="f in c.facts" :key="f.k">
                <dt>{{ f.k }}</dt>
                <dd>{{ f.v }}</dd>
              </template>
            </dl>
            <p v-if="c.note" class="col-note"><b>注意</b>{{ c.note }}</p>
            <div class="col-foot">
              <a class="col-link" :href="c.url" target="_blank" rel="noopener">打开官网 <span>{{ host(c.url) }}</span> ↗</a>
              <span class="col-date">核对 {{ c.verified }}</span>
            </div>
          </article>
        </div>
      </component>
    </template>

    <section v-if="recurring.length" class="col-sec cp-group">
      <div class="cp-head">
        <h2 class="col-h">每年都办的竞赛 <span class="cp-count">{{ recurring.length }}</span></h2>
        <span class="cp-hint">下一届还没公布日期，先记下上一届的时间，方便提前准备</span>
      </div>
      <ul class="cp-rec">
        <li v-for="c in recurring" :key="c.title">
          <div class="cp-rec-main">
            <a class="cp-rec-t" :href="c.url" target="_blank" rel="noopener">{{ c.title }} ↗</a>
            <p class="cp-rec-org">{{ c.org }} · {{ c.category }}</p>
            <p class="cp-rec-d">{{ c.desc }}</p>
          </div>
          <dl class="cp-rec-meta">
            <dt>{{ c.lastYear }} 年</dt>
            <dd>{{ c.lastSchedule }}</dd>
            <dt>参赛</dt>
            <dd>{{ c.brief }}</dd>
          </dl>
        </li>
      </ul>
    </section>

    <div v-if="!competitions.length" class="col-sec col-empty">
      <p class="col-empty-t">还没有收录竞赛。</p>
      <p>这个栏目宁可空着，也不放没核实过的内容。你知道符合下面标准的竞赛，欢迎成为第一个投稿的人。</p>
      <a class="col-btn" :href="submitUrl" target="_blank" rel="noopener">推荐一个竞赛</a>
    </div>

    <section class="col-sec">
      <h2 class="col-h">收录标准</h2>
      <ol class="col-rules">
        <li v-for="(r, n) in rules" :key="r.t">
          <span class="col-n">{{ n + 1 }}</span>
          <b>{{ r.t }}</b>
          <span>{{ r.d }}</span>
        </li>
      </ol>
      <p class="col-footnote">截止时间以官网为准，很多国际竞赛按 UTC 计时，换成北京时间要加 8 小时；临近截止请再去官网确认一次。</p>
    </section>

    <section class="col-submit">
      <div>
        <h2>投稿时请写清这几项</h2>
        <ul>
          <li v-for="f in fields" :key="f">{{ f }}</li>
        </ul>
      </div>
      <div class="col-actions">
        <a class="col-btn" :href="submitUrl" target="_blank" rel="noopener">推荐一个竞赛</a>
        <a class="col-btn is-ghost" :href="`${repo}/discussions`" target="_blank" rel="noopener">找队友、聊赛题</a>
      </div>
    </section>
  </div>
</template>
