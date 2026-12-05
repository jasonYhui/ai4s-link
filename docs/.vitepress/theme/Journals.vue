<script setup lang="ts">
import { computed, ref } from 'vue'
import { journals, journalFields, jifEdition, type Journal } from './journals'

/**
 * 期刊页。内容在 theme/journals.ts。
 * 「全部」下按领域分组，组内按影响因子从高到低排；选了领域就只列这一组。
 */
const repo = 'https://github.com/jasonYhui/ai4s-link'
const submitUrl = `${repo}/issues/new?template=7-journal.yml`

const activeField = ref('全部')
const activeZone = ref('全部')
const activeFee = ref('全部')

// 中科院分区表只收 SCI 期刊，中文期刊单列一档
const zoneOptions = ['全部', '1 区', '2 区', '3 区', '4 区', '未进分区表', '中文期刊']
const zoneOf = (j: Journal) => (j.cas ? `${j.cas.zone} 区` : j.lang === '中文' ? '中文期刊' : '未进分区表')

/**
 * 不交钱能不能发：混合期刊走订阅方式不收费，钻石开放获取两头都免费，全开放获取一般必须付 APC；
 * 另收版面费、审稿费的（charge）算必须付费；中文订阅期刊没公布收不收费的，两边都不归。
 */
const feeOptions = ['全部', '可以免费发表', '必须付费']
function feeOf(j: Journal): '可以免费发表' | '必须付费' | '未公布' {
  if (j.charge) return '必须付费'
  if (j.access === '钻石开放获取' || j.access === '混合') return '可以免费发表'
  if (j.access === '全开放获取') return j.apc.startsWith('无') ? '可以免费发表' : '必须付费'
  return j.apc === '无' ? '可以免费发表' : '未公布'
}

const fieldCounts = computed(() => {
  const m: Record<string, number> = { 全部: journals.length }
  for (const j of journals) m[j.field] = (m[j.field] || 0) + 1
  return m
})
const visibleFields = computed(() => journalFields.filter((f) => fieldCounts.value[f]))

const filtered = computed(() =>
  journals.filter(
    (j) =>
      (activeField.value === '全部' || j.field === activeField.value) &&
      (activeZone.value === '全部' || zoneOf(j) === activeZone.value) &&
      (activeFee.value === '全部' || feeOf(j) === activeFee.value)
  )
)

const groups = computed(() =>
  journalFields
    .filter((f) => f !== '全部')
    .map((f) => ({
      field: f,
      items: filtered.value
        .filter((j) => j.field === f)
        .sort((a, b) => (b.jif ?? -1) - (a.jif ?? -1) || a.name.localeCompare(b.name))
    }))
    .filter((g) => g.items.length)
)

const sciCount = journals.filter((j) => j.wos.includes('SCIE') || j.wos.includes('SSCI')).length
const latest = journals.map((j) => j.verified).sort().at(-1) ?? ''

function accessText(j: Journal) {
  const unknown = j.apc === '官网未公布'
  if (j.access === '钻石开放获取') return '投稿和阅读都免费'
  if (j.access === '全开放获取') {
    if (j.apc.startsWith('无')) return j.apc === '无' ? '不收费' : j.apc
    return unknown ? '必须付 APC，金额官网未公布' : `必须付 APC ${j.apc}`
  }
  if (j.access === '混合') {
    const oa = unknown ? '开放获取费用官网未公布' : `选开放获取付 ${j.apc}`
    return j.charge ? oa : `订阅方式不收费；${oa}`
  }
  return j.apc === '无' ? '发表不收费' : unknown ? '费用官网未公布' : j.apc
}
</script>

