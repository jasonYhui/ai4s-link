/**
 * 近一年 AI4S 突破（2025-12 起）
 *
 * 来源：Nature Machine Intelligence / Nature Computational Science 的论文页，
 * 逐条取原文标题、发表日期与摘要后写中文摘要；日期与链接均可点开核对。
 * impact 为本站判断（突破 / 重要进展），口径是「有没有把某个科研环节的能力边界推过去」。
 */
export interface BreakthroughRecent {
  date: string
  title: string
  titleEn: string
  summary: string
  category: string
  impact: '突破' | '重要进展'
  journal: string
  url: string
}

export const recentCategories = ['全部', '生命与医学', '物质与工程', '数学与计算', '地球与环境', '社会科学', '通用科研方法']

export const recentBreakthroughs: BreakthroughRecent[] = [
  {
    date: '2026-12-24',
    title: 'dEVA：不用天然模板从头设计出双锌金属酶，水解磷酸酯的速率增强与天然磷酸酯酶相当',
    titleEn: 'Zero-shot de novo design of a metalloenzyme',
    summary: '斯坦福大学 Po-Ssu Huang 团队与洛桑联邦理工学院（EPFL）等合作，用遗传算法同时优化两个目标：序列与骨架是否匹配（LigandMPNN）、位点上能否留住催化金属（Metal3D-Cat），不预设催化基序，也不用天然模板和进化信息。得到的双锌酶 desB 能水解磷酸单酯和磷酸二酯，速率增强最高达 3×10¹³ 倍，与已表征的天然磷酸酯酶相当；2.29 Å 晶体结构（PDB 36BS）证实了 TIM 桶折叠和双锌位点。代码 MIT 开源（ProteinDesignLab/dEVA，后续维护在 gelnesr/dEVA），可换成别的打分目标。局限：活性用模型底物测得，活性口袋开放、对底物不挑剔，还不是专一的酶；同一方法另外设计的 8 个锌结合蛋白，多数亲和力较弱。',
    category: '生命与医学',
    impact: '突破',
    journal: 'Science',
    url: 'https://www.science.org/doi/10.1126/science.aej3009'
  },
  {
    date: '2026-12-24',
    title: '从头设计的蛋白引导骨矿物质生长，并把它限制在环、管、片状结构里',
    titleEn: 'Templating and confining calcium phosphate mineralization within designed protein assemblies',
    summary: '华盛顿大学 David Baker 团队用 RFdiffusion、ProteinMPNN 等工具，设计出内壁与羟基磷灰石（骨和牙的主要矿物）特定晶面化学互补的蛋白，再拼成寡聚体、纳米管和二维阵列，让矿物在预定空腔里生长，形状由蛋白结构决定。冷冻电镜结构与设计模型的单体偏差约 1.1 Å；矿化后纳米管的杨氏模量从约 5.1 MPa 升到 16.8 MPa；加入人干细胞来源的牙类器官后，矿物沉积在成釉细胞顶端一侧。设计脚本、结构和序列在 Zenodo 与 GitHub（tracyyu2/hap_mineralization）公开。局限：都是纳米尺度的体外实验，离骨和牙的修复还远。',
    category: '物质与工程',
    impact: '重要进展',
    journal: 'Science',
    url: 'https://www.science.org/doi/10.1126/science.aef2946'
  },
  {
    date: '2026-12-24',
    title: '从头设计的蛋白模板引导氧化锌和赤铁矿生长，这类金属氧化物不见于生物体系',
    titleEn: 'Programmed mineralization of metal oxides by de novo–designed protein templates',
    summary: 'David Baker 团队的姊妹论文，把计算设计和筛选结合起来，寻找能引导特定金属氧化物生长的蛋白界面。找到两种界面，能在通常生成磁铁矿的条件下促成赤铁矿；另有三种界面能促使氧化锌成核，而同样条件下传统的氧化锌结合肽和对照蛋白都不起作用。把氧化锌界面排在蛋白纳米笼内壁后，冷冻电镜在界面旁看到了很可能是氧化锌的原子密度。作者认为，除了静电作用，蛋白可能还靠排列离子和水分子来引导矿化。这为做蛋白与半导体氧化物的杂化材料提供了一条路，目前还没有做成器件。',
    category: '物质与工程',
    impact: '重要进展',
    journal: 'Science',
    url: 'https://www.science.org/doi/10.1126/science.aef4193'
  },
  {
    date: '2026-12-16',
    title: 'IDPFold2：一个模型同时生成折叠区、无序区和多结构域蛋白的构象系综',
    titleEn: 'Conformational ensemble prediction for multidomain proteins and complexes',
    summary: '上海交通大学陈海峰团队与哥本哈根大学 Lindorff-Larsen 团队的生成模型，在流匹配框架里加入混合专家结构，把不同区域的残基分给不同专家网络，只用序列就能生成折叠域、无序区和多结构域蛋白的构象系综，并扩展到复合物。在 439 个有 SAXS 数据、659 个有 NMR 化学位移的蛋白上优于现有深度学习方法；用 4 块昇腾 910B 生成 1,000 个构象约 3.3 分钟。代码（MIT）、权重和训练数据开放。局限：只给独立的构象快照，没有动力学路径；CASP16 的 8 个系综目标里只有 3 个采样到参考构象；复合物结合模式多数情况下不如 AlphaFold3 和 Protenix。',
    category: '生命与医学',
    impact: '突破',
    journal: 'Nature',
    url: 'https://www.nature.com/articles/s41586-026-11440-4'
  },
  {
    date: '2026-12-16',
    title: 'ProteinSage：训练时引入结构先验、推理只用序列，在宏基因组里找到 6 个新的光驱动质子泵',
    titleEn: 'From implicit learning to explicit structural constraints for efficient protein language modeling',
    summary: '北京大学与百图生科（BioMap）的蛋白语言模型，预训练时用 AlphaFold 数据库预测的残基邻近关系指导遮盖和学习目标，推理时只需要序列。在结构相关和通用蛋白基准上，用少得多的数据和算力达到相当或更好的成绩。团队用它筛查约 2 亿条宏基因组序列中的多次跨膜蛋白，挑出 6 个此前没被表征的视紫红质样蛋白，实验证实都是光驱动质子泵；作者估算同样规模如果先逐条做 AlphaFold2 结构预测，约需单卡 380 年。代码 Apache-2.0，650M 权重在 Hugging Face（CC BY-NC 4.0，仅限非商业）。',
    category: '生命与医学',
    impact: '重要进展',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01344-3'
  },
  {
    date: '2026-12-09',
    title: 'RaDaR：开源推理模型在随机对照试验中把医生罕见病诊断准确率提高 21.4 个百分点',
    titleEn: 'A reasoning large language model for rare-disease diagnosis: a randomized AI physician-assistance trial',
    summary: '清华大学与北京协和医院等团队的 320 亿参数推理模型，用 49,170 例公开病例和 104,666 例合成病例训练，在公开基准和 4 个外部验证集上超过包括 671B DeepSeek-R1 在内的受评开源模型。随机对照试验中，用 RaDaR 辅助的医生诊断准确率比只用网络搜索高 21.4 个百分点（49.4% 对 28.0%）；回顾性队列里 61.1% 的病例模型早于医生把最终诊断排进前五，平均提前 1.9 个月。权重、训练数据和代码开源（Apache-2.0），可本地部署。局限：试验用 50 个截断的既往病例、76 名志愿医生完成，不是真实接诊；用 RaDaR 的医生答错时更常高度自信（65.9% 对 27.1%）。',
    category: '生命与医学',
    impact: '突破',
    journal: 'Nature Medicine',
    url: 'https://www.nature.com/articles/s41591-026-04765-0'
  },
  {
    date: '2026-12-07',
    title: 'RFDpoly 与 NA-MPNN：从头设计从蛋白扩展到 RNA 与核蛋白复合物',
    titleEn: 'De novo design of RNA and nucleoprotein complexes',
    summary: 'Baker 团队的扩散模型 RFDpoly 生成全新的 RNA、DNA 与蛋白-核酸三维骨架，配套的 NA-MPNN 再设计碱基序列。50 个 RNA 设计经 SHAPE-seq 检验，42 个达到目标阈值，电镜确认整体折叠；一个蛋白-DNA 复合物的晶体结构与设计模型仅差 1.76 Å。代码和权重已开源。',
    category: '生命与医学',
    impact: '突破',
    journal: 'Nature Methods',
    url: 'https://www.nature.com/articles/s41592-026-03340-2'
  },
  {
    date: '2026-12-02',
    title: 'PEINT：模拟整条蛋白序列的演化',
    titleEn: 'A general framework for modelling realistic protein evolution in time',
    summary: '编码器—解码器 Transformer 直接从未比对序列学习替换与插入缺失，摆脱位点独立和比对误差的假设；沿系统发育树模拟出的碳酸酐酶变体经实验验证仍有酶活。',
    category: '生命与医学',
    impact: '突破',
    journal: 'Nature',
    url: 'https://www.nature.com/articles/s41586-026-11370-1'
  },
  {
    date: '2026-11-27',
    title: 'ProDiT：按指定功能与构象状态生成蛋白',
    titleEn: 'Generating proteins with computationally predicted functions and multiple states via multimodal diffusion',
    summary: '多模态扩散模型同时建模序列与结构，能按「想要的功能 + 多个构象状态」生成蛋白，把设计目标从「像天然蛋白」推到「按功能下单」。',
    category: '生命与医学',
    impact: '突破',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01329-2'
  },
  {
    date: '2026-11-27',
    title: '长上下文 RNA 生成基础模型',
    titleEn: 'A long-context generative foundation model for versatile RNA design',
    summary: '把上下文窗口拉长后，RNA 生成模型第一次能做长序列、可控的功能设计，而不只是短片段拼接。',
    category: '生命与医学',
    impact: '突破',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01321-w'
  },
  {
    date: '2026-11-26',
    title: 'MatInvent：少量标注也能做逆向材料设计',
    titleEn: 'Accelerating inverse materials design using generative diffusion models with reinforcement learning',
    summary: '用扩散模型加强化学习替代上万条标注数据，把「给定性能反推结构」的成本降一个量级。',
    category: '物质与工程',
    impact: '突破',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01334-5'
  },
  {
    date: '2026-11-16',
    title: '给 LLM 加认知约束，才更像真人群体',
    titleEn: 'Cognitive grounding improves LLM simulation of collective human behavior',
    summary: '「回答得像人」不等于「决策过程像人」；加入认知建模后，智能体交互出的集体结果才与真实人群一致。',
    category: '社会科学',
    impact: '重要进展',
    journal: 'NCSS',
    url: 'https://www.nature.com/articles/s43588-026-01080-z'
  },
  {
    date: '2026-10-13',
    title: 'AMIFound：一个模型修各种医学影像退化',
    titleEn: 'An all-in-one foundation model for multimodal medical image restoration and enhancement',
    summary: '把噪点、运动伪影、低剂量、模态差异统一到一个基础模型处理，替代一堆专用小模型。',
    category: '生命与医学',
    impact: '重要进展',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01310-z'
  },
  {
    date: '2026-09-28',
    title: '概率机器学习做区域气候风险降尺度',
    titleEn: 'Regional climate risk assessment from climate models using probabilistic machine learning',
    summary: '用概率模型替代昂贵的物理降尺度，把全球气候模式的分辨率缺口补到区域决策可用的尺度。',
    category: '地球与环境',
    impact: '突破',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01308-7'
  },
  {
    date: '2026-09-10',
    title: 'MatBrain：两个小模型协作的晶体材料智能体',
    titleEn: 'A collaborative agent with two lightweight synergistic models for autonomous crystal materials research',
    summary: '不靠千亿参数，用两个专门化小模型分工协作，完成晶体材料研究中的检索与工具调用。',
    category: '物质与工程',
    impact: '重要进展',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01298-6'
  },
  {
    date: '2026-09-03',
    title: '量子神经算子：表达能力与量子比特成本的再权衡',
    titleEn: 'Quantum neural operators with implicit quadratic frame and expressivity advantages',
    summary: '带隐式二次框架的量子神经算子，解 PDE 时用更少量子比特换取可证明的表达能力优势。',
    category: '数学与计算',
    impact: '重要进展',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01289-7'
  },
  {
    date: '2026-07-13',
    title: '蛋白适应度预测的缩放规律',
    titleEn: 'Understanding language model scaling for protein fitness prediction',
    summary: '系统检验「模型越大越好」在蛋白适应度预测上是否成立，给出何时该扩规模、何时无效的判断依据。',
    category: '生命与医学',
    impact: '重要进展',
    journal: 'NCSS',
    url: 'https://www.nature.com/articles/s43588-026-01010-z'
  },
  {
    date: '2026-07-10',
    title: '局部赝势让神经网络量子蒙特卡洛可用于真实材料',
    titleEn: 'Empowering neural network-based quantum Monte Carlo with local pseudopotentials',
    summary: '此前只能算小体系，引入局部赝势后能处理含重元素的真实材料，计算量不再爆炸。',
    category: '物质与工程',
    impact: '突破',
    journal: 'NCSS',
    url: 'https://www.nature.com/articles/s43588-026-01008-7'
  },
  {
    date: '2026-06-11',
    title: 'ConfSeq：把三维分子构象变成语言模型能读的序列',
    titleEn: 'Bridging three-dimensional molecular structures and artificial intelligence with a conformation description language',
    summary: '设计构象的 token 化表示，让 LLM 第一次能直接处理三维分子构象信息。',
    category: '数学与计算',
    impact: '重要进展',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01250-8'
  },
  {
    date: '2026-05-18',
    title: '用机器学习加患者来源肿瘤数据找免疫治疗新靶点',
    titleEn: 'Immunotherapy drug target identification using machine learning and patient-derived tumour explant validation',
    summary: '针对免疫治疗响应率低的人群，从患者来源数据里筛出可绕过耐药机制的新靶点。',
    category: '生命与医学',
    impact: '重要进展',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01201-3'
  },
  {
    date: '2026-04-30',
    title: 'DeepSeMS：从全球海洋微生物组里挖次级代谢产物',
    titleEn: 'DeepSeMS: revealing the hidden biosynthetic potential of the global ocean microbiome with a large language model',
    summary: '用深度学习从宏基因组预测生物合成基因簇的产物，把「未培养微生物」的化学潜力变成可搜索的库。',
    category: '生命与医学',
    impact: '突破',
    journal: 'NCSS',
    url: 'https://www.nature.com/articles/s43588-026-00983-1'
  },
  {
    date: '2026-04-29',
    title: '天然产物小分子基础模型',
    titleEn: 'Pretraining a foundation model for small-molecule natural products',
    summary: '为天然产物专门预训练基础模型，摆脱「一个下游任务训一个模型」的做法。',
    category: '生命与医学',
    impact: '重要进展',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01226-8'
  },
  {
    date: '2026-04-24',
    title: '材料科学的多模态大模型',
    titleEn: 'A multimodal large language model for materials science',
    summary: '把晶体结构与文本知识一起喂进多模态 LLM，用于无机材料的性质理解与预测。',
    category: '物质与工程',
    impact: '重要进展',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01214-y'
  },
  {
    date: '2026-04-23',
    title: '代数语言模型做三维超材料逆向设计',
    titleEn: 'Algebraic language models for inverse design of metamaterials via diffusion transformers',
    summary: '用扩散 Transformer 加代数表示，绕开三维超材料逆向设计的组合爆炸。',
    category: '物质与工程',
    impact: '重要进展',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01218-8'
  },
  {
    date: '2026-04-22',
    title: '模型在化学空间边缘的失效与补救',
    titleEn: 'Molecular deep learning at the edge of chemical space',
    summary: '定量说明分子模型在训练分布之外如何失效，并给出能外推到新骨架的改进方向。',
    category: '数学与计算',
    impact: '重要进展',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01216-w'
  },
  {
    date: '2026-02-02',
    title: 'DiffSyn：从结构反推合成路线',
    titleEn: 'DiffSyn: a generative diffusion approach to materials synthesis planning',
    summary: '把「一种结构对应多条合成路线」的一对多关系显式建模，用于沸石等晶态材料的合成规划。',
    category: '物质与工程',
    impact: '突破',
    journal: 'NCSS',
    url: 'https://www.nature.com/articles/s43588-025-00949-9'
  },
  {
    date: '2026-01-26',
    title: 'XPert：预测药物扰动的基因级响应',
    titleEn: 'Modelling drug-induced cellular perturbation responses with a biologically informed dual-branch transformer',
    summary: '双分支 Transformer 建模化合物对细胞的基因表达扰动，减少湿实验筛选量。',
    category: '生命与医学',
    impact: '重要进展',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-025-01165-w'
  },
  {
    date: '2026-10-26',
    title: 'TCR–pHLA 结合预测的数据集与基准',
    titleEn: 'Machine learning dataset and benchmark for accurate T cell receptor–pHLA binding prediction',
    summary: '补上免疫治疗设计里最缺的一环：可比较的数据集与统一基准，让不同模型第一次能公平对比。',
    category: '生命与医学',
    impact: '重要进展',
    journal: 'NCSS',
    url: 'https://www.nature.com/articles/s43588-026-01073-y'
  },
  {
    date: '2026-10-09',
    title: '数据稀缺下的反应预测：主动学习加几何特征',
    titleEn: 'Advancing chemical reaction prediction in data-scarce drug discovery with active and geometric deep learning',
    summary: '参考数据不足时用主动学习补样本，提升逆合成预测的可用性。',
    category: '物质与工程',
    impact: '重要进展',
    journal: 'NCSS',
    url: 'https://www.nature.com/articles/s43588-026-01063-0'
  },
  {
    date: '2026-05-04',
    title: '带约束的图扩散生成可合成分子',
    titleEn: 'A collaborative constrained graph diffusion model for the generation of realistic synthetic molecules',
    summary: '在生成阶段就加入合成可行性约束，减少「生成得漂亮但做不出来」的分子。',
    category: '物质与工程',
    impact: '重要进展',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01229-5'
  },
  {
    date: '2026-04-27',
    title: '精神科临床支持的领域适配大模型',
    titleEn: 'A domain-adapted large language model to support clinicians in psychiatric clinical practice',
    summary: '面向精神科门诊做领域适配，在人力短缺场景下辅助临床判断。',
    category: '生命与医学',
    impact: '重要进展',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01224-w'
  },
  {
    date: '2026-03-27',
    title: '网络生物学基础模型的缩放与量化',
    titleEn: 'Scaling and quantization of large-scale foundation model enables resource-efficient predictions in network biology',
    summary: '说明这类模型该怎么扩、怎么压，才能在有限算力下做资源高效的生物预测。',
    category: '生命与医学',
    impact: '重要进展',
    journal: 'NCSS',
    url: 'https://www.nature.com/articles/s43588-026-00972-4'
  },
  {
    date: '2026-02-25',
    title: '生成蛋白构象系综的扩散模型',
    titleEn: 'Conditional diffusion with locality-aware modal alignment for generating diverse protein conformational ensembles',
    summary: '不只预测一个稳定结构，而是生成蛋白的构象系综，逼近真实的动态景观。',
    category: '生命与医学',
    impact: '突破',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-026-01198-9'
  },
  {
    date: '2025-12-31',
    title: '从空间转录组推断单细胞级细胞互作',
    titleEn: 'Inferring spatial single-cell-level interactions through interpreting cell state and niche correlations learned by self-supervised graph transformer',
    summary: '用细胞状态与邻域信息推断距离依赖的细胞间信号，把成像数据变成可计算的互作图。',
    category: '生命与医学',
    impact: '重要进展',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-025-01161-0'
  },
  {
    date: '2025-12-18',
    title: '用神经微分方程学细胞命运动力学',
    titleEn: 'Learning cell dynamics with neural differential equations',
    summary: '从单细胞快照重建连续的时间动态，而不只是给细胞分群。',
    category: '生命与医学',
    impact: '重要进展',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-025-01150-3'
  },
  {
    date: '2025-12-10',
    title: '游离 RNA 多模态语言模型用于液体活检',
    titleEn: 'A multimodal cell-free RNA language model for liquid biopsy applications',
    summary: '针对 cfRNA 数据稀疏问题做多模态建模，服务无创疾病检测。',
    category: '生命与医学',
    impact: '重要进展',
    journal: 'NMI',
    url: 'https://www.nature.com/articles/s42256-025-01148-x'
  },
  {
    date: '2025-12-05',
    title: '化学信息引导的立体选择性预测',
    titleEn: 'Chemistry-informed deep learning model for predicting stereoselectivity and absolute configuration in asymmetric hydrogenation',
    summary: '在不对称氢化这类反应上预测立体选择性与绝对构型，替代部分实验试错。',
    category: '物质与工程',
    impact: '重要进展',
    journal: 'NCSS',
    url: 'https://www.nature.com/articles/s43588-025-00920-8'
  },
]
