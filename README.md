<div align="center">

# 科学涌现 · AI4S Link

**AI for Science 交叉学科社区**

把散落在各处的免费算力、数据、文献、模型与工具收集起来，也把踩过的坑写下来。

[![站点](https://img.shields.io/badge/站点-ai4s.link-3451b2?style=flat-square)](https://ai4s.link)
[![资源](https://img.shields.io/badge/资源库-111%20条-2ba36e?style=flat-square)](https://ai4s.link/)
[![技能](https://img.shields.io/badge/第三方%20Skill-9%20个-7c3aed?style=flat-square)](https://ai4s.link/skills/)
[![VitePress](https://img.shields.io/badge/VitePress-1.x-646cff?style=flat-square)](https://vitepress.dev)
[![部署](https://img.shields.io/badge/部署-GitHub%20Pages-222?style=flat-square)](https://ai4s.link)

[中文](README.md) · [English](README.en.md)

</div>

---

## 目录

- [一、这是什么](#一这是什么)
- [二、有哪些模块](#二有哪些模块)
- [三、快速开始](#三快速开始)
- [四、参与贡献](#四参与贡献)
- [五、更新日志](#五更新日志)
- [技术栈与部署](#技术栈与部署)

---

## 一、这是什么

**科学涌现**是一个面向 AI for Science（AI4S）的中文社区站，做的事很朴素：

> 把科研人员真正用得上的**免费资源**与**使用方法**整理成可以查、可以抄、可以质疑的页面。

它解决三个具体问题：

1. **信息散**——算力、数据、文献库分布在几十个平台，额度、限制、坑各不一样，没人在一个地方讲清楚。
2. **门槛高**——很多免费资源藏在「注册后才知道」的页面里，一个学生要试十几家才能找到能用的。
3. **不可信**——网上流传的「某平台送 XX 额度」经常是过期或夸大的，我们宁可空着也不写没核实的东西。

所以站内每一条资源都要求给出**官方链接、获取方式、限制、验证日期**；每条结论都尽量能点开原文核对。

访问地址：**https://ai4s.link**

## 二、有哪些模块

| 模块 | 内容 | 入口 |
| --- | --- | --- |
| **资源库** | 111 条免费资源，按用途分成六类 | [/](https://ai4s.link/) |
| ├ 找文献 | 32 个检索入口、预印本、学科库、中文库 | [/](https://ai4s.link/) |
| ├ 找数据 | 22 个国家科学数据中心 | [/](https://ai4s.link/) |
| ├ 找算力 | 17 个免费算力平台（含试算机时） | [/](https://ai4s.link/) |
| ├ 找 token | 12 个免费模型调用额度 | [/](https://ai4s.link/) |
| ├ 找模型 | 12 个 AI4S 模型，按学科分类 | [/](https://ai4s.link/) |
| └ 找工具 | 16 个科研工具与开源项目 | [/](https://ai4s.link/) |
| **最新突破** | AI4S 重大突破时间线，按时间倒序，每条附论文/官方出处 | [/breakthroughs/](https://ai4s.link/breakthroughs/) |
| **文章** | 海外 AI4S 文章的中文译文，附原文链接与译者署名 | [/articles/](https://ai4s.link/articles/) |
| **人物图谱** | 科研人员关系网络（师承 / 合著 / 同机构 / 合作） | [/people/](https://ai4s.link/people/) |
| **Skill** | 第三方 Skill 库索引 + 本站整理的可复制提示词 | [/skills/](https://ai4s.link/skills/) |
| **会议** | AI4S 相关的会议、Workshop、暑期学校 | [/conferences/](https://ai4s.link/conferences/) |
| **招聘** | 交叉学科岗位 | [/jobs/](https://ai4s.link/jobs/) |
| **论坛** | 讨论与投稿入口（GitHub Discussions） | [Discussions](https://github.com/jasonYhui/ai4s-link/discussions) |

## 三、快速开始

### 只想用，不想折腾

直接访问 **https://ai4s.link**，站内搜索框可以按关键词、平台名、用途检索。

### 本地跑起来

需要 Node.js ≥ 18。

```bash
git clone https://github.com/jasonYhui/ai4s-link.git
cd ai4s-link
npm install

npm run docs:dev      # 开发预览 http://localhost:5173
npm run docs:build    # 构建静态站点到 docs/.vitepress/dist
npm run docs:preview  # 预览构建产物 http://localhost:4173
```

> 如果你用 nvm 或 asdf 管理 Node，构建时建议用系统 Node。某些打包环境在非系统 Node 下会报 `ERR_DLOPEN_FAILED`。

### 目录结构

```
ai4s-wiki/
├── docs/
│   ├── index.md                 # 首页（资源库列表 + 轮播）
│   ├── resources/               # 资源详情页，一资源一页
│   ├── breakthroughs/           # 最新突破时间线
│   ├── articles/                # 译文
│   ├── people/                  # 人物图谱
│   ├── skills/                  # Skill 目录
│   ├── conferences/  jobs/      # 会议、招聘
│   ├── qa/                      # 互助问答
│   └── .vitepress/
│       ├── config.mts           # 导航、侧边栏、站点配置
│       └── theme/
│           ├── resources.ts     # 资源数据（111 条）
│           ├── breakthroughs.ts # 突破时间线数据
│           ├── skills.ts        # Skill 库数据
│           ├── people.ts        # 人物图谱数据
│           └── *.vue            # 页面组件
└── .github/workflows/           # 自动构建部署
```

**数据都在 `docs/.vitepress/theme/*.ts` 里**，加一条资源 = 改一个数组 + 加一个 markdown 文件，不需要动模板。

## 四、参与贡献

欢迎任何形式的补充，**不需要你会写代码**。

### 可以贡献什么

| 类型 | 举例子 | 提到哪 |
| --- | --- | --- |
| 🆕 新资源 | 「这个平台学生免费，文档在这」 | [Issue](https://github.com/jasonYhui/ai4s-link/issues/new) |
| 🐛 纠错 | 「这条额度早过期了」「链接 404」 | [Issue](https://github.com/jasonYhui/ai4s-link/issues/new) |
| 🌏 翻译 | 把一篇海外 AI4S 好文翻成中文 | [Discussions](https://github.com/jasonYhui/ai4s-link/discussions) |
| 🧩 Skill | 一段能复现的提示词或工作流 | [Discussions](https://github.com/jasonYhui/ai4s-link/discussions) |
| 🌱 图谱数据 | 师承 / 合著关系 + 可核实的依据 | [Discussions](https://github.com/jasonYhui/ai4s-link/discussions) |
| 💻 代码 | 修 bug、加功能、改样式 | Pull Request |

### 内容标准（重要）

我们宁可空着，也不放不可信的东西。提交前请确认：

1. **给出官方链接**——不是二手转述、不是截图里的网址。
2. **写清限制**——额度什么时候重置、要不要实名、有没有并发限制。
3. **标注验证日期**——你什么时候确认它还活着。
4. **术语与事实可核对**——数字、单位、模型名不许含糊。

### 提 Pull Request

```bash
git checkout -b feat/你的改动
# 改完自测
npm run docs:build
git commit -m "feat: 一句话说明"
git push origin feat/你的改动
```

提交信息建议用 `feat:` / `fix:` / `chore:` / `docs:` 前缀，方便生成更新日志。

## 五、更新日志

### 2026-11-30

- 📝 重写 README（中英双语），补全模块说明、快速开始、贡献指南
- 🧹 Skill 页精简：移除标题区块与空分类

### 2026-11-29

- 🧩 **Skill 模块改版**：参考目录站结构，支持分类筛选、关键词搜索、按 star 排序（9 个第三方 Skill 库）
- 🧑‍🔬 **新增人物图谱**：可交互的关系网络，按师承 / 合著 / 同机构 / 合作四类着色与筛选
- 📄 **新增文章模块**：海外 AI4S 文章的中文译文，附原文链接与翻译规范
- 🔧 找工具新增 13 个 AI4S 工具（ChemCrow、DeePMD-kit、玻尔等）与 NanaDraw、切问学术
- 💰 找 token 新增 LongCat、商汤 SenseNova、腾讯云 TokenHub、硅基流动、七牛云、讯飞星辰、魔搭 API
- 🎛 资源类型增加「订阅制」，区分个人订阅与机构订阅
- 🕒 页脚增加构建时间戳，便于判断页面是否为最新

### 2026-11-28

- 📚 **找文献** 上架 30 个文献库（Google Scholar、PubMed、arXiv、知网…），详情页统一为「上手步骤 / 是什么 / 适合场景 / 限制」结构
- ⚡ **找数据** 上架 22 个国家科学数据中心
- 🖼 资源 logo 全部换成官方标识

### 2026-11-27

- ⏱ 新增「最新突破」时间线（16 条 AI4S 里程碑，附论文出处）

### 2026-11-24 ~ 11-26

- 🎯 首页改为资源库列表，增加搜索与任务导向筛选
- 📢 导航重构：Skill、会议、论坛、招聘

### 2026-11-22 ~ 11-23

- 🚀 站点上线：VitePress + GitHub Pages + 自定义域名 ai4s.link
- 📦 首批资源上架（书生·端砚、魔搭算力、CARSI 等）

## 技术栈与部署

- **框架**：VitePress 1.x（Vue 3 + Markdown）
- **内容**：Markdown + TypeScript 数据文件，全静态
- **部署**：推送到 `main` → GitHub Actions 构建 → GitHub Pages，域名 `ai4s.link`
- **无后端**：没有数据库、没有接口，讨论放 GitHub Discussions

> 为什么选 GitHub 托管而不是国内云：零成本、无需备案、写作即发布。代价是国内访问不稳定。详细权衡记录在仓库早期的提交里。

---

<div align="center">

**如果你也觉得「找免费科研资源」这件事不该这么费劲，欢迎一起把它做完。**

[提个 Issue](https://github.com/jasonYhui/ai4s-link/issues/new) · [参与讨论](https://github.com/jasonYhui/ai4s-link/discussions) · [访问站点](https://ai4s.link)

</div>
