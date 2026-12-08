<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { conferences, conferenceFields, type Conference } from './conferences'

/**
 * 会议页。内容在 theme/conferences.ts。
 * 和竞赛页一样，状态和倒计时按日期算：构建时用构建当天，浏览器打开后换成访问当天（北京时间）。
 */
declare const __BUILD_DATE__: string

type Status = 'open' | 'closed' | 'tba' | 'past'

const today = ref(__BUILD_DATE__)
onMounted(() => {
  today.value = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10)
})

const repo = 'https://github.com/jasonYhui/ai4s-link'
const submitUrl = `${repo}/issues/new?template=6-conference.yml`
const days = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5)
const md = (d: string) => d.slice(5)

function statusOf(c: Conference): Status {
  if (c.end && today.value > c.end) return 'past'
  if (c.deadline && today.value <= c.deadline) return 'open'
  if (!c.deadline) return 'tba'
  return 'closed'
}

/** 倒计时那一行 */
function countdown(c: Conference, s: Status) {
  if (s === 'open') {
    const n = days(today.value, c.deadline)
    return { text: n === 0 ? '今天截稿' : `还剩 ${n} 天`, hot: n <= 14 }
  }
  if (s === 'closed') {
    if (!c.start) return { text: '已截稿', hot: false }
    if (today.value >= c.start) return { text: '正在召开', hot: true }
    return { text: `${days(today.value, c.start)} 天后开幕`, hot: false }
  }
  if (s === 'tba') return { text: '', hot: false }
  return { text: '已结束', hot: false }
}

function dateRange(c: Conference) {
  if (!c.start) return '会期未公布'
  if (!c.end || c.end === c.start) return c.start
  return c.start.slice(0, 4) === c.end.slice(0, 4) ? `${c.start} – ${md(c.end)}` : `${c.start} – ${c.end}`
}

const groupMeta: { key: Status; title: string; hint: string }[] = [
  { key: 'open', title: '征稿中', hint: '按截稿日期排序，快截稿的在前' },
  { key: 'closed', title: '已截稿，即将召开', hint: '按开幕日期排序' },
  { key: 'tba', title: '截稿日期待公布', hint: '本届截稿还没公布，按会期排序；查得到往届截止的会标为参考，查不到就不写' },
  { key: 'past', title: '已结束', hint: '等更新成下一届' }
]

const activeField = ref('全部')
const activeGrade = ref('全部')
const chemistryLabel = (grade: NonNullable<Conference['tsinghuaChemistry']>) => `清华化学 · ${grade}`
const gradeOptions = ['全部', 'CCF-A', 'CCF-B', 'CCF-C', '未列入 CCF',
  chemistryLabel('顶尖级国际会议'), chemistryLabel('A 类会议'), chemistryLabel('B 类会议')]
const ccfLabel = (c: Conference) => (c.ccf ? `CCF-${c.ccf}` : '未列入 CCF')

function matchesGrade(c: Conference, grade: string) {
  return grade === '全部' || ccfLabel(c) === grade ||
    (!!c.tsinghuaChemistry && chemistryLabel(c.tsinghuaChemistry) === grade)
}

const fieldCounts = computed(() => {
  const m: Record<string, number> = { 全部: conferences.length }
  for (const c of conferences) m[c.field] = (m[c.field] || 0) + 1
  return m
})
const visibleFields = computed(() => conferenceFields.filter((f) => fieldCounts.value[f]))
const gradeCounts = computed(() => {
  const inField = conferences.filter(c => activeField.value === '全部' || c.field === activeField.value)
  return Object.fromEntries(gradeOptions.map(g => [g, inField.filter(c => matchesGrade(c, g)).length]))
})

const groups = computed(() => {
  const list = conferences.filter(
    (c) =>
      (activeField.value === '全部' || c.field === activeField.value) &&
      matchesGrade(c, activeGrade.value)
  )
  const sorters: Record<Status, (a: Conference, b: Conference) => number> = {
    open: (a, b) => a.deadline.localeCompare(b.deadline),
    closed: (a, b) => (a.start || '9999').localeCompare(b.start || '9999'),
    // 没截稿日的按会期排，先开的在前
    tba: (a, b) => (a.start || '9999').localeCompare(b.start || '9999'),
    past: (a, b) => b.end.localeCompare(a.end)
  }
  return groupMeta
    .map((g) => ({ ...g, items: list.filter((c) => statusOf(c) === g.key).sort(sorters[g.key]) }))
    .filter((g) => g.items.length)
})

