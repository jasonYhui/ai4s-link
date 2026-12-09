<script setup lang="ts">
// VitePress 主题内置的无障碍字符串是英文（Skip to content / Main Navigation /
// Permalink to / toggle section / mobile navigation），这里在客户端统一替换为中文。
// 只改可见文本与 aria-label，不影响功能；SSR 阶段保留英文原文，水合后替换。
import { onMounted } from 'vue'

const MAP: [RegExp, string][] = [
  [/^Skip to content$/, '跳到主要内容'],
  [/^Main Navigation$/, '主导航'],
  [/^Permalink to /, '指向标题的链接：'],
  [/^toggle section$/, '展开或收起小节'],
  [/^mobile navigation$/, '手机导航']
]

function localize() {
  for (const el of document.querySelectorAll<HTMLElement>('a, span, button, [aria-label]')) {
    const text = el.textContent?.trim()
    if (text) {
      for (const [re, zh] of MAP) {
        if (re.test(text)) {
          el.textContent = zh
          break
        }
      }
    }
    const aria = el.getAttribute('aria-label')
    if (aria) {
      for (const [re, zh] of MAP) {
        if (re.test(aria)) {
          el.setAttribute('aria-label', aria.replace(re, zh))
          break
        }
      }
    }
  }
}

onMounted(() => {
  localize()
  // SPA 路由切换后新渲染的节点也要替换
  const mo = new MutationObserver(() => localize())
  mo.observe(document.body, { childList: true, subtree: true })
})
</script>

<template>
  <slot />
</template>