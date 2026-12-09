import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vitepress'
import { articles } from './theme/articles'
import { recentBreakthroughs } from './theme/breakthroughs-recent'

// 站点部署路径。
// 绑定自定义域名后在根路径运行，必须是 '/'
// （之前用 用户名.github.io/仓库名/ 时是 '/ai4s-link/'）
const base = '/'

// head 里的静态资源链接不会自动带上 base，统一在这里拼，避免换域名时漏改
const asset = (p: string) => `${base}${p}`

// 构建时间戳：每次构建都会变，页脚显示它，方便判断「看到的是不是最新一版」
const BUILD_STAMP = new Date().toLocaleString('zh-CN', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit'
})
// 构建当天的日期（北京时间，YYYY-MM-DD），竞赛页用它做首屏的状态分组
const BUILD_DATE = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10)

// RSS：文章和突破合成一个订阅源，按日期取最近 50 条。条目链接指向原文
function buildFeed() {
  const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const items = [
    ...articles.map((a) => ({ date: a.date, title: a.title, url: a.originalUrl, desc: a.summary, tag: `文章 · ${a.category}`, id: `article:${a.slug}` })),
    ...recentBreakthroughs.map((b) => ({ date: b.date, title: b.title, url: b.url, desc: b.summary, tag: `${b.impact} · ${b.category}`, id: `breakthrough:${b.date}:${b.titleEn}` }))
  ]
    .filter((i) => i.url && /^\d{4}-\d{2}-\d{2}$/.test(i.date))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 50)
  const body = items
    .map(
      (i) => `  <item>
    <title>${esc(i.title)}</title>
    <link>${esc(i.url)}</link>
    <guid isPermaLink="false">${esc(i.id)}</guid>
    <pubDate>${new Date(i.date + 'T00:00:00Z').toUTCString()}</pubDate>
    <category>${esc(i.tag)}</category>
    <description>${esc(i.desc)}</description>
  </item>`
    )
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>科学涌现 · 文章与突破</title>
  <link>https://ai4s.link/</link>
  <atom:link href="https://ai4s.link/feed.xml" rel="self" type="application/rss+xml" />
  <description>AI for Science 领域的精选文章译述与近期突破，条目链接指向原文。</description>
  <language>zh-CN</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${body}
</channel>
</rss>
`
}

export default defineConfig({
  base,
  buildEnd(site) {
    writeFileSync(join(site.outDir, 'feed.xml'), buildFeed())
  },
  // 构建时间交给页脚组件显示
  vite: { define: { __BUILD_STAMP__: JSON.stringify(BUILD_STAMP), __BUILD_DATE__: JSON.stringify(BUILD_DATE) } },
  // 分享到微信、飞书、推特时的卡片信息：每页用自己的标题和描述
  transformHead({ pageData }) {
    const title = pageData.title && pageData.title !== '科学涌现' ? `${pageData.title} | 科学涌现` : '科学涌现 · AI for Science 交叉学科社区'
    const desc = pageData.description || '公益、开源的 AI4S 社区：核实过的免费算力、数据、文献、模型 API 与科研工具。'
    const url = 'https://ai4s.link/' + pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    return [
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:site_name', content: '科学涌现' }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: desc }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:image', content: 'https://ai4s.link/og.png' }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['link', { rel: 'canonical', href: url }]
    ]
  },
  // 关闭深色模式：导航栏只保留 logo，不显示明暗切换开关，
  // 站点固定浅色（否则访客系统是深色时会自动变暗，却没有开关可切回）
  appearance: false,
  lang: 'zh-CN',
  title: '科学涌现',
  description: 'AI4S 交叉学科社区',
  head: [
    ['link', { rel: 'icon', href: asset('favicon.ico'), sizes: 'any' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: asset('favicon.svg') }],
    ['link', { rel: 'apple-touch-icon', href: asset('apple-touch-icon.png') }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: '科学涌现 · 文章与突破', href: 'https://ai4s.link/feed.xml' }],
    // 访问统计（GoatCounter，账户 ai4s）：无 cookie、开源；async 加载不阻塞渲染，
    // count.js 内置 history 监听，SPA 路由切换也会自动上报，无需额外代码
    ['script', { 'data-goatcounter': 'https://ai4s.goatcounter.com/count', async: 'true', src: '//gc.zgo.at/count.js' }]
  ],
  sitemap: {
    // 结尾斜杠必须保留：VitePress 把 hostname 当 base URL 解析相对路径，
    // 少了斜杠页面 URL 会错
    hostname: 'https://ai4s.link/',
    // 不给搜索引擎的页：/resources/ 只是跳回首页；人物图谱目前是演示数据（人物虚构）；
    // 招聘、精选资源、模型清单还没什么内容，也没放进导航和页脚。有内容后从这里删掉，并撤掉页面里的 noindex
    transformItems: (items) =>
      items.filter((i) => !/^(resources|people|jobs|premium|models)\/$/.test(i.url))
  },
  themeConfig: {
    // 导航栏显示完整 logo（螺旋标记 + 渐变字标），隐藏重复的文字站名
    // 宽高按图片实际比例（476:92）给出，避免首屏占位跳动；实际显示高度由 style.css 控制
    logo: { src: '/logo-full.png', alt: '科学涌现', width: 101, height: 19.5 },
    siteTitle: false,
    // 导航靠右显示：首页本身就是资源库（回资源库点左上角 logo），
    // 所以这里只列资源库之外的新模块与站外入口
    nav: [
      { text: '资源库', link: '/', activeMatch: '^/($|resources/)' },
      { text: 'Skill', link: '/skills/' },
      { text: '突破', link: '/breakthroughs/' },
      { text: '文章', link: '/articles/' },
      { text: '竞赛', link: '/competitions/' },
      { text: '会议', link: '/conferences/' },
      { text: '期刊', link: '/journals/' },
      // 人物图谱（目前是演示数据）、招聘、精选资源、模型清单还没什么内容，先不放进导航和页脚；页面本身保留，有内容后再加回来
      {
        text: '论坛',
        link: 'https://github.com/jasonYhui/ai4s-link/discussions',
        target: '_blank',
        rel: 'noopener noreferrer'
      }
    ],
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    notFound: {
      title: '页面不存在',
      quote: '这个页面可能被移走了，或者还没写出来。',
      linkLabel: '回首页',
      linkText: '回到资源库'
    },
    // 页脚改由 theme/SiteFooter.vue 渲染（全站统一，带侧边栏的页面也有）
    sidebar: {
      '/qa/': [
        {
          text: '常见问题',
          collapsed: false,
          items: [
            { text: 'CARSI 要不要单独申请', link: '/qa/carsi-apply' },
            // 后续添加更多问答页面
          ]
        }
      ]
    }
  }
})