const openCount = computed(() => conferences.filter((c) => statusOf(c) === 'open').length)
const latest = computed(() => conferences.map((c) => c.verified).sort().at(-1) ?? '')
</script>

<template>
  <div class="col cf">
    <header class="ph">
      <p class="ph-eyebrow">会议</p>
      <h1 class="ph-title">AI 与交叉学科的学术会议</h1>
      <p class="ph-lead">按领域整理 AI 和各学科的学术会议：国内认可的分级、投稿截止、会期和地点。截稿倒计时按今天的日期自动计算，分级照抄官方目录，没列入的不标。</p>
      <ul class="ph-stats">
        <li><b>{{ conferences.length }}</b>个会议</li>
        <li v-if="conferences.length"><b>{{ openCount }}</b>个正在征稿</li>
        <li v-if="latest" class="ph-note">最近核对 {{ latest }}</li>
      </ul>
    </header>

    <div v-if="conferences.length" class="cf-filters">
      <div class="feed-tabs" role="tablist" aria-label="按领域筛选">
        <button
          v-for="f in visibleFields"
          :key="f"
          type="button"
          class="feed-tab"
          :class="{ 'is-active': activeField === f }"
          @click="activeField = f; activeGrade = '全部'"
        >
          {{ f }} <span class="feed-n">{{ fieldCounts[f] }}</span>
        </button>
      </div>
      <div class="cf-grades" role="group" aria-label="按分级筛选">
        <span class="cf-grades-k">分级</span>
        <button
          v-for="g in gradeOptions.filter((g) => gradeCounts[g])"
          :key="g"
          type="button"
          class="cf-chip"
          :class="{ 'is-active': activeGrade === g }"
          @click="activeGrade = g"
        >
          {{ g }}
        </button>
      </div>
    </div>

    <template v-for="g in groups" :key="g.key">
      <component :is="g.key === 'past' ? 'details' : 'section'" class="col-sec cp-group" :class="`is-${g.key}`">
        <component :is="g.key === 'past' ? 'summary' : 'div'" class="cp-head">
          <h2 class="col-h">{{ g.title }} <span class="cp-count">{{ g.items.length }}</span></h2>
          <span class="cp-hint">{{ g.hint }}</span>
        </component>
        <ul class="cf-list">
          <li v-for="c in g.items" :key="c.abbr + c.year" class="cf-row">
            <div class="cf-grade">
              <span v-if="c.ccf" class="cf-ccf" :class="`is-${c.ccf}`">CCF-{{ c.ccf }}</span>
              <span v-else-if="!c.tsinghuaChemistry && c.field !== '化学'" class="cf-ccf is-none">未列入 CCF</span>
              <span v-if="c.tsinghuaChemistry" class="cf-sub">{{ chemistryLabel(c.tsinghuaChemistry) }}</span>
              <span v-if="c.caai" class="cf-sub">CAAI-{{ c.caai }}</span>
              <span v-if="c.caa" class="cf-sub">CAA-{{ c.caa }}</span>
            </div>
            <div class="cf-main">
              <a class="cf-abbr" :href="c.url" target="_blank" rel="noopener">{{ c.abbr }} {{ c.year }} <span>↗</span></a>
              <p class="cf-name">{{ c.name }}</p>
              <p class="cf-meta">
                {{ c.field }}<template v-if="c.location"> · {{ c.location }}</template> · {{ c.kind === '论文' ? '全文评审' : '投摘要' }}
              </p>
              <p v-if="c.note" class="cf-note">{{ c.note }}</p>
            </div>
            <div class="cf-dl">
              <span class="cf-k">{{ c.kind === '论文' ? '投稿截止' : '摘要截止' }}</span>
              <template v-if="c.deadline">
                <b>{{ c.deadline }}</b>
                <span v-if="c.tz" class="cf-tz">{{ c.tz }}</span>
                <span v-if="c.abstract" class="cf-abs">摘要注册 <span class="cf-nw">{{ c.abstract }}</span></span>
              </template>
              <template v-else>
                <b class="is-muted">未公布</b>
                <span v-if="c.lastDeadline" class="cf-abs">上次截止 <span class="cf-nw">{{ c.lastDeadline }}</span></span>
              </template>
              <span class="cf-count" :class="{ 'is-hot': countdown(c, g.key).hot }">{{ countdown(c, g.key).text }}</span>
            </div>
            <div class="cf-when">
              <span class="cf-k">会期</span>
              <b :class="{ 'is-muted': !c.start }">{{ dateRange(c) }}</b>
              <span class="cf-date">核对 {{ c.verified }}</span>
            </div>
          </li>
        </ul>
      </component>
    </template>

    <div v-if="!conferences.length" class="col-sec col-empty">
      <p class="col-empty-t">还没有收录会议。</p>
    </div>

    <section class="col-sec">
      <h2 class="col-h">分级怎么看</h2>
      <ol class="col-rules">
        <li>
          <span class="col-n">1</span>
          <b>CCF 推荐目录（第七版）</b>
          <span>中国计算机学会 2026 年 3 月发布，分 A、B、C 三类，是国内计算机和人工智能方向评价会议论文最常用的依据。和 2022 年版相比，ICLR 新列为 A 类，IJCAI 从 A 类调为 B 类。</span>
        </li>
        <li>
          <span class="col-n">2</span>
          <b>CAAI 推荐目录（2024 年版）</b>
          <span>中国人工智能学会发布，分 A、B、C 三类，人工智能方向的部分单位会参考。同一个会议在两个目录里的等级可能不同，比如 IJCAI 在 CAAI 目录里仍是 A 类。</span>
        </li>
        <li>
          <span class="col-n">3</span>
          <b>生物信息方向另标 CAA</b>
          <span>中国自动化学会推荐会议目录设有生物信息学领域，ISMB、MICCAI、BIBM 列为 A 类，PSB 为 B 类，比 CCF 的等级高，这几个会议另外标出。</span>
        </li>
        <li>
          <span class="col-n">4</span>
          <b>清华大学化学学科目录（2023 年版）</b>
          <span>美国化学会年会、IUPAC 世界化学大会和材料研究学会春秋季会议列为顶尖级国际会议。国际催化大会（ICC）和国际有机合成大会（ICOS）列为 A 类会议，亚洲化学大会（ACC）列为 B 类会议。标签按会议系列标注。<a href="https://lib.tsinghua.edu.cn/resource/qh/guide/international_conference_2023.pdf#page=156">查看清华大学目录化学学科原文</a></span>
        </li>
        <li>
          <span class="col-n">5</span>
          <b>其他学科</b>
          <span>生命、物理、地学等学科在国内主要按期刊评价，没有全国通行的会议分级；科技部文件把「顶级学术会议」交给各单位学术委员会自己认定。中国科协的分级目录（T1–T3）也只评期刊。这些会议标「未列入 CCF」，只注明会议类型。</span>
        </li>
      </ol>
      <p class="col-footnote">AoE 指地球上最晚的时区（UTC−12），AoE 当天 23:59 截止，相当于北京时间次日 19:59。各单位认定口径不同，以本单位文件为准。</p>
    </section>

    <section class="col-submit">
      <div>
        <h2>发现日期变了，或者想推荐一个会议？</h2>
        <ul>
          <li>会议简称与届次</li>
          <li>官网</li>
          <li>投稿截止与时区</li>
          <li>会期与地点</li>
          <li>分级（附目录出处）</li>
        </ul>
      </div>
      <div class="col-actions">
        <a class="col-btn" :href="submitUrl" target="_blank" rel="noopener">推荐或更正会议</a>
        <a class="col-btn is-ghost" :href="`${repo}/discussions`" target="_blank" rel="noopener">去论坛聊聊</a>
      </div>
    </section>
  </div>
</template>
