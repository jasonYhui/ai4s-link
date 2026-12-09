import { h, defineComponent } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import LocalizeA11y from './LocalizeA11y.vue'
import BreakthroughTimeline from './BreakthroughTimeline.vue'
import ArticleList from './ArticleList.vue'
import PeopleGraph from './PeopleGraph.vue'
import Collection from './Collection.vue'
import PageRules from './PageRules.vue'
import Competitions from './Competitions.vue'
import Conferences from './Conferences.vue'
import Journals from './Journals.vue'
import SkillDirectory from './SkillDirectory.vue'
import SkillDetail from './SkillDetail.vue'
import Discuss from './Discuss.vue'
import ResourceHeader from './ResourceHeader.vue'
import ResourceList from './ResourceList.vue'
import HomeHero from './HomeHero.vue'
import HomeJoin from './HomeJoin.vue'
import PageHead from './PageHead.vue'
import SiteFooter from './SiteFooter.vue'
import Related from './Related.vue'
import './style.css'
import './redesign.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // 把 VitePress 内置英文无障碍字符串（Skip to content 等）替换为中文
    app.component('LocalizeA11y', LocalizeA11y)
    // 资源详情页头部组件，可直接在 markdown 里用 <ResourceHeader />
    app.component('ResourceHeader', ResourceHeader)
    app.component('ResourceList', ResourceList)
    // 首页 hero（定位、分类入口、最新动态）与底部参与入口
    app.component('HomeHero', HomeHero)
    app.component('HomeJoin', HomeJoin)
    // Skill / 文章 / 突破 三个列表页共用的页头
    app.component('PageHead', PageHead)
    // AI4S 重大突破时间线
    app.component('BreakthroughTimeline', BreakthroughTimeline)
    // 海外 AI4S 文章的中文译文列表
    app.component('ArticleList', ArticleList)
    // 科研人员关系图谱
    app.component('PeopleGraph', PeopleGraph)
    app.component('Collection', Collection)
    app.component('PageRules', PageRules)
    // 竞赛页：按日期自动分组（报名中 / 即将开放 / 常年开放 / 已截止）
    app.component('Competitions', Competitions)
    // 会议页：分级、截稿倒计时、会期
    app.component('Conferences', Conferences)
    // 期刊页：影响因子、中科院分区、学会推荐等级、开放获取费用
    app.component('Journals', Journals)
    // 第三方 Skill 库索引
    app.component('SkillDirectory', SkillDirectory)
    // Skill 详情页
    app.component('SkillDetail', SkillDetail)
  },
  Layout() {
    // 外层包一个 LocalizeA11y：挂载后把主题内置英文无障碍字符串替换为中文
    return h(
      LocalizeA11y,
      null,
      () =>
        h(DefaultTheme.Layout, null, {
          // 正文之后、页脚之前插入站外讨论入口
          // 详情页先给同类推荐，再给讨论入口
          'doc-after': () => [h(Related), h(Discuss)],
          // 全站统一页脚（默认页脚在带侧边栏的页面不显示，所以自己放）
          'layout-bottom': () => h(SiteFooter)
        })
    )
  }
} satisfies Theme
