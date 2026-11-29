<script setup lang="ts">
import { computed } from 'vue'
import { skillRepos } from './skills'

const STAGE_COLOR: Record<string, string> = {
  全流程: '#475569',
  检索: '#0369a1',
  写作: '#7c3aed',
  绘图: '#b45309',
  校验: '#0f766e',
  交付: '#be123c'
}

const list = computed(() =>
  [...skillRepos].sort((a, b) => b.stars - a.stars).map((s) => ({
    ...s,
    starsText: s.stars >= 1000 ? `${(s.stars / 1000).toFixed(1)}k` : String(s.stars)
  }))
)
</script>

<template>
  <ul class="sk-list">
    <li v-for="s in list" :key="s.repo" class="sk-item">
      <a class="sk-link" :href="`https://github.com/${s.repo}`" target="_blank" rel="noopener">
        <div class="sk-head">
          <span class="sk-stage" :style="{ '--c': STAGE_COLOR[s.stage] }">{{ s.stage }}</span>
          <strong class="sk-name">{{ s.name }}</strong>
          <span class="sk-stars">★ {{ s.starsText }}</span>
        </div>
        <p class="sk-summary">{{ s.summary }}</p>
        <ul class="sk-covers">
          <li v-for="c in s.covers" :key="c">{{ c }}</li>
        </ul>
        <div class="sk-foot">
          <code class="sk-repo">{{ s.repo }}</code>
          <span class="sk-license">{{ s.license }}</span>
        </div>
        <p class="sk-caveat">注意：{{ s.caveat }}</p>
      </a>
    </li>
  </ul>
</template>
