<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vitepress'
import { resources } from './resources'
import { licenseLabel, skillRepos } from './skills'

/**
 * 详情页底部的「同类推荐」：资源页推同用途里热度最高的 3 条，Skill 页推同分类里 star 最多的 3 个。
 * 其他页面不显示。
 */
const route = useRoute()

const slug = computed(() => route.path.replace(/\.html$/, '').split('/').filter(Boolean).pop() ?? '')

const block = computed(() => {
  const p = route.path
  if (p.startsWith('/resources/')) {
    const cur = resources.find((r) => r.slug === slug.value)
    if (!cur) return null
    const items = resources
      .filter((r) => r.slug !== cur.slug && r.topics.some((t) => cur.topics.includes(t)))
      .sort((a, b) => Number(b.category === cur.category) - Number(a.category === cur.category) || b.heat - a.heat)
      .slice(0, 3)
      .map((r) => ({ href: `/resources/${r.slug}`, img: r.logo, char: r.char, title: r.title, tag: r.category, sub: r.quota, desc: r.desc }))
    return { title: `更多「${cur.topics[0]}」的资源`, more: { t: '回到资源库', href: '/' }, items }
  }
  if (p.startsWith('/skills/sk')) {
    const cur = skillRepos.find((s) => s.slug === slug.value)
    if (!cur) return null
    const items = skillRepos
      .filter((s) => s.slug !== cur.slug && s.category === cur.category)
      .sort((a, b) => b.stars - a.stars)
      .slice(0, 3)
      .map((s) => ({ href: `/skills/${s.slug}`, img: `/logos/${s.slug}.png`, char: '', title: s.name, tag: licenseLabel(s.license), sub: '', desc: s.summary }))
    return { title: `「${cur.category}」分类下的其他 Skill`, more: { t: '全部 Skill', href: '/skills/' }, items }
  }
  return null
})
</script>

<template>
  <section v-if="block && block.items.length" class="rel">
    <div class="rel-head">
      <h2>{{ block.title }}</h2>
      <a :href="block.more.href">{{ block.more.t }} →</a>
    </div>
    <div class="rel-grid">
      <a v-for="i in block.items" :key="i.href" class="rel-card" :href="i.href">
        <span class="rel-ico">
          <img v-if="i.img" :src="i.img" :alt="i.title" loading="lazy" />
          <template v-else>{{ i.char }}</template>
        </span>
        <span class="rel-title">{{ i.title }}</span>
        <span v-if="i.sub" class="rel-sub">{{ i.sub }}</span>
        <span class="rel-desc">{{ i.desc }}</span>
      </a>
    </div>
  </section>
</template>
