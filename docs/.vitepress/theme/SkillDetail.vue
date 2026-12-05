<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { licenseLabel, skillRepos } from './skills'
import { skillsChecked } from './skills-meta'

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

/** 发给 AI 的安装提示词 */
const installPrompt = computed(() => {
  const repo = s.value?.repo ?? ''
  const name = s.value?.name ?? ''
  return `请帮我安装这个 Agent Skill：${name}
仓库地址：https://github.com/${repo}

请按以下步骤操作，遇到问题把报错原文给我：
1. 先读仓库的 README 和 SKILL.md，确认它的安装方式和运行依赖；
2. 按文档把它装到当前环境的 skills 目录（Claude Code / Codex / Cursor 的路径不同，以文档为准）；
3. 装完用仓库给的最小示例跑一次，把输出结果贴给我；
4. 告诉我它实际能做什么、有哪些限制。`
})

const copied = ref(false)
async function copyPrompt() {
  try {
    await navigator.clipboard.writeText(installPrompt.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div v-if="s" class="skd-page">
    <nav class="skdp-crumb" aria-label="面包屑">
      <a href="/skills/">Skill</a>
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
          <span class="skdp-chip skdp-chip--dash">{{ licenseLabel(s.license) }}</span>
          <span class="skdp-chip">{{ s.source }}</span>
        </div>
        <div class="skdp-meta">
          <span>★ {{ starsText }}</span>
          <span>Fork {{ forksText }}</span>
          <span>最近推送 {{ s.pushed }}</span>
          <span>核对 {{ skillsChecked }}</span>
        </div>
      </div>
    </header>

    <div class="skdp-actions">
      <a class="skdp-btn skdp-btn--primary" :href="`https://github.com/${s.repo}`" target="_blank" rel="noopener">
        打开 GitHub 仓库 ↗
      </a>
      <a class="skdp-btn" href="/skills/">← 返回全部 Skill</a>
    </div>

    <!-- 1. 简介 -->
    <section class="skdp-block">
      <h2>简介</h2>
      <p class="skdp-desc-zh">{{ s.summary }}</p>
      <details v-if="(s as any).descEn" class="skdp-origin">
        <summary>英文原文</summary>
        <p class="skdp-en">{{ (s as any).descEn }}</p>
      </details>
    </section>

    <!-- 2. 作用 -->
    <section class="skdp-block">
      <h2>作用</h2>
      <p v-if="(s as any).descZh" class="skdp-desc-zh">{{ (s as any).descZh }}</p>
      <ul v-if="s.covers && s.covers.length" class="skdp-uses">
        <li v-for="c in s.covers" :key="c">{{ c }}</li>
      </ul>
      <p v-if="s.caveat" class="skdp-caveat">{{ s.caveat }}</p>
    </section>

    <!-- 3. 安装与使用 -->
    <section class="skdp-block">
      <h2>安装与使用</h2>

      <p class="skdp-way">方式一：把下面这段话发给你的 AI，让它替你装</p>
      <div class="skdp-prompt">
        <div class="skdp-prompt-bar">
          <span>安装提示词</span>
          <button type="button" class="skdp-copy" @click="copyPrompt">
            {{ copied ? '已复制' : '复制' }}
          </button>
        </div>
        <pre class="skdp-prompt-body">{{ installPrompt }}</pre>
      </div>

      <p class="skdp-way">方式二：自己动手，三步</p>
      <ol class="skdp-steps">
        <li>打开仓库，按 README 的安装段落操作（多数支持 <code>npx skills add</code> 或 Claude Code 插件市场）。</li>
        <li>在 Agent 里按 Skill 名或触发词调用；不同客户端的 skills 目录不一样，以 README 为准。</li>
        <li>先跑仓库给的最小示例，确认环境正常，再接到自己的工作流里。</li>
      </ol>

      <p class="skdp-src">
        仓库地址：
        <a :href="`https://github.com/${s.repo}`" target="_blank" rel="noopener">https://github.com/{{ s.repo }}</a>
      </p>
    </section>
  </div>
</template>
