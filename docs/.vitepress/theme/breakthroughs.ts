/**
 * AI4S 重大突破时间线数据
 *
 * 收录标准：有正式论文或官方公告可查、有明确时间、对「AI 用于科学研究」这件事
 * 有方法层面的推进。每条必须给出可点开的出处。
 *
 * 注意：日期统一用「年-月」粒度，避免用不确定的日造成假精确。
 * 新增条目请插到对应位置（数组本身按时间倒序），并更新页脚验证日期。
 */
export interface Breakthrough {
  /** 年-月，如 2025-05 */
  date: string
  title: string
  /** 主导机构 */
  org: string
  summary: string
  tags: string[]
  sourceLabel: string
  sourceUrl: string
}

export const breakthroughs: Breakthrough[] = [
  {
    date: '2025-05',
    title: 'AlphaEvolve：LLM 进化搜索改进了 56 年未动的矩阵乘法',
    org: 'Google DeepMind',
    summary:
      '把大模型与进化搜索结合，自动设计算法。它找到 4×4 复数矩阵乘法只需 48 次标量乘法——这是自 1969 年 Strassen 的 49 次以来首次改进，同时还能优化数据中心调度与芯片设计。',
    tags: ['数学', '算法', '自动发现'],
    sourceLabel: 'DeepMind 博客',
    sourceUrl: 'https://deepmind.google/discover/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/'
  },
  {
    date: '2025-02',
    title: 'AlphaGeometry2：IMO 几何题解决率超过金牌选手平均',
    org: 'Google DeepMind',
    summary:
      '在扩展版 IMO 几何题库上达到 84% 的解决率，首次在几何这一项上超过人类金牌选手的平均水平，说明神经符号方法在严格推理任务上仍然有效。',
    tags: ['数学', '定理证明'],
    sourceLabel: 'arXiv 2502.03544',
    sourceUrl: 'https://arxiv.org/abs/2502.03544'
  },
  {
    date: '2025-01',
    title: 'MatterGen：生成式模型直接设计稳定无机材料',
    org: 'Microsoft Research',
    summary:
      '用扩散模型按目标性质生成晶体结构，而不是先筛选再验证。研究团队把生成的候选送进实验室，合成了包括 TaCr2O6 在内的新材料，把「设计—合成」的循环压到几天。',
    tags: ['材料', '生成模型'],
    sourceLabel: 'Nature',
    sourceUrl: 'https://www.nature.com/articles/s41586-024-08249-4'
  },
  {
    date: '2025-01',
    title: 'ESM3：生成跨越 5 亿年进化尺度的新荧光蛋白',
    org: 'EvolutionaryScale / Arc Institute',
    summary:
      '蛋白质语言模型在序列、结构与功能三个维度上联合训练，生成的 esmGFP 与已知天然荧光蛋白序列相差约 58%——相当于跨越数亿年进化距离的蛋白质，且真的能发出荧光。',
    tags: ['蛋白质', '生成模型'],
    sourceLabel: 'Science',
    sourceUrl: 'https://www.science.org/doi/10.1126/science.ads0018'
  },
  {
    date: '2024-10',
    title: '诺贝尔化学奖授予蛋白设计与结构预测',
    org: '瑞典皇家科学院',
    summary:
      '一半授予 David Baker（计算蛋白设计），一半授予 Demis Hassabis 与 John Jumper（AlphaFold 蛋白结构预测）。这是 AI for Science 最直接的一次学科认可。',
    tags: ['里程碑', '蛋白质'],
    sourceLabel: 'NobelPrize.org',
    sourceUrl: 'https://www.nobelprize.org/prizes/chemistry/2024/summary/'
  },
  {
    date: '2024-05',
    title: 'AlphaFold 3：从蛋白质扩展到分子复合物',
    org: 'Google DeepMind / Isomorphic Labs',
    summary:
      '把结构预测从单一蛋白扩展到蛋白—DNA/RNA—配体—离子组成的复合物，精度大幅提升，直接影响药物设计流程。同年 11 月开放代码（权重未公开）。',
    tags: ['蛋白质', '药物设计'],
    sourceLabel: 'Nature',
    sourceUrl: 'https://www.nature.com/articles/s41586-024-07487-w'
  },
  {
    date: '2024-01',
    title: 'AlphaGeometry：用神经符号系统解 IMO 几何题',
    org: 'Google DeepMind',
    summary:
      '语言模型负责提出辅助构造，符号引擎负责严格推导，解出 30 道 IMO 几何题中的 25 道，接近金牌选手水平。它证明了「LLM + 形式化验证」这条路线可行。',
    tags: ['数学', '定理证明'],
    sourceLabel: 'Nature',
    sourceUrl: 'https://www.nature.com/articles/s41586-023-06747-5'
  },
  {
    date: '2023-12',
    title: 'FunSearch：LLM 与程序搜索一起发现了新的数学构造',
    org: 'Google DeepMind',
    summary:
      '让模型生成程序、由评估器打分、再迭代演化。它在 cap set 问题上找到了超越已知构造的新下界，是「LLM 参与数学发现」较早的硬证据。',
    tags: ['数学', '自动发现'],
    sourceLabel: 'Nature',
    sourceUrl: 'https://www.nature.com/articles/s41586-023-06924-6'
  },
  {
    date: '2023-11',
    title: 'GNoME：一次预测 220 万种稳定晶体',
    org: 'Google DeepMind',
    summary:
      '用图神经网络做晶体结构预测，产出 220 万个稳定材料候选，其中 736 种已被实验合成验证。材料发现从「一个一个试」变成「先算一遍再挑」。',
    tags: ['材料', '图神经网络'],
    sourceLabel: 'Nature',
    sourceUrl: 'https://www.nature.com/articles/s41586-023-06735-9'
  },
  {
    date: '2023-11',
    title: 'GraphCast：10 天全球天气预报跑赢业务系统',
    org: 'Google DeepMind',
    summary:
      '在 1380 项指标中的 90% 上优于 ECMWF 的 HRES 业务预报系统，且在单机上几十秒出结果。中期天气预报由此成为 AI4S 落地最扎实的场景之一。',
    tags: ['气象', '地球科学'],
    sourceLabel: 'Science',
    sourceUrl: 'https://www.science.org/doi/10.1126/science.adi2336'
  },
  {
    date: '2023-09',
    title: 'AlphaMissense：给 7100 万个错义突变判致病性',
    org: 'Google DeepMind',
    summary:
      '对全部人类可能的错义突变做致病性预测，其中 89% 被分类为可能良性或可能致病。临床遗传学里「意义不明的变异」第一次有了大规模的概率参考。',
    tags: ['基因组', '医学'],
    sourceLabel: 'Science',
    sourceUrl: 'https://www.science.org/doi/10.1126/science.adg7492'
  },
  {
    date: '2023-07',
    title: 'RFdiffusion：用扩散模型从头设计蛋白质',
    org: '华盛顿大学 Baker Lab',
    summary:
      '把图像生成里的扩散模型搬到蛋白质骨架上，可以按需求设计结合蛋白、对称组装体。它让「设计一个能结合目标分子的蛋白」变成几天的计算任务。',
    tags: ['蛋白质', '扩散模型'],
    sourceLabel: 'Nature',
    sourceUrl: 'https://www.nature.com/articles/s41586-023-06415-8'
  },
  {
    date: '2022-10',
    title: 'AlphaTensor：用强化学习发现更快的矩阵乘法算法',
    org: 'Google DeepMind',
    summary:
      '把算法搜索变成单人游戏，为 4×4 模 2 矩阵乘法找到 47 次乘法的方案（原为 49 次）。这是「AI 发现新的基础算法」第一次被严肃对待。',
    tags: ['数学', '算法'],
    sourceLabel: 'Nature',
    sourceUrl: 'https://www.nature.com/articles/s41586-022-05172-4'
  },
  {
    date: '2022-02',
    title: '深度强化学习控制托卡马克等离子体',
    org: 'DeepMind / EPFL',
    summary:
      '在 TCV 托卡马克上学习控制策略，实时调节磁场位形，把等离子体稳定在多种形态。聚变控制这种「调参调到怀疑人生」的工程问题，第一次交给学习型控制器。',
    tags: ['核聚变', '控制'],
    sourceLabel: 'Nature',
    sourceUrl: 'https://www.nature.com/articles/s41586-021-04301-9'
  },
  {
    date: '2021-07',
    title: 'AlphaFold 2 开源：结构预测成为常规工具',
    org: 'DeepMind',
    summary:
      '方法论文与代码同时公开，蛋白质结构预测从少数实验室的专长变成全行业的基础设施。此后两年内，结构数据库被补上了两亿多个条目。',
    tags: ['蛋白质', '开放科学'],
    sourceLabel: 'Nature',
    sourceUrl: 'https://www.nature.com/articles/s41586-021-03819-2'
  },
  {
    date: '2020-11',
    title: 'AlphaFold 2 在 CASP14 达到接近实验的精度',
    org: 'DeepMind',
    summary:
      '在第 14 届蛋白质结构预测关键评估中，中位 GDT 达到 92.4，与实验结构的差距接近测量误差。这条时间线普遍被视作「AI for Science」的起点事件。',
    tags: ['蛋白质', '里程碑'],
    sourceLabel: 'CASP14 官方结果',
    sourceUrl: 'https://predictioncenter.org/casp14/'
  }
]
