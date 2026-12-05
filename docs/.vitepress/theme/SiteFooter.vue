<script setup lang="ts">
/** 全站页脚：浏览、参与、关于三栏。构建时间由 config.mts 通过 vite define 注入。 */
declare const __BUILD_STAMP__: string
const stamp = __BUILD_STAMP__
const repo = 'https://github.com/jasonYhui/ai4s-link'

const cols = [
  {
    title: '浏览',
    links: [
      { t: '资源库', href: '/' },
      { t: 'Skill 目录', href: '/skills/' },
      { t: '近一年突破', href: '/breakthroughs/' },
      { t: '文章', href: '/articles/' },
      { t: '竞赛', href: '/competitions/' },
      { t: '会议', href: '/conferences/' },
      { t: '期刊', href: '/journals/' },
      { t: '模型清单', href: '/models/' }
    ]
  },
  {
    title: '参与',
    links: [
      { t: '推荐一条资源', href: `${repo}/issues/new/choose`, ext: true },
      { t: '报告失效或错误', href: `${repo}/issues/new/choose`, ext: true },
      { t: '去论坛讨论', href: `${repo}/discussions`, ext: true }
    ]
  },
  {
    title: '关于',
    links: [
      { t: '常见问题', href: '/qa/' },
      { t: 'RSS 订阅', href: '/feed.xml', ext: true },
      { t: 'GitHub 仓库', href: repo, ext: true }
    ]
  }
]
</script>

<template>
  <footer class="sf">
    <div class="sf-inner">
      <div class="sf-brand">
        <img src="/logo-full.png" alt="科学涌现" width="124" height="24" />
        <p>公益、开源的 AI for Science 交叉学科社区。只收核实过的免费科研资源。</p>
      </div>
      <nav v-for="c in cols" :key="c.title" class="sf-col" :aria-label="c.title">
        <h2>{{ c.title }}</h2>
        <a
          v-for="l in c.links"
          :key="l.t"
          :href="l.href"
          :target="l.ext ? '_blank' : undefined"
          :rel="l.ext ? 'noopener' : undefined"
        >{{ l.t }}</a>
      </nav>
    </div>
    <p class="sf-stamp">页面构建于 {{ stamp }}。如果和你知道的最新内容不一致，强制刷新一次。</p>
  </footer>
</template>
