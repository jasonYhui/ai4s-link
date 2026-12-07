import { moreSkills } from './skills-more'

/**
 * 第三方 Skill 库索引
 *
 * 每条指向一个可直接安装/复制的 Agent Skill 集合，附仓库、star、许可证与图标。
 * star 等数字由 scripts/update-skill-stats.mjs 每周自动刷新，只作量级参考。
 */
/** 学科分类：顺序即页面展示顺序 */
export const skillCategories = [
  '通用科研方法',
  '数学与计算',
  '物质与工程',
  '地球与环境',
  '生命与医学',
  '社会科学',
  '人文与艺术'
] as const

export type SkillCategory = (typeof skillCategories)[number]

export interface SkillRepo {
  slug: string
  name: string
  repo: string
  /** 一句话定位（列表里的一行简介） */
  summary: string
  /** 学科分类，用于筛选 */
  category: SkillCategory
  /** 来源 */
  source: string
  covers?: string[]
  /** 官方 README 开头的中文转述（页面上会标注来源）；没有则显示仓库原始简介 */
  excerpt?: string
  stars: number
  /** fork 数，作为「被取用」的可核实指标 */
  forks: number
  /** 最近一次推送日期 */
  pushed: string
  license: string
  caveat: string
}

const coreSkills: SkillRepo[] = [
  {
    slug: 'skill-academic',
    name: 'Academic Research Skills',
    repo: 'Imbad0202/academic-research-skills',
    summary: '研究—写作—评审—修订全流程，强调人工把关（human-in-the-loop）',
    category: '通用科研方法',
    source: 'GitHub',
    covers: ['research → write → review → revise → finalize', '另有 Codex 专用版本', '面向 human-in-the-loop 设计'],
    excerpt: '面向学术研究的 Claude Code Skill 套件，覆盖从选题、研究到投稿的完整流程。README 给出的安装方式是先在插件市场添加仓库，再安装插件，然后可用 /ars-plan 以苏格拉底式对话梳理论文结构。',
    stars: 59914,
    forks: 4539,
    pushed: '2026-12-06',
    license: 'NOASSERTION',
    caveat: '许可证非标准（NOASSERTION），商用前须确认'
  },
  {
    slug: 'skill-agent-skills',
    name: 'Scientific Agent Skills',
    repo: 'K-Dense-AI/scientific-agent-skills',
    summary: '177 个科学技能 + 100+ 数据库，覆盖生物 / 化学 / 医学 / 药物发现，MIT 可商用',
    category: '生命与医学',
    source: 'GitHub',
    covers: ['177 个经校验的科学技能', '100+ 科学数据库接入', '兼容 Cursor / Claude Code / Codex / Pi'],
    excerpt: '原 Claude Scientific Skills 更名而来，强调兼容开放的 Agent Skills 标准，不再绑定单一客户端。README 称其收录 177 个经校验的科学技能与 100+ 科学数据库连接，覆盖生物、化学、医学与药物发现。',
    stars: 59806,
    forks: 5215,
    pushed: '2026-12-07',
    license: 'MIT',
    caveat: '技能数量多，按需选装；数据库权限仍需自己申请'
  },
  {
    slug: 'skill-nature',
    name: 'nature-skills',
    repo: 'Yuan1z0825/nature-skills',
    summary: '中文科研全流程技能库，从读文献到投稿返修，符合 Nature 系列表达与绘图规范',
    category: '通用科研方法',
    source: 'GitHub',
    covers: ['符合 Nature 系列论文的学术表达', '科研绘图规范', '中文提示词，直接可用'],
    excerpt: '面向全球 AI 学者收录可复用科研技能，README 强调「真实问题解决、可验证工作流与可直接使用的科研产物」，并提供 npx skills、Claude Code、Codex、Chatbox 等多种安装方式。',
    stars: 56411,
    forks: 2898,
    pushed: '2026-12-07',
    license: 'Apache-2.0',
    caveat: '偏「怎么写像 Nature」，不解决数据本身是否站得住'
  },
  {
    slug: 'skill-ai-research',
    name: 'AI-Research-SKILLs',
    repo: 'Orchestra-Research/AI-Research-SKILLs',
    summary: 'AI 方向研究的 98 个细分技能，工程与实验组织一整套',
    category: '数学与计算',
    source: 'GitHub',
    covers: ['AI 研究流程的细分拆解', '工程与实验组织', '可打包给任意模型使用'],
    excerpt: 'README 称其为「让 AI agent 自主开展 AI 研究、从想法到论文」的技能库，共 98 个技能，按 AutoResearch、想法生成、模型架构、微调、后训练、分布式训练、优化、推理、数据等分组。',
    stars: 15069,
    forks: 1036,
    pushed: '2026-10-11',
    license: 'MIT',
    caveat: '面向 AI 领域自身研究，其他学科需要改造'
  },
  {
    slug: 'skill-paper-search',
    name: 'paper-search-mcp',
    repo: 'openags/paper-search-mcp',
    summary: '一个入口检索 20+ 学术来源并下载全文，MCP / CLI / Skills 三种形态',
    category: '通用科研方法',
    source: 'GitHub',
    covers: ['arXiv / PubMed 等 20+ 来源', 'MCP server、CLI 与 Skills 三种形态', '检索后直接下载全文'],
    excerpt: '一个用于从多个来源检索并下载学术论文的 MCP server。README 写明「免费优先」策略：优先使用开放与公共数据源，API key 作为提升稳定性或覆盖度的可选项，连接器可自行扩展。',
    stars: 3274,
    forks: 315,
    pushed: '2026-10-02',
    license: 'MIT',
    caveat: '全文下载受各源站反爬与订阅限制，不是所有文献都拿得到'
  },
  {
    slug: 'skill-scientific-writer',
    name: 'claude-scientific-writer',
    repo: 'K-Dense-AI/claude-scientific-writer',
    summary: '论文 / 基金 / 综述写作与引用验证',
    category: '通用科研方法',
    source: 'GitHub',
    covers: ['通用科学写作', '基金申请书', '综述与引用检查'],
    excerpt: '通用科学写作工具。README 提到配套的 K-Dense 平台提供端到端的科学写作、深度科学检索与高级图像生成能力。',
    stars: 2630,
    forks: 305,
    pushed: '2026-11-11',
    license: 'MIT',
    caveat: '写作质量取决于输入材料，凭空生成会编造内容'
  },
  {
    slug: 'skill-citation-check',
    name: 'citation-check-skill',
    repo: 'serenakeyitan/citation-check-skill',
    summary: '阻断幻觉引用，数字级精度校验',
    category: '通用科研方法',
    source: 'GitHub',
    covers: ['检测不存在的引用', '核对作者、年份、期刊等字段', '轻量，可直接挂进工作流'],
    excerpt: 'README 的口号是「No citation → no output」：检测并阻断 LLM 输出中不存在或缺失的引用，面向研究、幻灯片与 Agent 流水线等对正确性敏感的场景。',
    stars: 277,
    forks: 18,
    pushed: '2026-01-26',
    license: 'MIT',
    caveat: '依赖可查询的元数据源，冷门文献仍可能查不到'
  },
  {
    slug: 'skill-nature-figure',
    name: 'nature-figure',
    repo: 'jing1312/nature-figure-skill',
    summary: '投稿级科研图与论文示意图，支持对已有图直接修改',
    category: '通用科研方法',
    source: 'GitHub',
    covers: ['按期刊要求出图', '支持对已有图直接修改', '示意图与结果图两类'],
    excerpt: 'README 给出两条路径：一是网页版 FigureForge，提供 22 个投稿级模板与 16 套配色，像做 PPT 一样拖拽；二是 Agent 工作流，从「图契约」到单一后端渲染，全自动出图。',
    stars: 264,
    forks: 8,
    pushed: '2026-11-05',
    license: 'MIT',
    caveat: '生成图需人工核对数据与标注，不能直接投出去'
  },
  {
    slug: 'skill-visual',
    name: 'scientific-visual-skills',
    repo: '2023Anita/scientific-visual-skills',
    summary: '信息图 / 封面 / 机制图三类科研视觉',
    category: '通用科研方法',
    source: 'GitHub',
    covers: ['科研信息图', '期刊封面视觉', '投稿级机制示意图'],
    excerpt: '面向 Codex / ChatGPT 图像工作流的科研视觉 Skill Pack，拆成三套：科研信息图、封面视觉、论文插图（含 Graphical Abstract、作用机制图、实验流程图等）。',
    stars: 24,
    forks: 5,
    pushed: '2026-09-30',
    license: 'MIT',
    caveat: '项目较新、社区小，稳定性先小范围验证'
  }
]

/**
 * 许可证在页面上的叫法。数据里照 GitHub 写 SPDX 标识；GitHub 认不出的是 NOASSERTION，
 * 仓库没放许可证文件的写「未标注」，这两种直接显示读者看不懂，这里换成中文。
 */
export function licenseLabel(license: string) {
  if (license === 'NOASSERTION') return '非标准许可证'
  if (!license || license === '未标注') return '未标注许可证'
  return license
}

/** 全部 Skill：本站精编的 9 条 + 按学科检索挑选的 147 条 */
export const skillRepos: SkillRepo[] = [...coreSkills, ...moreSkills]
