<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { communityEvents } from './events'

/**
 * 首页「社区活动」区块，内容在 theme/events.ts。
 * 过了 end 的活动不显示：构建时先筛一遍，打开页面后按访客当天的日期再筛一遍，
 * 这样活动结束后即使网站没重新构建，也不会继续挂着。
 */
const today = () => new Date().toISOString().slice(0, 10)
const live = (d: string) => communityEvents.filter((e) => !e.end || e.end >= d)
const events = ref(live(today()))
onMounted(() => (events.value = live(today())))

const submit = 'https://github.com/jasonYhui/ai4s-link/discussions'
</script>

<template>
  <section v-if="events.length" class="he" aria-labelledby="he-title">
    <div class="hf-head">
      <h2 id="he-title">社区活动</h2>
      <a :href="submit" target="_blank" rel="noopener">你的社区有活动？告诉我们 →</a>
    </div>
    <div class="he-grid" :class="{ 'is-single': events.length === 1 }">
      <article
        v-for="e in events"
        :key="e.id"
        class="he-card"
        :class="{ 'is-banner': !!e.theme }"
        :style="e.theme ? { '--ev-bg': e.theme.bg, '--ev-ink': e.theme.ink, '--ev-sub': e.theme.sub, '--ev-accent': e.theme.accent, '--ev-accent-ink': e.theme.accentInk } : undefined"
      >
        <a v-if="e.image" class="he-img" :href="e.cta.href" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
          <img :src="e.image" alt="" width="220" height="220" loading="lazy" />
        </a>
        <span v-else class="he-mark" aria-hidden="true">{{ e.mark }}</span>
        <div class="he-body">
          <p class="he-host"><span class="he-tag">合作推广</span>{{ e.host }}<template v-if="e.end"> · {{ e.end }} 截止</template></p>
          <h3 class="he-title">
            <a :href="e.cta.href" target="_blank" rel="noopener">{{ e.title }}</a>
          </h3>
          <p class="he-desc">{{ e.desc }}</p>
          <ul class="he-tags">
            <li v-for="t in e.tags" :key="t">{{ t }}</li>
          </ul>
        </div>
        <div class="he-actions">
          <a class="he-btn" :href="e.cta.href" target="_blank" rel="noopener">{{ e.cta.label }} ↗</a>
          <a v-for="l in e.links" :key="l.href" class="he-link" :href="l.href" target="_blank" rel="noopener">{{ l.label }} ↗</a>
        </div>
      </article>
    </div>
  </section>
</template>
