# World Map · 工程方法论蒸馏

> 从名家方法论与工程化思路中，蒸馏出覆盖工程全栈、可落地的知识体系。

[![build status](https://img.shields.io/badge/build-passing-brightgreen)](#) [![docs](https://img.shields.io/badge/docs-vitepress-blue)](#) [![license](https://img.shields.io/badge/license-MIT-lightgrey)](#)

## 这是什么

**World Map 是一个 VitePress 知识库**，不是读书笔记合集，也不是另一本教科书。

它是一台**蒸馏器**——把 4 本源典拆成零件，按工程控制论的 5 层结构重新组装：

| 源典 | 角色 | 维度 |
|---|---|---|
| **工程控制论**（钱学森 1954/1980）| 基石 / 数学原型 | 5 层全覆盖 |
| **IDDD**（Vernon 2013）| 业务语言重写 | L1-L3 |
| **Building Event-Driven Microservices**（Bellemare 2020）| 基础设施工程化 | L3-L4 |
| **Software Engineering at Google**（Winters 2020）| 时间维度工程化 | L2-L5 |

## 5 层骨架

```
L1 建模层 ──► L2 设计层 ──► L3 实现层 ──► L4 运营层 ──► L5 演化层
   ▲                                              │
   └──────────────── 反馈闭环 ─────────────────────┘
```

每一层都是下一层的输入，下一层的运行结果反哺上一层。**5 层不是并列章节，是同一个认识过程的 5 个阶段。**

| 层 | 关注的问题 | 关键方法 |
|---|---|---|
| **L1 建模层** | 问题域是什么 | 子域、限界上下文、聚合、不变量 |
| **L2 设计层** | 怎么架构 | 风险驱动、契约、模式、最优控制 |
| **L3 实现层** | 怎么落地 | 离散控制、事件驱动、测试、部署、可观测 |
| **L4 运营层** | 如何闭环 | 反馈、监控、告警、自寻最优 |
| **L5 演化层** | 如何长期 | 自适应、协调、组织、反脆弱 |

## 路由图

VitePress 顶部导航 = **7 项**（5 个直达 ＋ 2 个下拉）：

```
首页 ─► 基石·世界观 ─► 艺术基础 ─► 思想 ─► ✍️写作范式
          品牌设计 ▾
          工程 ▾
```

- **品牌设计 ▾**（8 项）全部落在 `brand-design/` 一个目录内
- **工程 ▾**（9 项）横跨 9 个顶层目录：L1–L5 五层 ＋ 业务主题 ＋ 工程协作 ＋ 实践指引

L1–L5 每层侧边栏 = **7–8 组**（structures + overview + X 个 topic groups + cases + source）：
`modeling` / `design` / `implementation` 各 8 组，`operation` / `evolution` 各 7 组。

完整路由：
```
/
├── /modeling/        # 建模层（被控对象的数学模型）
│   ├── /00-structures/  # 控制结构（开环）
│   ├── /01-overview/    # 概览（关系、阅读路径）
│   ├── /02-strategic/   # 战略建模（子域、BC、上下文映射）
│   ├── /03-tactical/    # 战术建模（聚合、实体、工厂、仓储）
│   ├── /04-cross-context/ # 跨上下文（ACL、9 种 BC 关系）
│   ├── /05-tools/       # 工具（事件风暴、上下文映射图）
│   ├── /06-cases/       # 案例
│   └── /07-source/      # 源典精读（IDDD + 工程控制论）
├── /design/          # 设计层（控制律的设计）
│   ├── /00-structures/  # 控制结构（复合、解耦、最优）
│   ├── /01-overview/
│   ├── /02-architecture/ # 架构风格（整洁、六边形、单体/微服务、风险驱动）
│   ├── /03-boundaries/  # 边界与契约（耦合取舍、API、Hyrum 定律）
│   ├── /04-patterns/    # 设计模式（CQRS/ES、Saga、事件驱动）
│   ├── /05-quality/     # 质量属性（三难、观测、性能）
│   ├── /06-cases/
│   └── /07-source/
├── /implementation/  # 实现层（控制律的物理实现）
│   ├── /01-overview/
│   ├── /02-code/        # 代码（离散、时滞、自动机、错误处理）
│   ├── /03-events/      # 事件驱动（Schema 演化、CDC、确定性流）
│   ├── /03-testing/     # 测试（测试金字塔、契约、Test Doubles）
│   ├── /04-deployment/  # 部署（CI/CD、构建系统、依赖、Code Review）
│   ├── /05-observability/ # 可观测（日志/指标/链路、信息论、维纳滤波）
│   ├── /06-cases/
│   └── /07-source/
├── /operation/       # 运营层（反馈调节的执行）
│   ├── /00-structures/  # 控制结构（闭环、串级）
│   ├── /01-overview/
│   ├── /02-monitoring/  # 监控（告警、谱分析、SLO、零控拦截）
│   ├── /03-feedback/    # 反馈（自寻最优、摄动、复盘、A/B）
│   ├── /04-iteration/   # 迭代（数据驱动、技术债、发布）
│   ├── /05-cases/
│   └── /06-source/
├── /evolution/       # 演化层（多级分散系统的协调）
│   ├── /00-structures/  # 控制结构（自适应、协调）
│   ├── /01-overview/
│   ├── /02-complexity/  # 复杂性（CAS、大系统、涌现、反脆弱）
│   ├── /03-adaptation/  # 适应性（自镇定、动态规划、冗余、Cattle）
│   ├── /04-organization/ # 组织（康威、Team Topology、知识共享）
│   ├── /05-cases/
│   └── /06-source/
├── /aesthetics/      # 艺术基础（26 个子目录：分组目录与平铺正文混排）
├── /brand-design/    # 品牌设计（5 个子目录：B1–B4 + 系统骨架）
├── /thought/         # 思想
├── /worldview/       # 基石 · 世界观
├── /book-guides/     # 实践指引（读书与部署指南）
├── /engineering-collab/ # 工程协作
├── /distillation/    # 源典精读成稿（思想与系统观，对外发布）
├── /themes/             # 跨方法论综合（9 业务主题）
│   ├── /system-stability        # 系统稳定性
│   ├── /architecture-evolution  # 架构演进
│   ├── /observability           # 可观测性建设
│   ├── /performance-tuning      # 性能调优
│   ├── /data-consistency        # 数据一致性
│   ├── /incident-response       # 故障应急
│   ├── /cost-optimization       # 成本优化
│   ├── /security-compliance     # 安全合规
│   ├── /ai-engineering          # AI 工程化
│   └── /cross-source-index      # 四源对位索引
└── /meta/               # 元文档区
    ├── /writing-style/       # 写作范式（6 段升格、Type A/B/C/D）
    ├── /git-workflow/        # commit 规范（Conventional Commits 中文版）
    ├── /versioning/          # 版本约定与发布流程
    ├── /github-pages/        # CI/CD 与 GitHub Pages 发布
    ├── /evolution-log/       # 骨架演进日志
    ├── /conventions/         # 文档撰写约定
    ├── /ai-collaboration/    # AI 协作约定（drafts 不入 git/build）
    ├── /source-engineering/  # 工程源典 AI 蒸馏工作台（不入 build）
    ├── /proposals/           # 骨架设计提案史 v2–v4（不入 build）
    ├── /brand-vi-research/   # 品牌研究工作台
    └── /aesthetics-research/ # 美学研究工作台
```

不进 build 的目录：`notes/`（原书阅读原料）、`meta/source-engineering/`、`meta/proposals/`、
`meta/ai-collaboration/drafts/`、`.tmp/`。
不进导航的目录：`output/`、`public/`、`scripts/`、`reports/`。

## 业务主题（9 + 索引）

| 主题 | 业务问题 |
|---|---|
| 系统稳定性 | 系统如何保持稳定 |
| 架构演进 | 架构如何随业务演化 |
| 可观测性建设 | 系统状态如何可见 |
| 性能调优 | 系统性能如何优化 |
| 数据一致性 | 分布式事务怎么做 |
| 故障应急 | 失效如何快速恢复 |
| 成本优化 | 资源如何最优配置 |
| 安全合规 | 安全如何设计内置 |
| AI 工程化 | LLM 如何集成到系统 |

每个主题 = 多方法论编排，按业务问题重新组合 L 层概念。

## 项目结构

```
world-map/
├── .vitepress/                    # VitePress 配置
│   └── config.mts
├── modeling/  design/  implementation/  operation/  evolution/
│                                   # 5 层正文，实测 170 篇 md（38/35/41/28/28）
├── themes/                        # 业务主题 + 四源对位索引
├── meta/                          # 元文档区
│   ├── writing-style/             # 写作范式
│   ├── git-workflow/              # commit 规范
│   ├── ai-collaboration/          # AI 协作（drafts/ 不入 git）
│   │   └── drafts/                # ← AI 工作底稿（不入 git/build）
│   └── source/                    # ← AI 蒸馏工作台（不入 git/build）
│       ├── cybernetics/           #   工程控制论 21 章 + 33 方法论
│       ├── iddd/                  #   IDDD 14 章
│       ├── event-driven/          #   Event-Driven 17 章
│       └── se-google/             #   SE@G 25 章
├── index.md                       # 首页
├── package.json
├── .gitignore
└── README.md                      # 本文件
```

## 4 重身份

| 目录 | 身份 | 给谁看 | 展示在 wiki |
|---|---|---|---|
| **l1-l5** | wiki 正文 | 读者 | ✓ |
| **themes/** | 跨方法论综合 | 读者 | ✓ |
| **meta/writing-style** | 写作范式 | 写作者（AI） | ✓ |
| **meta/git-workflow** | commit 规范 | 协作者 | ✓ |
| **meta/ai-collaboration/drafts** | AI 工作底稿 | AI | ✗ |
| **meta/source-engineering** | AI 蒸馏工作台（工程源典） | AI | ✗ |
| **meta/proposals** | 骨架设计提案史 | AI | ✗ |
| **book** | 原始 PDF/EPUB | AI + 用户 | ✗ |

## 工作流程

### 给读者（按需读）

```
1. 入门：从首页 hero 按钮 → L1 建模层
2. 按问题：进 themes/ 找业务主题 → 跳转到 L 层方法
3. 按方法：进 L 层 sidebar → 找具体方法论
4. 按源典：进 L 层 /07-source/ 看 AI 工作台摘要
```

### 给写作者（AI 协作）

```
1. 在 meta/source-engineering/<书名>/ 写 N 章 draft（不入 git）
2. AI 总结每章核心方法论
3. 业务语言重写 → L 层对应 group/<概念>.md（6 段范式）
4. 更新 themes/cross-source-index.md
5. git commit（每 phase / 每重大变更一次）
```

**6 段升格范式**：业务问题 → 控制论视角 → 核心概念 → 工程实践 → 性能指标 → 边界判断

**frontmatter 必填**：`title` / `type`（A 概览 / B 概念 / C 案例 / D stub / structure / theme）/ `layer` / `group` / `status`

**落盘分界**：只落盘软件工程可直接用的方法论；控制论特定领域工具/数学不落盘

## 累计统计

```
L 层文档总数：   ~195 篇
成熟概念页：     ~90+
业务主题：       9 篇 + 1 索引 + 1 四源对位索引
控制结构：       8 个（l*/00-structures/）
AI 工作台：      4 源典 / ~70 篇 draft + 5 索引
git commits：    30+
build 时间：     ~14s（零死链）
```

## 快速开始

```bash
# 安装依赖
npm install

# 本地开发（hot reload）
npm run docs:dev

# 本地 CI 一条龙（lint + build）
npm run ci

# 单独跑各项
npm run lint:frontmatter    # frontmatter 校验
npm run lint:deadlinks       # 死链扫描
npm run stats                # 文档统计
npm run docs:build           # 构建
npm run docs:preview         # 预览构建产物
```

## CI/CD

公开版本采用 `X.Y.Z`：**X 为体系边界，Y 为能力增量，Z 为内容修订**。高位增加时低位归零；`0.x` 仍在演进，`1.0` 表示声明稳定核心。当前 `v0.2.0` 对应品牌设计系统初版，详见 [版本约定](./meta/versioning/index.md)。

**GitHub Actions + Pages**：PR 和 main push 运行检查与构建；发布 GitHub Release（含 Pre-release）后，部署该版本的静态站点。单独推送 tag 不部署。首次使用需在仓库 Settings → Pages 中选择 GitHub Actions，并允许发布 tag 进入 github-pages 环境。

| 工作流 | 内容 | 触发 |
|---|---|---|
| **Check documentation** | 冻结安装依赖、lint（frontmatter + 死链 + 语义）、语义检查器自测、子路径构建 | 每次 push / PR |
| **Deploy release to GitHub Pages** | 检查并构建已发布 Release 对应提交，上传产物并部署 | Release published |

详细见 [CI/CD 与 GitHub Pages 发布](./meta/github-pages/index.md)。

## 设计原则

1. **骨架先于内容**：先把架构立起来，再随阅读与实践"长出来"
2. **蒸馏而不堆砌**：每篇文档对应一个被辨识清楚的概念节点；不复制原文
3. **双向可追溯**：L 层 ↔ AI 工作台（meta/source-engineering/）↔ 原始书库
4. **网络效应**：每篇文档末尾"相关链接"至少 3 条（related 反向链接）
5. **写入谨慎可回滚**：git commit 粒度细，每个 phase 单独 commit

## 相关链接

- [VitePress](https://vitepress.dev/) — 静态站点生成器
- [Conventional Commits](https://www.conventionalcommits.org/) — commit message 规范
- [工程控制论 Wiki](https://baike.baidu.com/item/工程控制论) — 源典背景

## 许可

本仓库自有内容以 [MIT](https://github.com/SebsPresso/world-map/blob/main/LICENSE) 授权。`notes/` 下收录的公有领域原文（老子《道德经》、
康德《纯粹理性批判》、维特根斯坦《逻辑哲学论》、James《实用主义》、Berkeley 课程讲义）
不受版权约束，随仓库一并提供。

---

**© World Map · 持续蒸馏中**