<template>
  <div class="col cf jr">
    <header class="ph">
      <p class="ph-eyebrow">期刊</p>
      <h1 class="ph-title">AI for Science 常投的期刊</h1>
      <p class="ph-lead">按学科挑出常发 AI 交叉研究的期刊，列出影响因子、SCI 收录、中科院分区和国内学会的推荐等级，以及投稿时关心的开放获取费用、能不能先发预印本、要不要公开代码。数值都注明了版本，以官方为准。</p>
      <ul class="ph-stats">
        <li><b>{{ journals.length }}</b>本期刊</li>
        <li><b>{{ sciCount }}</b>本被 SCIE / SSCI 收录</li>
        <li v-if="latest" class="ph-note">最近核对 {{ latest }}</li>
      </ul>
    </header>

    <div class="cf-filters">
      <div class="feed-tabs" role="tablist" aria-label="按学科筛选">
        <button
          v-for="f in visibleFields"
          :key="f"
          type="button"
          class="feed-tab"
          :class="{ 'is-active': activeField === f }"
          @click="activeField = f"
        >
          {{ f }} <span class="feed-n">{{ fieldCounts[f] }}</span>
        </button>
      </div>
      <div class="cf-grades" role="group" aria-label="按中科院分区筛选">
        <span class="cf-grades-k">中科院分区</span>
        <button
          v-for="z in zoneOptions"
          :key="z"
          type="button"
          class="cf-chip"
          :class="{ 'is-active': activeZone === z }"
          @click="activeZone = z"
        >
          {{ z }}
        </button>
      </div>
      <div class="cf-grades" role="group" aria-label="按发表费用筛选">
        <span class="cf-grades-k">发表费用</span>
        <button
          v-for="o in feeOptions"
          :key="o"
          type="button"
          class="cf-chip"
          :class="{ 'is-active': activeFee === o }"
          @click="activeFee = o"
        >
          {{ o }}
        </button>
      </div>
    </div>

    <section v-for="g in groups" :key="g.field" class="col-sec cp-group">
      <div class="cp-head">
        <h2 class="col-h">{{ g.field }} <span class="cp-count">{{ g.items.length }}</span></h2>
      </div>
      <ul class="cf-list">
        <li v-for="j in g.items" :key="j.name" class="cf-row jr-row">
          <div class="cf-grade jr-grade">
            <span class="jr-if" :class="{ 'is-none': j.jif === null }">
              <small>IF</small>{{ j.jif === null ? '—' : j.jif.toFixed(1) }}
            </span>
            <span v-if="j.cas" class="cf-ccf" :class="`is-z${j.cas.zone}`">
              中科院 {{ j.cas.zone }} 区<template v-if="j.cas.top"> Top</template>
            </span>
            <span v-else class="cf-ccf is-none">{{ j.lang === '中文' ? '中文期刊' : '未进分区表' }}</span>
            <span class="jr-tags">
              <span v-for="w in j.wos" :key="w" class="cf-sub">{{ w }}</span>
              <span v-if="j.ccf" class="cf-sub">CCF-{{ j.ccf }}</span>
              <span v-if="j.caai" class="cf-sub">CAAI-{{ j.caai }}</span>
              <span v-if="j.caa" class="cf-sub">CAA-{{ j.caa }}</span>
              <span v-if="j.cast" class="cf-sub">科协 {{ j.cast }}</span>
            </span>
          </div>
          <div class="cf-main">
            <a class="cf-abbr" :href="j.url" target="_blank" rel="noopener">{{ j.name }} <span>↗</span></a>
            <p class="cf-meta">
              <template v-if="j.abbr">{{ j.abbr }} · </template>{{ j.publisher }}<template v-if="j.cas"> · 中科院大类：{{ j.cas.cat }}</template>
            </p>
            <p class="cf-name">{{ j.desc }}</p>
            <p v-if="j.note" class="cf-note">{{ j.note }}</p>
          </div>
          <div class="cf-dl">
            <span class="cf-k">发表方式</span>
            <b>{{ j.access }}</b>
            <span v-if="!(j.access === '订阅' && j.charge && j.apc === '官网未公布')" :class="{ 'jr-free': feeOf(j) === '可以免费发表' }">{{ accessText(j) }}</span>
            <span v-if="j.charge" class="jr-charge">{{ j.charge }}</span>
          </div>
          <div class="cf-when">
            <span class="cf-k">预印本 / 代码</span>
            <span><b class="jr-small">预印本</b> {{ j.preprint }}</span>
            <span><b class="jr-small">代码数据</b> {{ j.code }}</span>
            <span class="cf-date">核对 {{ j.verified }}</span>
          </div>
        </li>
      </ul>
    </section>

    <div v-if="!groups.length" class="col-sec col-empty">
      <p class="col-empty-t">没有符合条件的期刊，换个筛选条件试试。</p>
    </div>

    <section class="col-sec">
      <h2 class="col-h">这些指标怎么看</h2>
      <ol class="col-rules">
        <li>
          <span class="col-n">1</span>
          <b>影响因子与 SCI 收录</b>
          <span>影响因子（IF）是科睿唯安 {{ jifEdition.released }}发布的 {{ jifEdition.year }} 年度数值，每年 6 月更新。SCIE、SSCI、AHCI、ESCI 是 Web of Science 的收录库，国内常说的「SCI 期刊」一般指 SCIE；ESCI 期刊也有影响因子，但多数单位不按 SCI 认定。</span>
        </li>
        <li>
          <span class="col-n">2</span>
          <b>中科院分区（2025 年版）</b>
          <span>中科院文献情报中心 2025 年 3 月发布的期刊分区表升级版，这里只列大类分区和是否 Top。文献情报中心 2026 年 3 月宣布不再更新分区表，2025 年版就是最后一版，一些高校已规定 2025、2026 年的论文仍按这一版认定。之后出现的「新锐分区」由另一家机构发布，不是中科院的分区。</span>
        </li>
        <li>
          <span class="col-n">3</span>
          <b>学会推荐目录</b>
          <span>CCF 是中国计算机学会推荐目录第七版（2026 年），CAAI 是中国人工智能学会推荐目录（2024 年），CAA 是中国自动化学会推荐期刊目录（2024 年，分 A+、A、B、C）。这几份目录主要覆盖计算机、人工智能和自动化方向，其他学科的期刊大多不在里面。</span>
        </li>
        <li>
          <span class="col-n">4</span>
          <b>中国科协分级目录</b>
          <span>中国科协的高质量科技期刊分级目录按领域分别评 T1–T3，同一本期刊在不同领域的等级可能不同，所以英文期刊不标；中文期刊没有影响因子和中科院分区，标了它在计算领域目录里的等级。</span>
        </li>
      </ol>
      <p class="col-footnote">发表方式里，「混合」指订阅期刊另设开放获取选项：不选就不用付费；「全开放获取」必须付文章处理费（APC）；「钻石开放获取」投稿和阅读都免费。费用照各期刊或出版社官网写，不含税，常有地区减免。各单位认定口径不同，以本单位文件为准。</p>
    </section>

    <section class="col-submit">
      <div>
        <h2>数据变了，或者想推荐一本期刊？</h2>
        <ul>
          <li>期刊名和官网</li>
          <li>它发表了哪些 AI 交叉研究</li>
          <li>要更正的指标和出处</li>
        </ul>
      </div>
      <div class="col-actions">
        <a class="col-btn" :href="submitUrl" target="_blank" rel="noopener">推荐或更正期刊</a>
        <a class="col-btn is-ghost" :href="`${repo}/discussions`" target="_blank" rel="noopener">去论坛聊聊</a>
      </div>
    </section>
  </div>
</template>
