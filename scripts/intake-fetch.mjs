// 投稿处理用：查一个 GitHub 仓库的公开信息，并把作者头像存成 Skill 的图标。
// 用法：node scripts/intake-fetch.mjs <owner>/<repo> [--no-logo]
// 输出一段 JSON（slug、star、fork、最近推送、许可证、英文简介），图标存到 docs/public/logos/<slug>.png。
// 只访问 api.github.com 和 github.com 的头像地址，不接受别的网址。
import { writeFileSync } from 'node:fs'

const arg = (process.argv[2] || '').replace(/^https?:\/\/github\.com\//, '').replace(/\.git$/, '').replace(/\/$/, '')
if (!/^[\w.-]+\/[\w.-]+$/.test(arg)) {
  console.error('用法：node scripts/intake-fetch.mjs <owner>/<repo>')
  process.exit(1)
}
const [owner, repo] = arg.split('/')
const headers = { 'user-agent': 'ai4s-link-intake', accept: 'application/vnd.github+json' }
if (process.env.GH_TOKEN) headers.authorization = `Bearer ${process.env.GH_TOKEN}`

const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, { headers })
if (!res.ok) {
  console.error(`仓库查不到（HTTP ${res.status}）：${owner}/${repo}`)
  process.exit(1)
}
const r = await res.json()
const slug = `sk-${r.owner.login}-${r.name}`.toLowerCase().replace(/[^a-z0-9-]+/g, '-')

// 只有 Skill 要图标；查资源、竞赛等仓库时加 --no-logo，免得留下没人用的图片
const avatar = process.argv.includes('--no-logo') ? { ok: false } : await fetch(`https://github.com/${r.owner.login}.png?size=128`)
let logo = ''
if (avatar.ok) {
  logo = `docs/public/logos/${slug}.png`
  writeFileSync(logo, Buffer.from(await avatar.arrayBuffer()))
}

console.log(
  JSON.stringify(
    {
      slug,
      name: r.name,
      repo: r.full_name,
      stars: r.stargazers_count,
      forks: r.forks_count,
      pushed: (r.pushed_at || '').slice(0, 10),
      license: r.license?.spdx_id || 'NOASSERTION',
      archived: r.archived,
      descEn: r.description || '',
      logo
    },
    null,
    2
  )
)
