/**
 * 竞赛：用 AI 解决科学问题的竞赛、挑战赛与社区评测。
 *
 * 版式在 theme/Competitions.vue。页面会按今天的日期自动把条目分成「报名中 / 即将开放 / 常年开放 / 已截止」，
 * 所以这里只需要写准日期，不用手动改状态。
 *
 * 收录口径：赛题本身是一个科学问题（生命、材料、地球、数学、人文……），不收泛泛的 CV/NLP 比赛，
 * 也不收数学建模、挑战杯这类通用学生竞赛；报名要收费的不收。
 * 每一条都要在官网上核对过日期和参赛资格，核对不了的不写。
 */
export interface Competition {
  /** 竞赛名称，带届次或年份 */
  title: string
  /** 主办方 / 平台 */
  org: string
  /** 官方页面 */
  url: string
  /** 学科，必须是 competitionCategories 里除「全部」以外的一个 */
  category: string
  /** 一句话说明赛题：要解决什么科学问题 */
  desc: string
  /** 名称旁边的小标签，两三个以内，如「有奖金」「学生可参加」「需开源方案」 */
  tags: string[]
  /** 开始报名或开放提交的日期 YYYY-MM-DD；已经开放或不清楚就留空串 */
  opens: string
  /** 报名或最终提交的截止日期 YYYY-MM-DD；常年开放的留空串，并把 rolling 设为 true */
  deadline: string
  /** 常年开放、随时可以提交（如持续进行的社区评测） */
  rolling?: boolean
  /** 关键信息，按「名称：内容」逐行显示。至少写时间安排、参赛资格、奖金；报名免费是收录前提，不用再写费用 */
  facts: { k: string; v: string }[]
  /** 限制与注意事项，没有就留空串 */
  note: string
  /** 最后一次核对日期 YYYY-MM-DD */
  verified: string
}

export const competitionCategories = ['全部', '生命与医学', '物质与工程', '地球与环境', '数学与计算', '社会科学', '人文与艺术', '通用科研方法']

