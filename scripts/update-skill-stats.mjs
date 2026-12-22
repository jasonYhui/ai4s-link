// 刷新 Skill 目录里每个仓库的 star、fork 和最近推送日期。
// 用法：node scripts/update-skill-stats.mjs   （有 GH_TOKEN 环境变量时用它，避免被限流）
// 只改 skills.ts / skills-more.ts 里已有条目的这三个数字，以及 skills-meta.ts 里的核对日期。
// 仓库查不到、已归档或改名的列在最后（有 GITHUB_OUTPUT 时写到 problems）；caveat 里已写明「仓库已归档」的不再重复报。
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs'

const DIR = 'docs/.vitepress/theme/'
const FILES = ['skills.ts', 'skills-more.ts']
const headers = { 'user-agent': 'ai4s-link-stats', accept: 'application/vnd.github+json' }
if (process.env.GH_TOKEN) headers.authorization = `Bearer ${process.env.GH_TOKEN}`

const problems = []
let total = 0
let changed = 0

for (const file of FILES) {
  let src = readFileSync(DIR + file, 'utf8')
  // 按 repo 字段切开：每一段是一个条目里 repo 之后的内容，三个数字都在这一段里
  const parts = src.split(/(?=\brepo: ')/)
  for (let i = 1; i < parts.length; i++) {
    const repo = parts[i].match(/^repo: '([\w.-]+\/[\w.-]+)'/)?.[1]
    if (!repo) continue
    total++
    const res = await fetch(`https://api.github.com/repos/${repo}`, { headers })
    if (res.status === 403 || res.status === 429) throw new Error(`被 GitHub 限流（HTTP ${res.status}），这次不更新`)
    if (!res.ok) { problems.push(`- \`${repo}\`：查不到（HTTP ${res.status}），可能已删除或改名`); continue }
    const r = await res.json()
    if (r.archived && !/\bcaveat: '[^'\n]*仓库已归档/.test(parts[i])) problems.push(`- \`${repo}\`：仓库已归档，不再维护`)
    if (r.full_name.toLowerCase() !== repo.toLowerCase()) problems.push(`- \`${repo}\`：已改名为 \`${r.full_name}\``)
    const before = parts[i]
    parts[i] = parts[i]
      .replace(/(\bstars: )\d+/, `$1${r.stargazers_count}`)
      .replace(/(\bforks: )\d+/, `$1${r.forks_count}`)
      .replace(/(\bpushed: ')[\d-]*'/, `$1${(r.pushed_at || '').slice(0, 10)}'`)
    if (parts[i] !== before) changed++
  }
  writeFileSync(DIR + file, parts.join(''))
}

const today = new Date().toISOString().slice(0, 10)
writeFileSync(DIR + 'skills-meta.ts', `// 由 scripts/update-skill-stats.mjs 自动更新，不要手改\nexport const skillsChecked = '${today}'\n`)

console.log(`共 ${total} 个仓库，${changed} 个有变化，${problems.length} 个需要人看`)
if (problems.length) console.log(problems.join('\n'))
if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `problems<<EOF_PROBLEMS\n${problems.join('\n')}\nEOF_PROBLEMS\n`)
}
