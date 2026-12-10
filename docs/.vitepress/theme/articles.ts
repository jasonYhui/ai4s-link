/**
 * AI4S 文章信息流
 *
 * 每条对应一篇近期论文或深度文章：中文标题与摘要是对原文标题/摘要的中文译述，
 * 正文不转载，读者点「原文」回原站。dataSource 记录抓取渠道与日期。
 */
export interface Article {
  slug: string
  /** 中文标题（原文标题的译名） */
  title: string
  /** 原文标题，保留原样 */
  originalTitle: string
  /** 原文出处 */
  source: string
  /** 学科分类 */
  category: string
  /** 发表时间 YYYY-MM-DD */
  date: string
  /** 原文链接 */
  originalUrl: string
  /** 作者 */
  authors: string
  /** 中文摘要（对原文摘要的译述） */
  summary: string
  /** 配图（原文插图或媒体头图）；没有则为空串 */
  image: string
  /** 编辑推荐：置顶在推荐位 */
  featured?: boolean
}

export const articleCategories = ['全部', '通用科研方法', '数学与计算', '物质与工程', '地球与环境', '生命与医学', '社会科学', '人文与艺术']

export const articles: Article[] = [
  {
    slug: '2612-15283',
    title: 'AI 智能体写出比 OpenMM 快 4 倍的 GPU 分子动力学引擎',
    originalTitle: 'AI agents write the fastest GPU molecular dynamics engine',
    source: 'arXiv',
    category: '物质与工程',
    date: '2026-12-09',
    originalUrl: 'https://arxiv.org/abs/2612.15283',
    authors: 'Gianni De Fabritiis, Stefan Doerr',
    summary: '最多 20 个编码智能体并行约 49 小时，从 2009 年的 ACEMD 源码出发重写 GPU 分子动力学引擎，唯一约束是一个它们改不了的物理验证器。在相同 GPU 上比 OpenMM 快 3.8–4.4 倍，比加了 NVIDIA cuPotential 的 OpenMM 快 1.22–1.32 倍，受力误差不超过 OpenMM 默认设置；CDK2、p38 相对结合自由能与实验的吻合程度和 AToM-OpenMM 相当。代码 MIT 开源（acellera/acemd-engine）。预印本，未经同行评议。',
    image: ''
  },
  {
    slug: 's41592-026-03376-4',
    title: 'ICEBERG 2.0：用神经网络预测串联质谱，帮助鉴定未知分子',
    originalTitle: 'Neural spectral prediction for structure annotation with tandem mass spectrometry',
    source: 'Nature Methods',
    category: '生命与医学',
    date: '2026-12-09',
    originalUrl: 'https://www.nature.com/articles/s41592-026-03376-4',
    authors: 'Runzhong Wang, Mrunali Manjrekar, Babak Mahjour 等（MIT、Broad 研究所；通讯作者 Connor W. Coley）',
    summary: '几何深度学习模型模拟碰撞诱导解离，按碰撞能量和极性预测碎片及相对强度，再与实测谱图比对给候选结构排序。NIST\'20 上 top-1 注释准确率从上一版的 25% 提到 40%，正确结构 92% 落在前 10；在 MSnLib 基准上检索准确率高于 SIRIUS。已用于抑郁症与心血管生物标志物候选物筛选、农药降解产物鉴定等。代码开源，预训练权重只提供给持有 NIST 许可的用户。',
    image: ''
  },
  {
    slug: '2612-10515',
    title: 'BioMedEureka：把真实世界病历变成能自我进化的生物医学发现引擎',
    originalTitle: 'BioMedEureka: Turning Real-World Patient Journeys Into A Self-Improving Biomedical Discovery Engine',
    source: 'arXiv',
    category: '生命与医学',
    date: '2026-12-07',
    originalUrl: 'https://arxiv.org/abs/2612.10515',
    authors: 'Alejandro Lozano, Jeya Maria Jose Valanarasu, Peniel Argaw, Timothy Ossowski, Cliff Wong, Naoto Usuyama 等（微软研究院、斯坦福、Providence；通讯作者 Hoifung Poon）',
    summary: '把真实临床结局当作强化学习的可验证奖励，让开源大模型在病历、基因测序、病理切片等数据里找能区分生存期的病人亚组。在 Providence 医疗系统 3.6 万多名肿瘤患者、51 个癌种-用药队列上，找到的统计学支持关联是 GPT-6.2 Astra 等前沿模型的两倍以上，其中 82% 在 3.32 亿篇文献里查不到先例。预印本，未经同行评议。',
    image: ''
  },
  {
    slug: '2612-09490',
    title: 'AISLE：让 AI 科学家在真实自动化实验室里接受「最后一考」',
    originalTitle: "AI Scientists' Last Exam: Nature as the Last Verifier Towards Closed-Loop Discovery",
    source: 'arXiv',
    category: '通用科研方法',
    date: '2026-12-06',
    originalUrl: 'https://arxiv.org/abs/2612.09490',
    authors: 'Gan Zhang, Xu Huang, Hubert He 等 41 人（含 Gerhard Ceder、Alán Aspuru-Guzik、Ian Foster、Philippe Schwaller；通讯作者 Tong Xie）',
    summary: '搭了一个开放的分布式自动化实验室网络，让 9 个语言模型在真实仪器上做闭环实验，共 4,303 次。同类优化任务的成功率从仿真里的 87% 跌到真机上的 7%；仿真安全测试中，达标的运行有 73% 至少违反一次安全约束；仪器被悄悄扰动后 62% 能恢复目标，但没有一个诊断出是仪器故障。预印本，未经同行评议。',
    image: ''
  },
  {
    slug: '2612-03347',
    title: 'SymDCT：从原子跃迁动力学符号推导扩散张量',
    originalTitle: 'SymDCT: Symbolic diffusion-tensor computation from atomic-scale jump kinetics in anisotropic crystals',
    source: 'arXiv',
    category: '物质与工程',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.03347',
    authors: 'Pavel V. Vladimirov',
    summary: '处理非布拉维晶格中连续跃迁的相关性，用主方程与傅里叶方法给出扩散张量的符号化推导，替代不成立的随机游走公式。',
    image: ''
  },
  {
    slug: '2612-03400',
    title: 'TOD-MACE：拆解非共价相互作用的等变神经网络',
    originalTitle: 'TOD-MACE: A Physics-Aware Component-Resolved Equivariant Neural Network for Non-Covalent Interactions',
    source: 'arXiv',
    category: '物质与工程',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.03400',
    authors: 'Qiang Zhang , Weihao Jiang , Jian Jiang , Wei Wu , Peifeng Su',
    summary: '把跨越多个数量级的非共价作用按组分拆开建模，缓解能量尺度差异导致的拟合困难。',
    image: '/articles/2612.03400.webp'
  },
  {
    slug: '2612-04257',
    title: 'Crashtral：整车碰撞仿真的基础模型',
    originalTitle: 'Crashtral: A Foundation Model for Full-Vehicle Crash Simulation',
    source: 'arXiv',
    category: '物质与工程',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.04257',
    authors: 'Benjamin Holzschuh , Cristiana Diaconu , Yann Dreze , Louis Serrano , Maria Marchenko , Bernhard Stadlbauer , Quercus Hernández , Nathan Simpson , Léo Cotteleer',
    summary: '用基础模型替代耗时数小时到数天的显式有限元碰撞计算，目标是保留关键结构响应的同时大幅缩短周期。',
    image: '/articles/2612.04257.webp',
    featured: true,
  },
  {
    slug: '2612-04348',
    title: '双条件架构：改进多期需求预测',
    originalTitle: 'Double Conditioning Architecture: A Hybrid Neural Approach for Refining Multi-Horizon Demand Forecasts',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.04348',
    authors: 'Adolfo Gonzalez , Victor Parada',
    summary: '在已有预测基础上再做一次条件化修正，同时改善时间点精度与累计需求量估计。',
    image: ''
  },
  {
    slug: '2612-04218',
    title: '有限精度下 Transformer 逼近的正则性',
    originalTitle: 'Preserving Regularity in Finite-Precision Transformer Approximation',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.04218',
    authors: 'Yuling Jiao , Huazhen Lin , Yuchen Luo , Wei Shao , Jerry Zhijian Yang',
    summary: '指出量化会破坏 Transformer 逼近理论的前提，给出考虑权重量化后的正则性条件。',
    image: ''
  },
  {
    slug: '2612-04093',
    title: 'Bench-DoReMi：大模型能直接修好领域模型吗',
    originalTitle: 'Bench-DoReMi: Can LLMs Repair Domain Models with Missing Information?',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.04093',
    authors: 'Lang Gao , Shangxuan Chen , Jinghui Zhang , Chenxi Wang , Xiuying Chen',
    summary: '让 LLM 通过直接改权重来修复领域模型的系统性预测错误，给出基准与失败分析。',
    image: ''
  },
  {
    slug: '2612-03928',
    title: '决策对齐的强化学习：为时序基础模型补上决策后果',
    originalTitle: 'Decision-Aligned Reinforcement Learning for Time-Series Foundation Models',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.03928',
    authors: 'Yifan Bao , Jun Hao Liew , Yihao Ang , Anthony K. H. Tung , Xu Liu , Taha Aksu , Hanshu Yan , Doyen Sahoo , Silvio Savarese , Junnan Li',
    summary: '指出预测精度相近的模型可能带来成本差别很大的决策，用强化学习把预测对齐到下游决策。',
    image: ''
  },
  {
    slug: '2612-04319',
    title: '生成式课程学习',
    originalTitle: 'Generative Curriculum Learning',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.04319',
    authors: 'Animesh Jha , Karthik Mohan , Haakon Mongstad , Maximilian Böther , Ties Robroek , Ari S. Morcos , David J. Schwab , Matthew L Leavitt , Pratyush Maini',
    summary: '用生成的数据安排训练顺序，试图解释并解决课程学习在大模型预训练上效果不稳定的问题。',
    image: ''
  },
  {
    slug: '2612-04281',
    title: '单层神经网络的自由能：超越凸性的通用界',
    originalTitle: 'Free energy of single-layer neural networks: General bounds beyond convexity and an exact Gaussian-mixture formula',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.04281',
    authors: 'Francesco Camilli , Pierluigi Contucci , Federica Gerace , Emanuele Mingione',
    summary: '在样本与参数同比例增长的极限下给出覆盖非凸损失的自由能变分上界，并给出精确的高斯情形。',
    image: ''
  },
  {
    slug: '2612-04313',
    title: 'AeroPartBench：气动预测评估中的误差稀释与抵消',
    originalTitle: 'AeroPartBench: Error Dilution and Cancellation in the Evaluation of Neural Aerodynamics',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.04313',
    authors: 'Peiyu Zang , Chenheng Xu , Yixin Zhu',
    summary: '指出按整面平均误差排名会掩盖局部部件的严重错误，力积分还会抵消方向相反的误差。',
    image: '/articles/2612.04313.webp'
  },
  {
    slug: '2612-04258',
    title: 'Superlog Photon 1.0：用低 6.5 万倍算力达到前沿 LLM 的日志异常检测精度',
    originalTitle: 'Superlog Photon 1.0: Matching Frontier LLM Accuracy in Log Anomaly Detection at 65,000x Lower Latency on CPU',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.04258',
    authors: 'Arseniy Shishaev , Nicolò Magnante',
    summary: '面向快速迭代的代码库与不断变化的日志模板，给出比 7B–8B 检测器更省算力的替代方案。',
    image: ''
  },
  {
    slug: '2612-03979',
    title: '财经新闻与次日收益：四种文本表征的对照实验',
    originalTitle: 'Financial News and Next-Day Equity Returns: A Controlled Study of Text Representations, Automatic News Selection, and LLM Forecasts',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.03979',
    authors: 'Oleg Kharitonov , Aleksandr Algazinov',
    summary: '在 8.6 万条新闻—股票样本上比较四种文本表示，考察新闻对次日收益预测的实际贡献。',
    image: ''
  },
  {
    slug: '2612-03730',
    title: '奖励倾斜噪声：提高预训练机器人策略的成功采样率',
    originalTitle: 'Reward-Tilted Noise for Generative Robot Policies',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.03730',
    authors: 'Orin Pechler , Pedro M. P. Curvo , Abhi Gupta , Cees G. M. Snoek , Jan-Willem van de Meent , Floor Eijkelboom',
    summary: '在冻结策略的输入噪声上学习一个条件分布，让高回报行为被采样到的概率变高。',
    image: '/articles/2612.03730.webp'
  },
  {
    slug: '2612-03672',
    title: '二次神经网络中的神经缩放律',
    originalTitle: 'Neural Scaling Laws in Quadratic Neural Networks',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.03672',
    authors: 'Miaowen Dong , Longde Huang , Max Guillen',
    summary: '把可解随机特征模型推广到训练中特征会变化的情形，复现并解释损失随规模下降的幂律。',
    image: ''
  },
  {
    slug: '2612-03900',
    title: 'DiffusionPOND：少步扩散模型的可扩展在线强化学习',
    originalTitle: 'DiffusionPOND: Scalable and Online Reinforcement Learning for Few-step Diffusion Models',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.03900',
    authors: 'Zhenglin Cheng , Peng Sun , Jun Xie , Jiacheng Liu , Jiaming Liu , Jiaqi Wang , Tao Lin',
    summary: '直接在少步生成器上做 RL，省去教师模型与蒸馏环节，缓解多步 RL 后接蒸馏带来的奖励退化。',
    image: '/articles/2612.03900.webp'
  },
  {
    slug: '2612-03711',
    title: '遗忘该做到什么程度：带参照校准的 LLM 遗忘方法',
    originalTitle: 'How Far Should Unlearning Go? Reference-Calibrated LLM Unlearning with Retain-Only Proxies',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.03711',
    authors: 'Ran Chen , Xinyang Deng , Qianli Zhou , Wen Jiang , Yubo Huang',
    summary: '指出持续优化会让目标概念的偏好低于「只保留」模型的水平，造成分布偏移，给出参照校准的停止准则。',
    image: ''
  },
  {
    slug: '2612-03846',
    title: 'G2AN：多条件 Wasserstein 生成对抗网络',
    originalTitle: 'G2AN: Wasserstein generative adversarial networks with multi-conditional classification for gait signals in extreme data scarcity',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.03846',
    authors: 'Thomas Gosney , Marios Impraimakis',
    summary: '面向步态分析等标签稀缺场景，用多条件 GAN 扩充训练数据，缓解信号处理中标注不足的问题。',
    image: ''
  },
  {
    slug: '2612-03978',
    title: 'AI 辅助的多语言内容生产',
    originalTitle: 'Multilingual Content Production with AI Assistance',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.03978',
    authors: 'Kai Zhu , Kai Gu , Lorenzo Lupo',
    summary: '用多语言嵌入与 LLM 比较大模型辅助撰写与独立撰写的维基百科条目，考察 AI 对读者可及性与知识存量的实际影响。',
    image: ''
  },
  {
    slug: '2612-03698',
    title: '查询扇出的外部审计：派生查询与来源',
    originalTitle: 'An Approach to the External Auditing of Query Fan-Out: Derived Queries, Sources, and Observability in Web-Search-Enabled LLM APIs',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.03698',
    authors: 'Kizzy Terra , Diogo Cortiz',
    summary: '当带检索的 LLM 回答问题时，它自己改写查询再综合答案，本文给出审计这套过程的外部方法。',
    image: '/articles/2612.03698.webp'
  },
  {
    slug: '2612-03904',
    title: '基于 ELM 的波族感知神经方法：拓扑重建与激波',
    originalTitle: 'An ELM-Based Wave-Family-Aware Neural Method with Topology Reconstruction for Hyperbolic Conservation Laws',
    source: 'arXiv',
    category: '数学与计算',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.03904',
    authors: 'Jie Qu , Jianguo Huang',
    summary: '面向双曲守恒律，按演化中的波系结构自适应划分区域网络，处理激波与界面处的间断。',
    image: ''
  },
  {
    slug: '2612-03154',
    title: 'QuakeMind：用 MCP 把地震学流程交给智能体',
    originalTitle: 'QuakeMind: An MCP-Based Tool Ecosystem for Agent-Orchestrated Seismological Workflows',
    source: 'arXiv',
    category: '地球与环境',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.03154',
    authors: 'Chengping Chai , Youngkyu Kim , Avigyan Chatterjee , Derek Rose , Qingkai Kong , Jason Randal Van Tuinen , Scott Stewart , Daniel Merl',
    summary: '把地震数据处理中异构软件与配置的协调封装成 MCP 工具生态，让 agent 能跑通端到端流程。',
    image: '/articles/2612.03154.webp',
    featured: true,
  },
  {
    slug: '2612-03791',
    title: 'LLM 生成的人类信念网络，关系结构保真吗',
    originalTitle: 'Evaluating the Relational Fidelity of LLM-Generated Human Belief Networks',
    source: 'arXiv',
    category: '社会科学',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.03791',
    authors: 'Zhanghao Li , Jing Zeng , Jiaxuan Xia , Qi Xi',
    summary: '不只看逐题答案是否吻合，而是比较信念之间的关联结构，检验模拟是否复现人群的组织方式。',
    image: ''
  },
  {
    slug: '2612-03748',
    title: '投票前的 AI 摘要审计：Google 与 Bing 表现如何',
    originalTitle: 'Restricted (Over)view: Audit of Google\'s and Bing\'s AI Summaries in the Context of Switzerland\'s "10 Million Initiative"',
    source: 'arXiv',
    category: '社会科学',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.03748',
    authors: 'Giovanni Astante , Corinna Hertweck , Lucas G. Uberti-Bona Marin , Aleksandra Urman , Oliver Marsh , Angela Müller , Anikó Hannák',
    summary: '在瑞士公投前审计搜索引擎生成的政见摘要，按 DSA 要求考察其是否遗漏关键争议。',
    image: '/articles/2612.03748.webp'
  },
  {
    slug: '2612-03035',
    title: '雇主能否用员工技能训练 AI：日本法上的边界',
    originalTitle: 'Can Employers Train AI on Workers\' Skills and Physical Traits? Insights from Japanese Law on Managerial Prerogative, Restoration, and Machine Unlearning',
    source: 'arXiv',
    category: '社会科学',
    date: '2026-12-02',
    originalUrl: 'https://arxiv.org/abs/2612.03035',
    authors: 'Yuki Okamura , Tomoya Yamashita , Miho Ikeda , Masanobu Kii',
    summary: '讨论雇主让员工配合数据采集与训练的合法性，以及员工可主张的救济。',
    image: '/articles/2612.03035.webp'
  },
  {
    slug: '2612-00782',
    title: 'MolGPF：覆盖整张元素周期表的 3D 分子生成模型',
    originalTitle: 'MolGPF: A Periodic-Table-Wide Generative Pre-trained Flow Model for 3D Molecules',
    source: 'arXiv',
    category: '生命与医学',
    date: '2026-12-01',
    originalUrl: 'https://arxiv.org/abs/2612.00782',
    authors: 'Shangqian Chen , Guojiang Zhao , Jiawen Wang , Jiankun Wang , Hongshuai Wang , Zhifeng Gao , Linfeng Zhang',
    summary: '用等变流匹配同时生成原子坐标、元素类型、形式电荷与化学键，把可生成空间从主族元素扩展到更宽的元素范围，解决现有模型只覆盖窄元素表的问题。',
    image: '/articles/2612.00782.webp'
  },
  {
    slug: '2612-02286',
    title: '把神经网络泛函 Skala 接进实时 TDDFT',
    originalTitle: 'Real-Time TDDFT with the Skala Neural-Network Functional: Excitation Energies and Current-Density Correction',
    source: 'arXiv',
    category: '物质与工程',
    date: '2026-12-01',
    originalUrl: 'https://arxiv.org/abs/2612.02286',
    authors: 'Pulkit Joshi , Marek Sierka',
    summary: '在 TURBOMOLE 中通过 GauXC 实现 Skala 泛函并用于实时含时密度泛函，检验其激发能与电流密度表现。',
    image: ''
  },
  {
    slug: '2612-00642',
    title: '用智能体调度物理—机器学习混合求解器',
    originalTitle: 'Agentic Orchestration of Hybrid Physics-Machine Learning Solvers for Periodic Wake Flows',
    source: 'arXiv',
    category: '物质与工程',
    date: '2026-12-01',
    originalUrl: 'https://arxiv.org/abs/2612.00642',
    authors: 'Junoh Jung , Riccardo Balin , Emil Constantinescu',
    summary: '针对圆柱绕流的长期积分，让 agent 在物理求解器与学习模型之间切换，兼顾稳定性与速度。',
    image: ''
  },
  {
    slug: '2612-01303',
    title: '让小型语言模型把自然语言写成可验证的数值求解器',
    originalTitle: 'Verified Numerics from Natural Language: Teaching a Small Language Model to Write Groundwater-Flow Solvers',
    source: 'arXiv',
    category: '物质与工程',
    date: '2026-12-01',
    originalUrl: 'https://arxiv.org/abs/2612.01303',
    authors: 'Binyao Guo , Honghui Du',
    summary: '训练小模型从英文问题描述直接生成地下水流动求解器，并用收敛阶等指标验证代码正确，而不只是「能跑」。',
    image: '/articles/2612.01303.webp',
    featured: true,
  },
  {
    slug: '2612-02894',
    title: '把 AI 预测当作辅助信息，改进 A/B 实验',
    originalTitle: 'Forecast Information: A Practitioner\'s Guide to Incorporating AI Predictions Into Empirical Measurement',
    source: 'arXiv',
    category: '社会科学',
    date: '2026-12-01',
    originalUrl: 'https://arxiv.org/abs/2612.02894',
    authors: 'Ryan Kessler , Dmitry Taubinsky',
    summary: '给出统计框架，用模型预测作为辅助变量降低实验成本，并说明偏差与方差的条件。',
    image: '',
    featured: true,
  },
  {
    slug: '2612-02884',
    title: '能干的智能体，粘不住的工具：一次组织内推广实验',
    originalTitle: 'Capable Agents, Sticky Tools: Tool-Diffusion Experiments with LLM Agents Inspired by a South Korean Public-Sector AI Champion Program',
    source: 'arXiv',
    category: '社会科学',
    date: '2026-12-01',
    originalUrl: 'https://arxiv.org/abs/2612.02884',
    authors: 'Wooyoung Kim , Jui Park , Hosang Shin',
    summary: '模拟组织培养「AI 骨干」的过程，指出工具从被创建到被同事真正使用之间的断点。',
    image: ''
  },
  {
    slug: '2612-02268',
    title: '未来的 AI 法官与欧洲人权公约下的公平审判权',
    originalTitle: 'AI Judges in Courts of the Future and the Right to a Fair Trial in the ECHR',
    source: 'arXiv',
    category: '社会科学',
    date: '2026-12-01',
    originalUrl: 'https://arxiv.org/abs/2612.02268',
    authors: 'Vytautas Mizaras , Paulius Jurcys , Mark Fenwick , Brian D. Earp , Souichirou Kozuka , Sebastian Porsdam Mann , Yogesh K. Dwivedi',
    summary: '不把「AI 取代法官」当作既定事实，而是分析它在何种边界内会侵蚀公平审判等法治价值。',
    image: ''
  },
  {
    slug: '2612-02724',
    title: '算法固化：生成式技术如何嵌入文化生产',
    originalTitle: 'Algorithmic entrenchment: the embedding of AI in cultural production',
    source: 'arXiv',
    category: '人文与艺术',
    date: '2026-12-01',
    originalUrl: 'https://arxiv.org/abs/2612.02724',
    authors: 'Mauricio Figueroa',
    summary: '提出「算法固化」概念，描述生成系统从工具变成文化生产制度性前提的过程。',
    image: ''
  },
  {
    slug: '2612-00567',
    title: '等变神经网络增强的极化力场：以水为例',
    originalTitle: 'Equivariant Neural Network-Augmented Polarizable Force Fields for Solvent Simulations: Water as an Example',
    source: 'arXiv',
    category: '物质与工程',
    date: '2026-11-30',
    originalUrl: 'https://arxiv.org/abs/2612.00567',
    authors: 'Anoop Ajaya Kumar Nair , Moritz Sallermann , Magnus Andreas Hilduberg Christiansen , Hannes Jónsson , Elvar Örn Jónsson',
    summary: '在没有显式多体项的情况下同时刻画长程自洽极化响应与短程量子效应，提升水体系模拟精度。',
    image: '/articles/2612.00567.webp'
  },
  {
    slug: '2611-41464',
    title: 'AI-Q：为物质点法学习求积重建',
    originalTitle: 'AI-Q: Quadrature by Learned Reconstruction for the Material Point Method',
    source: 'arXiv',
    category: '物质与工程',
    date: '2026-11-30',
    originalUrl: 'https://arxiv.org/abs/2611.41464',
    authors: 'Yupeng Jiang , Minchen Li',
    summary: '把物质点的积分精度与粒子分布解耦，用学习到的重建方法降低 MPM 的积分误差。',
    image: ''
  },
  {
    slug: '2611-41340',
    title: '在一维磁流体逆问题中检验物理信息神经网络',
    originalTitle: 'Validation of Physics-Informed Neural Networks in a One-Dimensional Magnetohydrodynamic Inverse Problem',
    source: 'arXiv',
    category: '地球与环境',
    date: '2026-11-30',
    originalUrl: 'https://arxiv.org/abs/2611.41340',
    authors: 'T. D. Sandnes , L. Chen , D. P. Cummins , C. J. Davies , J. Li , P. W. Livermore',
    summary: '用不完备观测加控制方程重建物理状态，给出 PINN 在该逆问题上的适用范围与失效情形。',
    image: '/articles/2611.41340.webp'
  },
  {
    slug: 'msr-unlearn',
    title: '遗忘，还是只是藏起来了？对 AI 模型「遗忘」的压力测试',
    originalTitle: 'Forgotten, or just hidden? Stress testing how AI models unlearn',
    source: 'Microsoft Research',
    category: '数学与计算',
    date: '2026-11-30',
    originalUrl: 'https://www.microsoft.com/en-us/research/blog/forgotten-or-just-hidden-stress-testing-how-ai-models-unlearn/',
    authors: 'Microsoft Research',
    summary: '微软研究院换了一套提问方式重测模型遗忘：标准测试显示已忘掉的信息，在策略性提问下仍可能被取出，说明现有遗忘评估存在盲区。',
    image: ''
  },
  {
    slug: '2611-39819',
    title: 'PhysCARD：物理约束的反应扩散学习用于长时间电生理仿真',
    originalTitle: 'PhysCARD: Physics-Grounded Reaction-Diffusion Learning for Long-Horizon Electrophysiology Simulation in Cardiac Digital Twins',
    source: 'arXiv',
    category: '物质与工程',
    date: '2026-11-29',
    originalUrl: 'https://arxiv.org/abs/2611.39819',
    authors: 'Anh Vu Tran , Ziheng Deng , Yilin Lyu , Mengxiao Wang , Vivek Muthurangu , Mark YY Chan , Ching-Hui Sia , Lei Li',
    summary: '神经代理在长时间推演上容易漂移，本文把动作电位传播的动力学结构作为约束固定住，改善心脏数字孪生的长程仿真。',
    image: '/articles/2611.39819.webp'
  },
  {
    slug: '2611-39241',
    title: '时序神经 PDE 求解器的高频不稳定控制',
    originalTitle: 'Towards Control of High-Frequency Instabilities in Sequential-in-Time Neural PDE Solvers',
    source: 'arXiv',
    category: '物质与工程',
    date: '2026-11-29',
    originalUrl: 'https://arxiv.org/abs/2611.39241',
    authors: 'Mikhail Kuvakin , Luis Lehner , Di Luo , Huan Yang',
    summary: '高频模态失控会让不适定方程的数值演化崩掉，本文给出针对该问题的控制手段，并讨论有效场论与广义相对论扩展中的情形。',
    image: '/articles/2611.39241.webp'
  },
  {
    slug: '2611-39869',
    title: '多群中子扩散的群相关网格与 Richardson 外推',
    originalTitle: 'The Human Guarantee: An open letter from emerging geoscientists on adapting to the generative AI revolution',
    source: 'arXiv',
    category: '物质与工程',
    date: '2026-11-29',
    originalUrl: 'https://arxiv.org/abs/2611.39869',
    authors: 'Davide Zaccagnino , Himanshu Agrawal , Malik Adam Alddoum Adam , José Antonio Bayona , Eric Beaucé , Emanuele Biondini , Pavlos Bonatis , Emanuele Bozzi , Gaspa',
    summary: '在降散射多群扩散中，上游群的离散误差会进入下游群源项，本文给出误差传播的界与网格设计方法。',
    image: ''
  },
  {
    slug: '2611-40168',
    title: '用生成模型刻画裂缝网络并做几何感知代理',
    originalTitle: 'Generative Model-Based Parameterization and Geometry-Aware Surrogate Model for Fracture Network Inversion',
    source: 'arXiv',
    category: '地球与环境',
    date: '2026-11-29',
    originalUrl: 'https://arxiv.org/abs/2611.40168',
    authors: 'Weiquan Ouyang , Su Jiang',
    summary: '把裂缝几何的不确定性与连通性对流动的影响放进贝叶斯反演框架，减少对密集观测的依赖。',
    image: '/articles/2611.40168.webp'
  },
  {
    slug: '2611-39336',
    title: '有 AI 预测时的设计型推断',
    originalTitle: 'Design-Based Inference with AI Predictions',
    source: 'arXiv',
    category: '社会科学',
    date: '2026-11-29',
    originalUrl: 'https://arxiv.org/abs/2611.39336',
    authors: 'Victor Chernozhukov , Jiaxuan Li , Anqi Ni , Ali Hortaçsu , Bohan Zhang',
    summary: '在标签稀缺时利用研究设计给出的 Riesz 表示权重，把预测与真实标签组合成无偏估计。',
    image: ''
  },
  {
    slug: '2611-38608',
    title: '合成被试能替代真实实验吗：两次疫苗推广实验的证据',
    originalTitle: 'Synthetic Participants for Real Interventions: The Limits of Augmenting Behavioral RCTs with Fine-Tuned LLMs',
    source: 'arXiv',
    category: '社会科学',
    date: '2026-11-28',
    originalUrl: 'https://arxiv.org/abs/2611.38608',
    authors: 'Tommaso Batistoni , Martina Beretta , Raymond Low , Ariele Niccoli , Raymond Duch',
    summary: '在两项现场实验中检验 LLM 模拟被试的两种用途，指出其在预测干预效果上的边界。',
    image: ''
  },
  {
    slug: '2611-38250',
    title: '广谱抗病毒数据库 BSA-DB',
    originalTitle: 'Broad-spectrum antiviral database (BSA-DB): a curated collection of broad-spectrum antiviral agents assembled by large language model mining and expert curation',
    source: 'arXiv',
    category: '生命与医学',
    date: '2026-11-27',
    originalUrl: 'https://arxiv.org/abs/2611.38250',
    authors: 'Hovhannes Matevosyan , Narek Petrosyan , Levon Kharatyan , Iren Okminyan , Arman Kharatyan , Astghik Hakobyan , Vardan Harutyunyan , Mher Matevosyan , Hovakim Z',
    summary: '面向 WHO 研发蓝图优先病原体整理的广谱抗病毒数据资源，为快速药物发现提供可查询的起点。',
    image: ''
  },
  {
    slug: '2611-35681',
    title: '地热储能的社会接受度与信息级联模拟',
    originalTitle: 'Simulation of Social Acceptance and Information Cascades in Aquifer Thermal Energy Storage (ATES) Adoption: A Multiplex Agent-Based Modeling Approach',
    source: 'arXiv',
    category: '社会科学',
    date: '2026-11-26',
    originalUrl: 'https://arxiv.org/abs/2611.35681',
    authors: 'Yasunobu Wakashiro',
    summary: '用模拟方法刻画公众对含水层热能储存的反对如何形成与扩散，为技术推广提供评估工具。',
    image: ''
  },
  {
    slug: '2611-33985',
    title: 'MolGPAO：用八叉树自回归生成类药分子',
    originalTitle: 'MolGPAO: Molecular Generative Pre-trained Autoregressive Octrees with Seamless Speculative Decoding',
    source: 'arXiv',
    category: '生命与医学',
    date: '2026-11-25',
    originalUrl: 'https://arxiv.org/abs/2611.33985',
    authors: 'Shangqian Chen , Guojiang Zhao , Zheng Cheng , Jiankun Wang , Hongshuai Wang , Zhifeng Gao , Linfeng Zhang',
    summary: '在自适应三维八叉树上自回归生成原子，把复杂度从平方级降到 N log N，并给出解决碎片化键拼接的推测解码方案。',
    image: ''
  },
  {
    slug: '2611-35294',
    title: '让前沿大模型设计算法：最小缺失词的新解法',
    originalTitle: 'Minimal Absent Words Ten Years Later: Old Computers, New Algorithms, and a Frontier Large Language Model',
    source: 'arXiv',
    category: '生命与医学',
    date: '2026-11-25',
    originalUrl: 'https://arxiv.org/abs/2611.35294',
    authors: 'Nicolas Innocenti',
    summary: '由 Claude 设计的最小缺失词算法比现有可获得的程序快一到两个数量级，作者同时讨论了这种「模型做算法设计」能否稳定复现。',
    image: '',
    featured: true,
  },
  {
    slug: '2611-33740',
    title: 'DNA 结合蛋白结合/解离动力学中的排斥与内部结构',
    originalTitle: 'Exclusion and internal structure in the association/dissociation kinetics of DNA-binding proteins in the fast diffusion limit',
    source: 'arXiv',
    category: '生命与医学',
    date: '2026-11-25',
    originalUrl: 'https://arxiv.org/abs/2611.33740',
    authors: 'Xiangting Li , Tom Chou',
    summary: '讨论扩散中经历非特异性吸附解离的蛋白存在多种构象时，平衡结合理论与动力学描述为何会给出不一致的结论。',
    image: ''
  },
  {
    slug: '2611-34423',
    title: '让 AI 读会议纪要：FOMC 辩论与增长风险',
    originalTitle: 'Reading the Room with AI: FOMC Deliberation and Growth-at-Risk',
    source: 'arXiv',
    category: '社会科学',
    date: '2026-11-25',
    originalUrl: 'https://arxiv.org/abs/2611.34423',
    authors: 'Alvaro Ortiz , Tomasa Rodrigo (BBVA Research)',
    summary: '从会议纪要中抽取辩论维度并加入增长分位数模型，说明政策讨论本身携带预测信息。',
    image: ''
  },
  {
    slug: '2611-33450',
    title: 'APEX：把集合预报实验交给智能体的平台',
    originalTitle: 'APEX: Agentic Platform for Ensemble eXploration',
    source: 'arXiv',
    category: '地球与环境',
    date: '2026-11-24',
    originalUrl: 'https://arxiv.org/abs/2611.33450',
    authors: 'Xiaodong Luo',
    summary: '针对地下模型的历史拟合与预测，让 agent 组织并比较多组实验配置，而不是只看单次运行。',
    image: ''
  },
  {
    slug: '2611-35015',
    title: 'PathGround：给大模型的通路解读做三项审计',
    originalTitle: 'PathGround: Auditing Existence, Gene Support, and Overclaim in LLM Pathway Interpretation',
    source: 'arXiv',
    category: '生命与医学',
    date: '2026-11-23',
    originalUrl: 'https://arxiv.org/abs/2611.35015',
    authors: 'Ye Ye',
    summary: '把「通路名对不对」拆成存在性、基因支持与过度推断三项分别打分，避免名称相似掩盖真正的生物学错误。',
    image: ''
  },
]
