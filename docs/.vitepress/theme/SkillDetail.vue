<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { skillRepos } from './skills'

const { frontmatter } = useData()
const s = computed(() => skillRepos.find((x) => x.slug === frontmatter.value.skill))

const starsText = computed(() => {
  const n = s.value?.stars ?? 0
  return n >= 10000 ? `${(n / 10000).toFixed(1)} 万` : n.toLocaleString('en-US')
})
const forksText = computed(() => {
  const n = s.value?.forks ?? 0
  return n >= 10000 ? `${(n / 10000).toFixed(1)} 万` : n.toLocaleString('en-US')
})
</script>

<template>
  <div v-if="s" class="skd-page">
    <nav class="skdp-crumb" aria-label="面包屑">
      <a href="/skills/">技能</a>
      <span>›</span>
      <em>{{ s.name }}</em>
    </nav>

    <header class="skdp-head">
      <img class="skdp-ico" :src="`/logos/${s.slug}.png`" :alt="s.name" width="72" height="72" />
      <div class="skdp-info">
        <h1 class="skdp-name">{{ s.name }}</h1>
        <p class="skdp-repo">@{{ s.repo }}</p>
        <div class="skdp-chips">
          <span class="skdp-chip">{{ s.category }}</span>
          <span class="skdp-chip skdp-chip--dash">{{ s.license }}</span>
          <span class="skdp-chip">{{ s.source }}</span>
        </div>
        <div class="skdp-meta">
          <span>★ {{ starsText }}</span>
          <span>⑂ {{ forksText }}</span>
          <span>最近推送 {{ s.pushed }}</span>
          <span>核对 2026-12-03</span>
        </div>
      </div>
    </header>

    <div class="skdp-actions">
      <a class="skdp-btn skdp-btn--primary" :href="`https://github.com/${s.repo}`" target="_blank" rel="noopener">
        打开 GitHub 仓库 ↗
      </a>
      <a class="skdp-btn" href="/skills/">← 返回全部技能</a>
    </div>

    <section class="skdp-block">
      <h2>简介</h2>
      <p>{{ s.summary }}</p>
    </section>

    <section v-if="s.covers && s.covers.length" class="skdp-block">
      <h2>覆盖范围</h2>
      <ul>
        <li v-for="c in s.covers" :key="c">{{ c }}</li>
      </ul>
    </section>

    <section v-if="s.excerpt" class="skdp-block">
      <h2>官方说明</h2>
      <blockquote>{{ s.excerpt }}</blockquote>
      <p class="skdp-src">
        以上为仓库 README 的中文转述，原文见
        <a :href="`https://github.com/${s.repo}`" target="_blank" rel="noopener">{{ s.repo }}</a>。
      </p>
    </section>

    <section v-else-if="(s as any).descEn" class="skdp-block">
      <h2>仓库原始简介</h2>
      <blockquote class="skdp-en">{{ (s as any).descEn }}</blockquote>
      <p class="skdp-src">
        该条目尚未做中文精读，以上为仓库英文简介原文，未翻译以免失真；完整说明见
        <a :href="`https://github.com/${s.repo}`" target="_blank" rel="noopener">{{ s.repo }}</a>。
      </p>
    </section>

    <section class="skdp-block">
      <h2>怎么用</h2>
      <ol>
        <li>打开仓库，按 README 的安装段落操作（多数支持 <code>npx skills</code> 或 Claude Code 插件市场）。</li>
        <li>在 Agent 里按技能名或触发词调用；不同客户端的安装位置不一样，以 README 为准。</li>
        <li>先跑仓库给的最小示例，确认环境正常，再接到自己的工作流里。</li>
      </ol>
    </section>

    <section v-if="s.caveat" class="skdp-block">
      <h2>注意</h2>
      <p class="skdp-caveat">{{ s.caveat }}</p>
    </section>
  </div>
</template>