export const competitions: Competition[] = [
  {
    title: 'Vesuvius Challenge：读出被火山灰封存的古卷',
    org: 'Scroll Prize',
    url: 'https://scrollprize.org/prizes',
    category: '人文与艺术',
    desc: '公元 79 年维苏威火山喷发，把赫库兰尼姆的纸莎草卷轴烧成了碳块。参赛者用 CT 扫描数据做虚拟展开和墨迹识别，把卷轴上的文字读出来。',
    tags: ['有奖金', '需开源方案'],
    opens: '',
    deadline: '2027-06-25',
    facts: [
      { k: '奖项', v: '月度进展奖每月月底截止，单月最佳 2 万美元；3D 墨迹识别奖 2027-01-10 截止，15 万美元；2027 年大奖 2027-06-25 截止，共 100 万美元' },
      { k: '参赛资格', v: '个人或团队均可，官网未写年龄和地区限制' }
    ],
    note: '获奖前要把代码、模型权重和训练数据以开源许可证公开。截止时间按美国太平洋时间计。',
    verified: '2026-12-05'
  },
  {
    title: 'Google 量子 AI：可验证的量子线路编译',
    org: 'Google Quantum AI · Kaggle',
    url: 'https://www.kaggle.com/competitions/google-verifiable-quantum-circuit-compilation',
    category: '数学与计算',
    desc: '压缩容错量子线路所需的资源，任务覆盖核聚变模拟、组合优化和量子化学，目标是让量子算法离真正能跑更近一步。',
    tags: ['有奖金', '需开源方案'],
    opens: '',
    deadline: '2027-01-13',
    facts: [
      { k: '时间', v: '2027-01-13 报名和组队截止，2027-01-20 最终提交' },
      { k: '参赛资格', v: 'Kaggle 通用规则：年满 18 岁，个人或最多 5 人组队，受制裁地区除外；需完成身份验证' },
      { k: '奖金', v: '15 万美元（排行榜 10 万，其他奖项 5 万）' }
    ],
    note: '获奖代码须以 Apache 2.0 开源。',
    verified: '2026-12-05'
  },
  {
    title: 'Enveda CASMI 2026：从质谱鉴定天然产物分子',
    org: 'Enveda · Kaggle',
    url: 'https://www.kaggle.com/competitions/enveda-CASMI26-molecule-id-mass-spectra',
    category: '物质与工程',
    desc: '根据 LC-MS/MS 质谱预测天然产物的二维结构（SMILES），对应代谢组学里「测到了峰，却不知道是什么分子」的老难题。',
    tags: ['有奖金', '需开源方案'],
    opens: '',
    deadline: '2026-12-07',
    facts: [
      { k: '时间', v: '2026-12-07 报名和组队截止，2026-12-14 最终提交' },
      { k: '参赛资格', v: 'Kaggle 通用规则：年满 18 岁，个人或最多 5 人组队，受制裁地区除外' },
      { k: '奖金', v: '5 万美元，奖给前五名' },
      { k: '形式', v: '线上，只能用 Notebook 提交，单次运行不超过 9 小时，不能联网' }
    ],
    note: '获奖代码须以 MIT 许可证开源。',
    verified: '2026-12-05'
  },
  {
    title: 'Squares in Squares：正方形装箱',
    org: 'Kaggle',
    url: 'https://www.kaggle.com/competitions/squares-in-squares',
    category: '数学与计算',
    desc: '把 n 个单位正方形装进尽量小的正方形容器，共 1000 个实例。其中大多数实例的最优解至今未知，是一个开放的离散几何问题。',
    tags: ['有奖金', '开放问题'],
    opens: '',
    deadline: '2027-07-11',
    facts: [
      { k: '时间', v: '2027-01-17、2027-04-18 两个阶段节点；2027-07-11 报名截止，2027-07-18 最终提交' },
      { k: '参赛资格', v: 'Kaggle 通用规则：年满 18 岁，个人或最多 5 人组队，受制裁地区除外' },
      { k: '奖金', v: '5 万美元（最终排行榜 4 万，两次阶段奖各 5000）' }
    ],
    note: '获奖方案须以 CC BY 4.0 或 Apache 2.0 公开。',
    verified: '2026-12-05'
  },
  {
    title: 'Physical-Engineering\'s Last Exam：工程题 Agent 黑客松',
    org: 'Google · Kaggle',
    url: 'https://www.kaggle.com/competitions/physical-engineerings-last-exam',
    category: '物质与工程',
    desc: '搭一个开源的 AI Agent 框架，去解 85 道经专家审核的结构、土木、电气和机械工程长题。',
    tags: ['有奖金', '需开源方案'],
    opens: '',
    deadline: '2027-01-05',
    facts: [
      { k: '时间', v: '2027-01-05 最终提交，2027-01-26 公布结果' },
      { k: '参赛资格', v: 'Kaggle 通用规则：年满 18 岁，个人或最多 5 人组队，受制裁地区除外' },
      { k: '奖金', v: '总奖金 40 万美元，奖项细则页面尚未公布' },
      { k: '形式', v: '线上黑客松，提交公开的 GitHub 仓库和不超过 2000 词的说明' }
    ],
    note: '必须使用主办方指定的 11 个模型之一；代码须以 Apache 2.0 或 MIT 开源。',
    verified: '2026-12-05'
  },
  {
    title: 'Where the Wild Features Are：从朗读录音预测儿童阅读能力',
    org: 'DrivenData · K-12 AI Infrastructure',
    url: 'https://platform.k12-ai-infrastructure.org/competitions/4/literacy-speech-modeling/',
    category: '社会科学',
    desc: '用幼儿园孩子的识字筛查录音预测学年末的阅读成绩，并找出在「读对读错」之外，还有哪些语音特征带有信息。',
    tags: ['有奖金', '需开源方案'],
    opens: '',
    deadline: '2027-01-19',
    facts: [
      { k: '时间', v: '2027-01-19 报名和模型提交截止，2027-02-08 交说明文档（UTC）' },
      { k: '参赛资格', v: '年满 18 岁的个人；受美国制裁的国家除外，俄罗斯的个人和机构不能参加' },
      { k: '奖金', v: '5 万美元，按说明文档评审，不只看排行榜' }
    ],
    note: '获奖方案须以 MIT 许可证开源。',
    verified: '2026-12-05'
  },
  {
    title: 'DREAM-Q：用量子方法筛选配体',
    org: 'DREAM Challenges · Target 2035',
    url: 'https://www.synapse.org/Synapse:syn75465972',
    category: '生命与医学',
    desc: '用量子或量子-经典混合模型，从质谱筛选数据中预测能结合激酶 PGK2 的化合物。',
    tags: ['量子计算', '药物发现'],
    opens: '',
    deadline: '2026-12-11',
    facts: [
      { k: '时间', v: '第一阶段 2026-12-11 截止；第二阶段 2027-01-04 至 02-28，在真实量子硬件上运行' },
      { k: '参赛资格', v: '注册并通过认证的 Synapse 用户' },
      { k: '奖金', v: '官网未写现金奖；部分队伍可受邀使用 IBM 量子计算机' }
    ],
    note: '量子部分必须是方法里不可缺少的一环，纯经典方法不符合要求。',
    verified: '2026-12-05'
  },
  {
    title: 'Digital Pen 挑战：从画钟测验评估认知',
    org: 'DREAM Challenges',
    url: 'https://www.synapse.org/Synapse:syn68634259',
    category: '生命与医学',
    desc: '从数字笔记录的画钟测验数据中提取特征，用来预测认知诊断和各认知领域的得分。',
    tags: ['论文署名'],
    opens: '2026-12-07',
    deadline: '2027-02-17',
    facts: [
      { k: '时间', v: '2026-12-07 至 2027-02-17 提交，2027-02-26 交说明，2027-03-26 公布结果（太平洋时间）' },
      { k: '参赛资格', v: '不能接触过 RADC、LLFS 等数据来源队列；需申请数据使用资格并完成 Synapse 认证' },
      { k: '奖金', v: '无现金奖；达标队伍可作为联合作者署名' },
      { k: '形式', v: '线上，用 Docker 容器提交，最多 2 次' }
    ],
    note: '',
    verified: '2026-12-05'
  },
  {
    title: 'AI Weather Quest：次季节天气预报竞赛',
    org: 'ECMWF 欧洲中期天气预报中心',
    url: 'https://aiweatherquest.ecmwf.int/',
    category: '地球与环境',
    desc: '用自己的 AI 模型实时提交次季节（未来几周）预报，每 13 周一个评分周期。',
    tags: ['实时预报'],
    opens: '',
    deadline: '',
    rolling: true,
    facts: [
      { k: '当前周期', v: '2026-11-12 至 2027-02-04；下一周期 2027-02-11 开始，每个周期都可以加入' },
      { k: '参赛资格', v: '年满 18 岁，个人或最多 10 人组队，未写地区限制' },
      { k: '奖金', v: '无' }
    ],
    note: '只能使用预报起始日之前已有的数据；每个模型的方法简介会公开。',
    verified: '2026-12-05'
  },
  {
    title: 'CAMEO：蛋白结构预测持续评测',
    org: 'SIB 瑞士生物信息学研究所',
    url: 'https://cameo3d.org/',
    category: '生命与医学',
    desc: '持续评测蛋白结构、复合物和蛋白-配体预测方法。按版本发布固定的基准集，下载输入、提交预测就能在排行榜上看到评分。',
    tags: ['基准评测'],
    opens: '',
    deadline: '',
    rolling: true,
    facts: [
      { k: '参赛资格', v: '面向方法开发者，个人和团队均可' },
      { k: '奖金', v: '无' },
      { k: '形式', v: '线上，通过 API 提交' }
    ],
    note: '更接近基准测试而不是限时比赛，适合长期跟踪自己方法的表现。',
    verified: '2026-12-05'
  },
  {
    title: '高能缪子散射物理：10 个开放问题',
    org: '第二届高能缪子散射物理研讨会（北京大学）· Bohrium',
    url: 'https://play.bohrium.com/competition/pku-muon-2026',
    category: '物质与工程',
    desc: '配合北京大学的缪子散射物理研讨会推出的 10 个高能物理开放问题，如弹性 μ-e 散射能谱反演、低曝光下的材料区分。每题都有公开数据和基线，提交后自动打分。',
    tags: ['中文', '真实物理数据'],
    opens: '',
    deadline: '',
    rolling: true,
    facts: [
      { k: '时间', v: '2026-12-03 开放，官方说明为长期开放探索' },
      { k: '参赛资格', v: '登录 Bohrium 账号即可下载数据、提交结果' },
      { k: '奖金', v: '官网未写奖金' },
      { k: '形式', v: '线上，自动评测 0–100 分' }
    ],
    note: '没有奖金，更接近开放评测，适合想用真实物理数据练手的人。',
    verified: '2026-12-05'
  }
]

