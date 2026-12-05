// 竞赛巡检：找出 competitions.ts 里需要人去更新的条目。
// 用法：node scripts/check-competitions.mjs [report.md]
//   不带参数只在终端打印；带参数时把报告写成 Markdown，并在 GitHub Actions 里输出 count（需要处理的条数）。
//
// 页面上的「报名中 / 已截止」分组是按日期自动算的，这里只管页面自己处理不了的事：
//   1. 截止超过 60 天的：删掉，或者更新成下一届
//   2. 还没截止、但超过 90 天没核对的：去官网确认日期和规则有没有变
//   3. 数据写错的：日期格式不对、学科不在列表里、开放日期晚于截止日期、既没截止日期也没标常年开放
//   4. 「每年都办的竞赛」里，已经过了一年、又超过 120 天没核对的：下一届可能已经公布，去官网看看
// Node 22 可以直接 import .ts 文件（类型会被去掉），所以不用再写一套解析。
import { appendFileSync, writeFileSync } from 'node:fs'
import { competitions, competitionCategories, recurringCompetitions } from '../docs/.vitepress/theme/competitions.ts'

const today = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10)
const daysSince = (d) => Math.round((Date.parse(today) - Date.parse(d)) / 864e5)
const isDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d))

const stale = []
const unverified = []
const broken = []

for (const c of competitions) {
  const errs = []
  for (const k of ['opens', 'deadline']) if (c[k] && !isDate(c[k])) errs.push(`${k} 不是 YYYY-MM-DD：${c[k]}`)
  if (!isDate(c.verified)) errs.push(`verified 不是 YYYY-MM-DD：${c.verified}`)
  if (!competitionCategories.includes(c.category) || c.category === '全部') errs.push(`学科不在列表里：${c.category}`)
  if (!c.rolling && !c.deadline) errs.push('没有截止日期，也没有标 rolling: true')
  if (c.opens && c.deadline && c.opens > c.deadline) errs.push('开放日期晚于截止日期')
  if (!/^https?:\/\//.test(c.url)) errs.push('官方链接不是 http(s) 地址')
  if (errs.length) {
    broken.push(`- **${c.title}**：${errs.join('；')}`)
    continue
  }
  const closed = !c.rolling && c.deadline < today
  if (closed && daysSince(c.deadline) > 60) {
    stale.push(`- **${c.title}**：${c.deadline} 截止，已经过去 ${daysSince(c.deadline)} 天。有下一届就更新日期，没有就删掉。[官网](${c.url})`)
  } else if (!closed && daysSince(c.verified) > 90) {
    unverified.push(`- **${c.title}**：上次核对是 ${c.verified}（${daysSince(c.verified)} 天前）。去官网确认日期和规则，没变也把 verified 改成当天。[官网](${c.url})`)
  }
}

const year = Number(today.slice(0, 4))
const recurringOld = []
for (const c of recurringCompetitions) {
  if (!competitionCategories.includes(c.category) || c.category === '全部') broken.push(`- **${c.title}**（每年都办）：学科不在列表里：${c.category}`)
  else if (year > c.lastYear && daysSince(c.verified) > 120) recurringOld.push(`- **${c.title}**：记录的还是 ${c.lastYear} 年那一届，上次核对是 ${c.verified}。去官网看下一届是否已公布：公布了就加进正式列表并删掉这一项；还没公布就把 verified 改成当天。[官网](${c.url})`)
}

const count = stale.length + unverified.length + broken.length + recurringOld.length
const parts = [`竞赛页共 ${competitions.length} 条，${today} 巡检，${count} 条需要处理。数据在 \`docs/.vitepress/theme/competitions.ts\`。`]
if (broken.length) parts.push('### 数据写错了', ...broken)
if (stale.length) parts.push('### 截止很久了', ...stale)
if (unverified.length) parts.push('### 很久没核对', ...unverified)
if (recurringOld.length) parts.push('### 每年都办的竞赛，记录过时了', ...recurringOld)
const report = parts.join('\n\n').replace(/\n\n- /g, '\n- ').replace(/(###[^\n]*)\n- /g, '$1\n\n- ')
console.log(report)

const out = process.argv[2]
if (out) writeFileSync(out, report + '\n')
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `count=${count}\n`)
