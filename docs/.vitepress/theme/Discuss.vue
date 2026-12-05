<script setup lang="ts">
import { useData, useRoute } from 'vitepress'
import { discussLinks } from './site-links'

const route = useRoute()
const { frontmatter } = useData()

/** 首页不显示；单页可用 frontmatter `discuss: false` 关掉 */
function visible() {
  const isHome = route.path === '/' || frontmatter.value?.layout === 'home'
  if (isHome) return false
  if (frontmatter.value?.discuss === false) return false
  return true
}
</script>

<template>
  <section v-if="visible()" class="dq">
    <div class="dq-text">
      <h2>有问题，或者发现信息过期了？</h2>
      <p>讨论都在 GitHub 上进行。提问时写清所在机构、资源名称、卡在哪一步和报错原文，更容易得到回答。</p>
    </div>
    <div class="dq-actions">
      <a class="dq-btn is-primary" :href="discussLinks.create" target="_blank" rel="noopener">提一个问题</a>
      <a class="dq-btn" :href="discussLinks.list" target="_blank" rel="noopener">看已有讨论</a>
      <a class="dq-btn" :href="discussLinks.issues" target="_blank" rel="noopener">报告过期或错误</a>
    </div>
  </section>
</template>
