<script setup lang="ts">
import { computed } from 'vue'
import { collections } from './collections'

/**
 * 模型 / 精选资源 / 学术招聘 / 会议 四页共用的版式。
 * 用法：在 markdown 里写 <Collection kind="models" />，内容在 theme/collections.ts。
 */
const props = defineProps<{ kind: keyof typeof collections }>()
const c = computed(() => collections[props.kind])
const latest = computed(() => c.value.items.map((i) => i.verified).sort().at(-1) ?? '')
const repo = 'https://github.com/jasonYhui/ai4s-link'
const host = (u: string) => u.replace(/^https?:\/\//, '').replace(/\/.*$/, '')
</script>

<template>
  <div class="col">
    <header class="ph">
      <p class="ph-eyebrow">{{ c.eyebrow }}</p>
      <h1 class="ph-title">{{ c.title }}</h1>
      <p class="ph-lead">{{ c.lead }}</p>
      <ul class="ph-stats">
        <li><b>{{ c.items.length }}</b>{{ c.unit }}</li>
        <li v-if="latest" class="ph-note">最近核对 {{ latest }}</li>
        <li v-else class="ph-note">栏目刚开，等第一条投稿</li>
      </ul>
    </header>

    <section class="col-sec">
      <h2 class="col-h">{{ c.listTitle }}</h2>

      <div v-if="c.items.length" class="col-list">
        <article v-for="i in c.items" :key="i.title" class="col-card">
          <div class="col-top">
            <h3>{{ i.title }}</h3>
            <span v-for="t in i.tags" :key="t" class="col-tag">{{ t }}</span>
          </div>
          <p class="col-org">{{ i.org }}</p>
          <p class="col-desc">{{ i.desc }}</p>
          <dl class="col-facts">
            <template v-for="f in i.facts" :key="f.k">
              <dt>{{ f.k }}</dt>
              <dd>{{ f.v }}</dd>
            </template>
          </dl>
          <p v-if="i.note" class="col-note"><b>注意</b>{{ i.note }}</p>
          <div class="col-foot">
            <a class="col-link" :href="i.url" target="_blank" rel="noopener">打开官网 <span>{{ host(i.url) }}</span> ↗</a>
            <span class="col-date">核对 {{ i.verified }}</span>
          </div>
        </article>
      </div>

      <div v-else class="col-empty">
        <p class="col-empty-t">{{ c.empty }}</p>
        <p>这个栏目宁可空着，也不放没核实过的内容。你手上有符合下面标准的信息，欢迎成为第一个投稿的人。</p>
        <a class="col-btn" :href="`${repo}/issues/new/choose`" target="_blank" rel="noopener">{{ c.submit }}</a>
      </div>
    </section>

    <section class="col-sec">
      <h2 class="col-h">收录标准</h2>
      <ol class="col-rules">
        <li v-for="(r, n) in c.rules" :key="r.t">
          <span class="col-n">{{ n + 1 }}</span>
          <b>{{ r.t }}</b>
          <span>{{ r.d }}</span>
        </li>
      </ol>
      <p v-if="c.footnote" class="col-footnote">{{ c.footnote }}</p>
    </section>

    <section class="col-submit">
      <div>
        <h2>投稿时请写清这几项</h2>
        <ul>
          <li v-for="f in c.fields" :key="f">{{ f }}</li>
        </ul>
      </div>
      <div class="col-actions">
        <a class="col-btn" :href="`${repo}/issues/new/choose`" target="_blank" rel="noopener">{{ c.submit }}</a>
        <a class="col-btn is-ghost" :href="`${repo}/discussions`" target="_blank" rel="noopener">先去论坛聊聊</a>
      </div>
    </section>
  </div>
</template>
