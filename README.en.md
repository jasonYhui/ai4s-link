<div align="center">

# AI4S Link · 科学涌现

**An open community for AI for Science**

A curated, verifiable index of free compute, data, literature, models and tools for scientific research — plus the traps we hit along the way.

[![Site](https://img.shields.io/badge/site-ai4s.link-3451b2?style=flat-square)](https://ai4s.link)
[![Resources](https://img.shields.io/badge/resources-111-2ba36e?style=flat-square)](https://ai4s.link/)
[![Skills](https://img.shields.io/badge/third--party%20skills-9-7c3aed?style=flat-square)](https://ai4s.link/skills/)
[![VitePress](https://img.shields.io/badge/VitePress-1.x-646cff?style=flat-square)](https://vitepress.dev)
[![Deploy](https://img.shields.io/badge/deploy-GitHub%20Pages-222?style=flat-square)](https://ai4s.link)

[中文](README.md) · [English](README.en.md)

</div>

---

## Table of contents

- [What is this](#what-is-this)
- [Modules](#modules)
- [Quick start](#quick-start)
- [Contributing](#contributing)
- [Changelog](#changelog)
- [Stack & deployment](#stack--deployment)

---

## What is this

**AI4S Link** is a Chinese-language community site for AI for Science. The premise is simple:

> Collect the **free resources** researchers actually use, and document **how to use them** — in pages you can search, copy, and fact-check.

It addresses three concrete problems:

1. **Fragmentation** — compute, datasets and literature are spread across dozens of platforms, each with its own quotas, limits and quirks.
2. **Hidden free tiers** — many free tiers only reveal themselves after signup; a student may try a dozen platforms before finding one that works.
3. **Unreliability** — "platform X gives you 10M tokens" claims are often expired or inflated. We would rather leave a row empty than publish something unverified.

Every entry is expected to state **official link, access model, limits and verification date**, so claims can be checked against the source.

Live site: **https://ai4s.link**

## Modules

| Module | What's inside | Entry |
| --- | --- | --- |
| **Resource library** | 111 free resources, grouped by what you need | [/](https://ai4s.link/) |
| ├ Literature | 32 search engines, preprint servers, subject and Chinese databases | [/](https://ai4s.link/) |
| ├ Data | 22 national science data centers | [/](https://ai4s.link/) |
| ├ Compute | 17 free compute platforms, including trial allocations | [/](https://ai4s.link/) |
| ├ Tokens | 12 free model-inference quotas | [/](https://ai4s.link/) |
| ├ Models | 12 AI4S models, tagged by discipline | [/](https://ai4s.link/) |
| └ Tools | 16 research tools and open-source projects | [/](https://ai4s.link/) |
| **Breakthroughs** | Timeline of AI4S milestones, newest first, each with a paper or official source | [/breakthroughs/](https://ai4s.link/breakthroughs/) |
| **Articles** | Chinese translations of overseas AI4S writing, with original links and translator credit | [/articles/](https://ai4s.link/articles/) |
| **People graph** | Relationship network of researchers (advising / co-authorship / affiliation / collaboration) | [/people/](https://ai4s.link/people/) |
| **Skill** | Index of third-party skill libraries plus our own copy-paste prompts | [/skills/](https://ai4s.link/skills/) |
| **Conferences** | AI4S conferences, workshops and summer schools | [/conferences/](https://ai4s.link/conferences/) |
| **Jobs** | Cross-disciplinary positions | [/jobs/](https://ai4s.link/jobs/) |
| **Forum** | Discussion and submissions (GitHub Discussions) | [Discussions](https://github.com/jasonYhui/ai4s-link/discussions) |

## Quick start

### Just use it

Open **https://ai4s.link** — the search box accepts keywords, platform names and use cases.

### Run it locally

Requires Node.js ≥ 18.

```bash
git clone https://github.com/jasonYhui/ai4s-link.git
cd ai4s-link
npm install

npm run docs:dev      # dev server at http://localhost:5173
npm run docs:build    # static build into docs/.vitepress/dist
npm run docs:preview  # preview the build at http://localhost:4173
```

> If you manage Node versions with nvm/asdf, prefer the system Node for builds. Some environments throw `ERR_DLOPEN_FAILED` under non-system Node.

### Layout

```
ai4s-wiki/
├── docs/
│   ├── index.md                 # homepage: resource list + carousel
│   ├── resources/               # one markdown page per resource
│   ├── breakthroughs/           # milestone timeline
│   ├── articles/                # translations
│   ├── people/                  # relationship graph
│   ├── skills/                  # skill directory
│   ├── conferences/  jobs/      # conferences, jobs
│   ├── qa/                      # Q&A
│   └── .vitepress/
│       ├── config.mts           # nav, sidebar, site config
│       └── theme/
│           ├── resources.ts     # resource data (111 entries)
│           ├── breakthroughs.ts # timeline data
│           ├── skills.ts        # skill library data
│           ├── people.ts        # graph data
│           └── *.vue            # page components
└── .github/workflows/           # build & deploy
```

**All content lives in `docs/.vitepress/theme/*.ts`.** Adding a resource means editing one array and adding one markdown file — no template changes.

## Contributing

Any contribution is welcome — **you don't need to write code**.

### What you can contribute

| Type | Example | Where |
| --- | --- | --- |
| 🆕 New resource | "This platform is free for students, docs here" | [Issue](https://github.com/jasonYhui/ai4s-link/issues/new) |
| 🐛 Correction | "That quota expired" / "link is 404" | [Issue](https://github.com/jasonYhui/ai4s-link/issues/new) |
| 🌏 Translation | Translate a good AI4S article into Chinese | [Discussions](https://github.com/jasonYhui/ai4s-link/discussions) |
| 🧩 Skill | A reproducible prompt or workflow | [Discussions](https://github.com/jasonYhui/ai4s-link/discussions) |
| 🌱 Graph data | Advising / co-authorship links with verifiable evidence | [Discussions](https://github.com/jasonYhui/ai4s-link/discussions) |
| 💻 Code | Bug fixes, features, styling | Pull Request |

### Content rules (important)

We would rather leave a gap than publish something unverified. Before submitting, make sure:

1. **Official link** — not a second-hand retelling or a URL from a screenshot.
2. **Stated limits** — when quotas reset, whether real-name verification is required, concurrency caps.
3. **Verification date** — when you last confirmed it still works.
4. **Checkable facts** — numbers, units and model names must be exact.

### Opening a pull request

```bash
git checkout -b feat/your-change
npm run docs:build          # self-check before pushing
git commit -m "feat: one-line summary"
git push origin feat/your-change
```

Prefix commits with `feat:` / `fix:` / `chore:` / `docs:` — it keeps the changelog readable.

## Changelog

### 2026-11-30

- 📝 Rewrote the README in Chinese and English: modules, quick start, contribution guide
- 🧹 Skill page cleanup: removed the header block and empty categories

### 2026-11-29

- 🧩 **Skill module redesign** — directory-style layout with category filters, keyword search and star sorting (9 third-party skill libraries)
- 🧑‍🔬 **New people graph** — interactive network, colored and filterable by advising / co-authorship / affiliation / collaboration
- 📄 **New articles module** — Chinese translations of overseas AI4S writing, with originals and translation rules
- 🔧 Tools: 13 AI4S tools added (ChemCrow, DeePMD-kit, Bohrium…), plus NanaDraw and Qiewen
- 💰 Tokens: LongCat, SenseNova, Tencent TokenHub, SiliconFlow, Qiniu, iFlytek Spark, ModelScope API
- 🎛 New "subscription" access type, separating personal plans from institutional access
- 🕒 Build timestamp in the footer, so you can tell whether a page is fresh

### 2026-11-28

- 📚 **Literature**: 30 databases added (Google Scholar, PubMed, arXiv, CNKI…), pages normalized to steps / what / fit / limits
- ⚡ **Data**: 22 national science data centers added
- 🖼 All resource logos replaced with official marks

### 2026-11-27

- ⏱ New "Breakthroughs" timeline (16 AI4S milestones with sources)

### 2026-11-24 – 11-26

- 🎯 Homepage rebuilt as a searchable, task-oriented resource list
- 📢 Navigation restructured: Skill, Conferences, Forum, Jobs

### 2026-11-22 – 11-23

- 🚀 Site launched: VitePress + GitHub Pages + custom domain ai4s.link
- 📦 First resources published (Intern InkStone, ModelScope compute, CARSI…)

## Stack & deployment

- **Framework**: VitePress 1.x (Vue 3 + Markdown)
- **Content**: Markdown plus TypeScript data files, fully static
- **Deploy**: push to `main` → GitHub Actions build → GitHub Pages, domain `ai4s.link`
- **No backend**: no database, no API; discussion happens in GitHub Discussions

> Why GitHub hosting instead of a China-based cloud: zero cost, no ICP filing, write-and-publish. The trade-off is unstable access from mainland China. The full rationale is in the early commits.

---

<div align="center">

**If you also think finding free research resources shouldn't be this painful, come help finish it.**

[Open an issue](https://github.com/jasonYhui/ai4s-link/issues/new) · [Join the discussion](https://github.com/jasonYhui/ai4s-link/discussions) · [Visit the site](https://ai4s.link)

</div>
