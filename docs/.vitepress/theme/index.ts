import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import AdCarousel from './AdCarousel.vue'
import BreakthroughTimeline from './BreakthroughTimeline.vue'
import Discuss from './Discuss.vue'
import ResourceHeader from './ResourceHeader.vue'
import ResourceList from './ResourceList.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // 资源详情页头部组件，可直接在 markdown 里用 <ResourceHeader />
    app.component('ResourceHeader', ResourceHeader)
    app.component('ResourceList', ResourceList)
    // 首页顶部轮播广告位，可直接在 markdown 里用 <AdCarousel />
    app.component('AdCarousel', AdCarousel)
    // AI4S 重大突破时间线
    app.component('BreakthroughTimeline', BreakthroughTimeline)
  },
  Layout() {
    return h(DefaultTheme.Layout, null, {
      // 正文之后、页脚之前插入站外讨论入口
      'doc-after': () => h(Discuss)
    })
  }
} satisfies Theme
