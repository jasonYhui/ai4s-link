<script setup lang="ts">
import { computed } from 'vue'
import { articles } from './articles'

/** 按时间倒序，最新翻译的排在最前 */
const list = computed(() => [...articles].sort((a, b) => b.date.localeCompare(a.date)))
</script>

<template>
  <section class="art" aria-label="文章列表">
    <ul v-if="list.length" class="art-list">
      <li v-for="a in list" :key="a.slug" class="art-item">
        <a class="art-link" :href="`/articles/${a.slug}`">
          <div class="art-meta">
            <span class="art-date">{{ a.date }}</span>
            <span class="art-source">{{ a.source }}</span>
          </div>
          <h3 class="art-title">{{ a.title }}</h3>
          <p class="art-original">{{ a.originalTitle }}</p>
          <p class="art-summary">{{ a.summary }}</p>
          <div class="art-foot">
            <span class="art-tags">
              <span v-for="t in a.tags" :key="t" class="art-tag">{{ t }}</span>
            </span>
            <span class="art-translator">译 · {{ a.translator }}</span>
          </div>
        </a>
      </li>
    </ul>

    <div v-else class="art-empty">
      <p class="art-empty-title">还没有翻译文章</p>
      <p class="art-empty-desc">
        这个模块刚建，第一批译文还在整理。你可以投一篇：把原文链接和译文发到论坛，我们核对后发布。
      </p>
      <a class="art-empty-btn" href="https://github.com/jasonYhui/ai4s-link/discussions" target="_blank" rel="noopener">
        去论坛推荐或投稿 →
      </a>
    </div>
  </section>
</template>
