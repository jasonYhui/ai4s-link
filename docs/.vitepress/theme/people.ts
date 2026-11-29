/**
 * 人物图谱数据
 *
 * 关系必须可核实：师承（导师—学生）、合著（共同署名论文）、同机构、合作项目。
 * 每条边都应在 note 里写清依据（论文 DOI、实验室主页、机构公告）。
 *
 * ⚠️ 当前是「演示数据」：人物为虚构，仅用于展示图谱交互，不代表任何真实关系。
 * 录入真实数据时，把 DEMO 置为 false 并替换 people / links。
 */

export interface Person {
  id: string
  name: string
  org: string
  /** 研究领域，用于节点着色 */
  field: '生命科学' | '材料' | '化学' | '天文' | '地球科学' | '通用'
  /** 一句话身份，如「博士生」「PI」 */
  role: string
}

export interface Link {
  source: string
  target: string
  type: '师承' | '合著' | '同机构' | '合作'
  /** 依据：论文 DOI、实验室页面等 */
  note?: string
}

/** 是否处于演示数据状态：true 时页面顶部会显示提示 */
export const DEMO = true

export const people: Person[] = [
  { id: 'p1', name: '林澈', org: '示例大学 分子设计中心', field: '材料', role: 'PI' },
  { id: 'p2', name: '周蔚', org: '示例大学 分子设计中心', field: '材料', role: '博士后' },
  { id: 'p3', name: '徐若', org: '示例大学 分子设计中心', field: '化学', role: '博士生' },
  { id: 'p4', name: '何岚', org: '示例研究院 结构生物学组', field: '生命科学', role: 'PI' },
  { id: 'p5', name: '程野', org: '示例研究院 结构生物学组', field: '生命科学', role: '博士生' },
  { id: 'p6', name: '宋知', org: '示例天文台', field: '天文', role: 'PI' },
  { id: 'p7', name: '顾临', org: '示例天文台', field: '天文', role: '研究员' },
  { id: 'p8', name: '沈明', org: '示例气象研究院', field: '地球科学', role: 'PI' },
  { id: 'p9', name: '叶川', org: '示例气象研究院', field: '地球科学', role: '工程师' },
  { id: 'p10', name: '陆行', org: '示例大学 人工智能学院', field: '通用', role: 'PI' },
  { id: 'p11', name: '许安', org: '示例大学 人工智能学院', field: '通用', role: '博士生' },
  { id: 'p12', name: '唐宁', org: '示例研究院 交叉科学部', field: '通用', role: '研究员' }
]

export const links: Link[] = [
  { source: 'p1', target: 'p2', type: '师承', note: '演示数据' },
  { source: 'p1', target: 'p3', type: '师承', note: '演示数据' },
  { source: 'p1', target: 'p2', type: '合著', note: '演示数据' },
  { source: 'p1', target: 'p12', type: '合作', note: '演示数据' },
  { source: 'p2', target: 'p3', type: '同机构', note: '演示数据' },
  { source: 'p3', target: 'p4', type: '合著', note: '演示数据' },
  { source: 'p4', target: 'p5', type: '师承', note: '演示数据' },
  { source: 'p4', target: 'p12', type: '合作', note: '演示数据' },
  { source: 'p5', target: 'p11', type: '合作', note: '演示数据' },
  { source: 'p6', target: 'p7', type: '同机构', note: '演示数据' },
  { source: 'p6', target: 'p10', type: '合作', note: '演示数据' },
  { source: 'p7', target: 'p8', type: '合著', note: '演示数据' },
  { source: 'p8', target: 'p9', type: '师承', note: '演示数据' },
  { source: 'p9', target: 'p11', type: '同机构', note: '演示数据' },
  { source: 'p10', target: 'p11', type: '师承', note: '演示数据' },
  { source: 'p10', target: 'p12', type: '合著', note: '演示数据' },
  { source: 'p12', target: 'p4', type: '同机构', note: '演示数据' }
]
