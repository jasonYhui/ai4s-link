/**
 * 第三方 Skill 库索引
 *
 * 每条指向一个可直接安装/复制的 Agent Skill 集合，附仓库、star、许可证与图标。
 * star 核对于 2026-11-29，只作量级参考。
 */
export interface SkillRepo {
  slug: string
  name: string
  repo: string
  /** 一句话定位（列表里的一行简介） */
  summary: string
  /** 场景分类，用于筛选 */
  category: '全流程' | '检索' | '写作' | '绘图' | '校验' | '交付'
  /** 来源 */
  source: string
  covers: string[]
  stars: number
  /** fork 数，作为「被取用」的可核实指标 */
  forks: number
  /** 最近一次推送日期 */
  pushed: string
  license: string
  caveat: string
}

export const skillRepos: SkillRepo[] = [
  {
    slug: 'skill-academic',
    name: 'Academic Research Skills',
    repo: 'Imbad0202/academic-research-skills',
    summary: '研究—写作—评审—修订全流程，强调人工把关（human-in-the-loop）',
    category: '全流程',
    source: 'GitHub',
    covers: ['research → write → review → revise → finalize', '另有 Codex 专用版本', '面向 human-in-the-loop 设计'],
    stars: 59520,
    forks: 4521,
    pushed: '2026-12-02',
    license: 'NOASSERTION',
    caveat: '许可证非标准（NOASSERTION），商用前须确认'
  },
  {
    slug: 'skill-agent-skills',
    name: 'Scientific Agent Skills',
    repo: 'K-Dense-AI/scientific-agent-skills',
    summary: '177 个科学技能 + 100+ 数据库，覆盖生物 / 化学 / 医学 / 药物发现，MIT 可商用',
    category: '全流程',
    source: 'GitHub',
    covers: ['177 个经校验的科学技能', '100+ 科学数据库接入', '兼容 Cursor / Claude Code / Codex / Pi'],
    stars: 59419,
    forks: 5178,
    pushed: '2026-11-30',
    license: 'MIT',
    caveat: '技能数量多，按需选装；数据库权限仍需自己申请'
  },
  {
    slug: 'skill-nature',
    name: 'nature-skills',
    repo: 'Yuan1z0825/nature-skills',
    summary: '中文科研全流程技能库，从读文献到投稿返修，符合 Nature 系列表达与绘图规范',
    category: '全流程',
    source: 'GitHub',
    covers: ['符合 Nature 系列论文的学术表达', '科研绘图规范', '中文提示词，直接可用'],
    stars: 56024,
    forks: 2882,
    pushed: '2026-12-02',
    license: 'Apache-2.0',
    caveat: '偏「怎么写像 Nature」，不解决数据本身是否站得住'
  },
  {
    slug: 'skill-ai-research',
    name: 'AI-Research-SKILLs',
    repo: 'Orchestra-Research/AI-Research-SKILLs',
    summary: 'AI 方向研究的 98 个细分技能，工程与实验组织一整套',
    category: '全流程',
    source: 'GitHub',
    covers: ['AI 研究流程的细分拆解', '工程与实验组织', '可打包给任意模型使用'],
    stars: 14993,
    forks: 1033,
    pushed: '2026-10-11',
    license: 'MIT',
    caveat: '面向 AI 领域自身研究，其他学科需要改造'
  },
  {
    slug: 'skill-paper-search',
    name: 'paper-search-mcp',
    repo: 'openags/paper-search-mcp',
    summary: '一个入口检索 20+ 学术来源并下载全文，MCP / CLI / Skills 三种形态',
    category: '检索',
    source: 'GitHub',
    covers: ['arXiv / PubMed 等 20+ 来源', 'MCP server、CLI 与 Skills 三种形态', '检索后直接下载全文'],
    stars: 3256,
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
    category: '写作',
    source: 'GitHub',
    covers: ['通用科学写作', '基金申请书', '综述与引用检查'],
    stars: 2621,
    forks: 306,
    pushed: '2026-11-11',
    license: 'MIT',
    caveat: '写作质量取决于输入材料，凭空生成会编造内容'
  },
  {
    slug: 'skill-citation-check',
    name: 'citation-check-skill',
    repo: 'serenakeyitan/citation-check-skill',
    summary: '阻断幻觉引用，数字级精度校验',
    category: '校验',
    source: 'GitHub',
    covers: ['检测不存在的引用', '核对作者、年份、期刊等字段', '轻量，可直接挂进工作流'],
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
    category: '绘图',
    source: 'GitHub',
    covers: ['按期刊要求出图', '支持对已有图直接修改', '示意图与结果图两类'],
    stars: 263,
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
    category: '绘图',
    source: 'GitHub',
    covers: ['科研信息图', '期刊封面视觉', '投稿级机制示意图'],
    stars: 23,
    forks: 5,
    pushed: '2026-09-30',
    license: 'MIT',
    caveat: '项目较新、社区小，稳定性先小范围验证'
  }
]
