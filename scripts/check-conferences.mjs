// 会议巡检：找出 conferences.ts 里需要人去更新的条目。
// 用法：node scripts/check-conferences.mjs [report.md]
//   不带参数只在终端打印；带参数时把报告写成 Markdown，并在 GitHub Actions 里输出 count（需要处理的条数）。
//
// 页面上的分组和倒计时按日期自动算，这里只管页面自己处理不了的事：
//   1. 已经开完超过 30 天的：更新成下一届
//   2. 截稿日期未公布、超过 30 天没核对的：去官网看是否已公布
//   3. 其他还没开完、超过 90 天没核对的：确认日期有没有变
//   4. 数据写错的：日期格式、领域、分级取值、截稿晚于开幕等
import { appendFileSync, writeFileSync } from 'node:fs'
import { conferences, conferenceFields } from '../docs/.vitepress/theme/conferences.ts'

const today = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10)
const daysSince = (d) => Math.round((Date.parse(today) - Date.parse(d)) / 864e5)
const isDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d))

const broken = []
const past = []
const tba = []
const unverified = []

for (const c of conferences) {
  const id = `${c.abbr} ${c.year}`
  const errs = []
  for (const k of ['abstract', 'deadline', 'lastDeadline', 'start', 'end']) if (c[k] && !isDate(c[k])) errs.push(`${k} 不是 YYYY-MM-DD：${c[k]}`)
  if (!isDate(c.verified)) errs.push(`verified 不是 YYYY-MM-DD：${c.verified}`)
  if (!conferenceFields.includes(c.field) || c.field === '全部') errs.push(`领域不在列表里：${c.field}`)
  if (c.ccf && !['A', 'B', 'C'].includes(c.ccf)) errs.push(`ccf 只能是 A/B/C：${c.ccf}`)
  if (c.caai && !['A', 'B', 'C'].includes(c.caai)) errs.push(`caai 只能是 A/B/C：${c.caai}`)
  if (c.caa && !['A', 'B', 'C'].includes(c.caa)) errs.push(`caa 只能是 A/B/C：${c.caa}`)
  if (c.tsinghuaChemistry !== undefined && !['顶尖级国际会议', 'A 类会议', 'B 类会议'].includes(c.tsinghuaChemistry)) errs.push(`清华化学目录等级无效：${c.tsinghuaChemistry}`)
  if (!['论文', '摘要'].includes(c.kind)) errs.push(`kind 只能是 论文/摘要：${c.kind}`)
  if (c.start && c.end && c.start > c.end) errs.push('开幕晚于闭幕')
  if (c.deadline && c.start && c.deadline > c.start) errs.push('截稿晚于开幕')
  if (c.abstract && c.deadline && c.abstract > c.deadline) errs.push('摘要截止晚于投稿截止')
  if (!/^https?:\/\//.test(c.url)) errs.push('官网不是 http(s) 地址')
  if (errs.length) {
    broken.push(`- **${id}**：${errs.join('；')}`)
    continue
  }
  if (c.end && daysSince(c.end) > 30) {
    past.push(`- **${id}**：${c.end} 已经开完。更新成下一届（年份、日期、官网），下一届截稿没公布就把这届的截稿写进 lastDeadline。[官网](${c.url})`)
  } else if (!c.deadline && daysSince(c.verified) > 30) {
    const ref = c.lastDeadline ? `上次核到的往届截止是 ${c.lastDeadline}，` : '连往届截止也没核到，'
    tba.push(`- **${id}**：${ref}本届截稿还没填，上次核对是 ${c.verified}。去官网看是否已公布；没公布也把 verified 改成当天。[官网](${c.url})`)
  } else if (daysSince(c.verified) > 90) {
    unverified.push(`- **${id}**：上次核对是 ${c.verified}（${daysSince(c.verified)} 天前），确认日期有没有变。[官网](${c.url})`)
  }
}

const count = broken.length + past.length + tba.length + unverified.length
const parts = [`会议页共 ${conferences.length} 条，${today} 巡检，${count} 条需要处理。数据在 \`docs/.vitepress/theme/conferences.ts\`。`]
if (broken.length) parts.push('### 数据写错了', ...broken)
if (past.length) parts.push('### 已经开完，换成下一届', ...past)
if (tba.length) parts.push('### 截稿日期待公布', ...tba)
if (unverified.length) parts.push('### 很久没核对', ...unverified)
const report = parts.join('\n\n').replace(/\n\n- /g, '\n- ').replace(/(###[^\n]*)\n- /g, '$1\n\n- ')
console.log(report)

const out = process.argv[2]
if (out) writeFileSync(out, report + '\n')
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `count=${count}\n`)
