// 给 PR 预览用：把构建好的站点跑起来，截几张关键页面的首屏。
// 用法：node scripts/pr-shots.mjs <站点地址> <输出目录>
// 页面清单在下面的 PAGES 里，想多看哪一页就加一行。
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const [base, out] = process.argv.slice(2)
mkdirSync(out, { recursive: true })

const PAGES = [
  { name: 'home', path: '/', title: '首页' },
  { name: 'skills', path: '/skills/', title: 'Skill 目录' },
  { name: 'articles', path: '/articles/', title: '文章' },
  { name: 'breakthroughs', path: '/breakthroughs/', title: '突破' },
  { name: 'resource', path: '/resources/colab', title: '资源详情' },
  { name: 'skill', path: '/skills/skill-nature', title: 'Skill 详情' }
]
const SIZES = [
  { tag: 'desktop', width: 1440, height: 900 },
  { tag: 'mobile', width: 390, height: 844 }
]

const browser = await chromium.launch()
const failed = []
for (const s of SIZES) {
  const page = await browser.newPage({ viewport: { width: s.width, height: s.height } })
  for (const p of PAGES) {
    const res = await page.goto(base + p.path, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => null)
    if (!res || !res.ok()) failed.push(`${p.title}（${p.path}）打不开`)
    await page.waitForTimeout(500)
    await page.screenshot({ path: `${out}/${p.name}-${s.tag}.jpg`, type: 'jpeg', quality: 80 })
  }
  await page.close()
}
await browser.close()

if (failed.length) {
  console.error(failed.join('\n'))
  process.exit(1)
}
