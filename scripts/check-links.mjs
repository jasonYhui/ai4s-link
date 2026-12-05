// 链接巡检：检查每条资源的官方链接还能不能打开。
// 用法：node scripts/check-links.mjs            只在终端打印结果
//       node scripts/check-links.mjs report.md  同时把报告写成 Markdown（给 GitHub Action 贴到 Issue）
//
// 判定规则（宁可漏报，不要误报）：
//   失效   = 域名解析不到、连接被拒，或返回 404 / 410，重试一次后仍然如此
//   待确认 = 超时、403 / 429 / 5xx 等。很多站会拦截机房 IP 或自动请求，这类不能说明链接坏了，需要人点开看一眼
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const DIR = 'docs/resources'
const TIMEOUT = 20000
const CONCURRENCY = 8
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36'

/** 从 frontmatter 里取一个字段，够用就行，不引 YAML 库 */
function field(src, key) {
  const m = src.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))
  return m ? m[1].trim().replace(/^['"]|['"]$/g, '') : ''
}

const items = readdirSync(DIR)
  .filter((f) => f.endsWith('.md') && f !== 'index.md')
  .map((f) => {
    const src = readFileSync(join(DIR, f), 'utf8')
    return { slug: f.replace(/\.md$/, ''), title: field(src, 'title'), url: field(src, 'officialUrl'), verified: field(src, 'verified') }
  })
  .filter((i) => /^https?:\/\//.test(i.url))

async function probe(url) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT)
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: ctrl.signal,
      headers: { 'user-agent': UA, accept: 'text/html,*/*', 'accept-language': 'zh-CN,zh;q=0.9,en;q=0.8' }
    })
    await res.body?.cancel()
    if (res.ok) return { state: 'ok', note: String(res.status) }
    if (res.status === 404 || res.status === 410) return { state: 'dead', note: `返回 ${res.status}` }
    return { state: 'unsure', note: `返回 ${res.status}` }
  } catch (e) {
    const code = e?.cause?.code || e?.name || 'error'
    if (code === 'ENOTFOUND') return { state: 'dead', note: '域名解析不到' }
    if (code === 'ECONNREFUSED') return { state: 'dead', note: '连接被拒绝' }
    if (code === 'AbortError') return { state: 'unsure', note: `${TIMEOUT / 1000} 秒内没有响应` }
    return { state: 'unsure', note: `请求出错（${code}）` }
  } finally {
    clearTimeout(timer)
  }
}

async function check(item) {
  let r = await probe(item.url)
  if (r.state !== 'ok') {
    await new Promise((s) => setTimeout(s, 3000))
    const again = await probe(item.url)
    if (again.state === 'ok' || r.state === 'dead') r = again
  }
  return { ...item, ...r }
}

const results = []
const queue = [...items]
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) results.push(await check(queue.shift()))
  })
)
results.sort((a, b) => a.slug.localeCompare(b.slug))

const dead = results.filter((r) => r.state === 'dead')
const unsure = results.filter((r) => r.state === 'unsure')
const ok = results.filter((r) => r.state === 'ok')

const row = (r) => `| [${r.title}](https://ai4s.link/resources/${r.slug}) | ${r.url} | ${r.note} | ${r.verified} |`
const table = (list) => ['| 资源 | 官方链接 | 情况 | 上次人工验证 |', '| --- | --- | --- | --- |', ...list.map(row)].join('\n')

const today = new Date().toISOString().slice(0, 10)
let md = `巡检日期 ${today}，共检查 ${results.length} 条资源的官方链接：${ok.length} 条正常，${dead.length} 条失效，${unsure.length} 条待确认。\n`
if (dead.length) md += `\n## 失效（${dead.length}）\n\n这些链接打不开了，需要换成新地址，或者把资源下架。\n\n${table(dead)}\n`
if (unsure.length)
  md += `\n## 待确认（${unsure.length}）\n\n自动检查没拿到正常响应，但多半是对方拦截了自动请求或海外访问。请手动点开看一眼，能打开就不用管。\n\n${table(unsure)}\n`
if (!dead.length && !unsure.length) md += '\n全部正常。\n'
md += `\n改完之后，记得把对应资源页面里的 \`verified\` 日期更新成当天。\n`

console.log(md)
if (process.argv[2]) writeFileSync(process.argv[2], md)
// 给 workflow 用：有没有需要人处理的条目
console.log(`::notice::dead=${dead.length} unsure=${unsure.length}`)
if (process.env.GITHUB_OUTPUT) writeFileSync(process.env.GITHUB_OUTPUT, `dead=${dead.length}\nunsure=${unsure.length}\n`, { flag: 'a' })