/**
 * 每年都办、但下一届还没公布日期的竞赛。只写上一届官网上的真实时间，不猜下一届。
 * 下一届公布日期后，在上面的 competitions 里加一条正式条目，并把这里的对应项删掉。
 */
export interface RecurringCompetition {
  /** 竞赛名称，不带届次 */
  title: string
  /** 主办方 */
  org: string
  /** 官网（最好是长期有效的首页，不是某一届的页面） */
  url: string
  /** 学科，规则同上 */
  category: string
  /** 一句话说明赛题方向 */
  desc: string
  /** 最近一届的年份 */
  lastYear: number
  /** 最近一届的时间安排，照官网写 */
  lastSchedule: string
  /** 参赛资格和奖金，一句话 */
  brief: string
  /** 最后一次核对日期 YYYY-MM-DD */
  verified: string
}

export const recurringCompetitions: RecurringCompetition[] = [
  {
    title: '世界科学智能大赛',
    org: '上海科学智能研究院 · 复旦大学',
    url: 'https://sais-competition-web.ai4s.com.cn/',
    category: '通用科研方法',
    desc: '每届设多个赛道，2026 年是电力市场、可控核聚变、RNA–蛋白复合物结构、古文字识别和科研智能体。',
    lastYear: 2026,
    lastSchedule: '4 月 2 日开放报名；3–5 月报名和初赛，6–8 月复赛和决赛',
    brief: '面向全球，组队参赛；每个赛道一等奖 10 万元',
    verified: '2026-12-05'
  },
  {
    title: '全球数智教育创新大赛 · AI for Science 赛道',
    org: 'DI-IDEA 联盟 · 北京大学 · 武汉大学',
    url: 'https://diidea.pku.edu.cn/competition2026/',
    category: '地球与环境',
    desc: '用人工智能和大模型智能体做空天信息、地理信息方向的跨学科创新，题目开放。',
    lastYear: 2026,
    lastSchedule: '4 月 28 日至 6 月 15 日报名和初赛，6 月 16 日起复赛，11 月颁奖',
    brief: '限全球高校全日制在校生，每队不超过 10 人',
    verified: '2026-12-05'
  },
  {
    title: '上海国际计算生物学创新大赛（SICBC）',
    org: '上海市生物医药科技产业促进中心',
    url: 'https://www.bioshanghaiweek.com/2026/SICBC',
    category: '生命与医学',
    desc: '用计算方法设计小分子药物和抗体，入围方案会做湿实验验证。',
    lastYear: 2026,
    lastSchedule: '抗体赛道 7 月 26 日、小分子赛道 8 月 9 日报名截止，12 月上旬决赛',
    brief: '面向全球，个人或团队；总奖金 50 万元',
    verified: '2026-12-05'
  },
  {
    title: '清华蛋白设计竞赛（PDC）',
    org: '清华大学 FRCBS',
    url: 'https://www.fbs.frcbs.tsinghua.edu.cn/competition/PDC2026',
    category: '生命与医学',
    desc: '每届一个设计目标，2026 年是设计能单独激活 NK2R 受体的纳米抗体，提交的序列会合成并测试。',
    lastYear: 2026,
    lastSchedule: '9 月 24 日至 11 月 11 日报名并提交序列，次年 4 月公布结果',
    brief: '不限身份，鼓励组队；金奖 3.5 万元',
    verified: '2026-12-05'
  }
]
