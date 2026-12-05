// 期刊巡检：找出 journals.ts 里需要人去更新的条目。
// 用法：node scripts/check-journals.mjs [report.md]
//   不带参数只在终端打印；带参数时把报告写成 Markdown，并在 GitHub Actions 里输出 count（需要处理的条数）。
//
// 期刊的数据变得慢，这里只管三件事：
//   1. 新一年的影响因子已经发布（每年 6 月下旬），jifEdition 还是旧的：整体更新一遍影响因子
//   2. 超过 180 天没核对的：确认费用、政策有没有变
//   3. 数据写错的：领域、取值、日期格式等
import { appendFileSync, writeFileSync } from 'node:fs'
import { journals, journalFields, jifEdition } from '../docs/.vitepress/theme/journals.ts'

const today = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10)
const daysSince = (d) => Math.round((Date.parse(today) - Date.parse(d)) / 864e5)
const isDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d))

const broken = []
const stale = []
const general = []

// 影响因子每年 6 月下旬发布上一年度的数值；过了 7 月 15 日还停在前年的数，就该更新了
const year = Number(today.slice(0, 4))
const expected = today.slice(5) >= '07-15' ? year - 1 : year - 2
if (jifEdition.year < expected) {
  general.push(`- **影响因子**：页面上还是 ${jifEdition.year} 年度的数，${expected} 年度的已经发布。整体更新一遍 \`jif\`，并改 \`jifEdition\`。`)
}

const seen = new Set()
for (const j of journals) {
  const errs = []
  if (seen.has(j.name)) errs.push('重复收录')
  seen.add(j.name)
  if (!journalFields.includes(j.field) || j.field === '全部') errs.push(`领域不在列表里：${j.field}`)
  if (!isDate(j.verified)) errs.push(`verified 不是 YYYY-MM-DD：${j.verified}`)
  if (!/^https?:\/\//.test(j.url)) errs.push('官网不是 http(s) 地址')
  if (j.jif !== null && !(typeof j.jif === 'number' && j.jif >= 0)) errs.push(`jif 应是数字或 null：${j.jif}`)
  if (j.cas && (![1, 2, 3, 4].includes(j.cas.zone) || !j.cas.cat)) errs.push('cas 写错了：zone 是 1–4，cat 是大类名')
  for (const w of j.wos) if (!['SCIE', 'SSCI', 'AHCI', 'ESCI'].includes(w)) errs.push(`wos 取值不对：${w}`)
  if (j.ccf && !['A', 'B', 'C'].includes(j.ccf)) errs.push(`ccf 只能是 A/B/C：${j.ccf}`)
  if (j.caai && !['A', 'B', 'C'].includes(j.caai)) errs.push(`caai 只能是 A/B/C：${j.caai}`)
  if (j.caa && !['A+', 'A', 'B', 'C'].includes(j.caa)) errs.push(`caa 只能是 A+/A/B/C：${j.caa}`)
  if (!['全开放获取', '混合', '订阅', '钻石开放获取'].includes(j.access)) errs.push(`access 取值不对：${j.access}`)
  if (j.access === '钻石开放获取' && j.apc !== '无') errs.push('钻石开放获取的 apc 应写「无」')
  if (!j.apc || !j.preprint || !j.code || !j.desc) errs.push('apc、preprint、code、desc 不能空')
  if (errs.length) {
    broken.push(`- **${j.name}**：${errs.join('；')}`)
  } else if (daysSince(j.verified) > 180) {
    stale.push(`- **${j.name}**：上次核对是 ${j.verified}（${daysSince(j.verified)} 天前），确认开放获取费用和预印本、代码政策有没有变。[官网](${j.url})`)
  }
}

const count = general.length + broken.length + stale.length
const parts = [`期刊页共 ${journals.length} 本，${today} 巡检，${count} 条需要处理。数据在 \`docs/.vitepress/theme/journals.ts\`。`]
if (general.length) parts.push('### 整体更新', ...general)
if (broken.length) parts.push('### 数据写错了', ...broken)
if (stale.length) parts.push('### 很久没核对', ...stale)
const report = parts.join('\n\n').replace(/\n\n- /g, '\n- ').replace(/(###[^\n]*)\n- /g, '$1\n\n- ')
console.log(report)

const out = process.argv[2]
if (out) writeFileSync(out, report + '\n')
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `count=${count}\n`)
