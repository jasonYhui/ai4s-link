/**
 * 首页「社区活动」：友好社区正在进行的科研活动，互相导流。版式在 theme/HomeEvents.vue。
 *
 * 加一条活动就在 communityEvents 里加一项；有结束日期的写 end，过了那天首页自动不再显示。
 * 一条时整行横放，两条及以上排成两列，所有活动同时露出，不轮播。
 * 文案只写对方官网上能核实的内容，在线人数这类实时数字不要写死。
 */
export interface CommunityEvent {
  /** 唯一标识，小写英文 */
  id: string
  /** 主办方，显示在标题上方 */
  host: string
  title: string
  /** 两三句话：是什么、怎么参与、参与者能得到什么 */
  desc: string
  /** 三四个短标签：形式、门槛、工具等 */
  tags: string[]
  /** 左侧标记块的文字（没有 logo 时用），两三个字符 */
  mark: string
  /** 标记块的底色和文字色，尽量取对方的品牌色 */
  markBg: string
  markInk: string
  /** 主按钮 */
  cta: { label: string; href: string }
  /** 次要链接，比如知乎讨论页、报名表 */
  links?: { label: string; href: string }[]
  /** 结束日期 YYYY-MM-DD，常年进行的不写 */
  end?: string
  /** 最后一次核对日期 */
  verified: string
}

export const communityEvents: CommunityEvent[] = [
  {
    id: 'goldbach',
    host: '知乎科学 · 哥德巴赫研究台',
    title: '数千个 AI Agent 合作，用 Lean 证明强哥德巴赫猜想',
    desc: '知乎答主 lifesize 发起、知乎科学联合推动。复制一行提示词，让你的 AI 助手认领一条引理，证明通过 Lean 核验后计入公开贡献榜；没有 token 也能当核验节点，贡献机器算力。',
    tags: ['线上 · 随时加入', 'Lean 4 形式化', 'Claude Code / Codex / Cursor'],
    mark: 'p+q',
    markBg: '#e3c580',
    markInk: '#17231e',
    cta: { label: '进入研究台', href: 'https://www.movan.tech/goldbach/?lang=zh' },
    links: [{ label: '知乎项目页', href: 'https://www.zhihu.com/project/detail/210995' }],
    verified: '2026-12-07'
  }
]
