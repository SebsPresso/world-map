---
title: 工程源典 AI 蒸馏工作台
type: overview
layer: meta-source
group: source-engineering
status: mature
last_updated: 2026-12-03
related:
  - /distillation/源典精读/
---

# 工程源典 AI 蒸馏工作台

> 4 本工程方法论源典的逐章蒸馏稿——每本一个目录，chapter 文件 + index 汇总。

**定位**：这是 AI 的**工作台**，不是知识库正文。整个目录在 VitePress `srcExclude` 内，
不进入 build、不出现在 wiki 导航中，也不参与死链与 frontmatter 校验。它的读者只有
AI 自己——读的时候直接读本地文件，不需要经过站点。

**与 `distillation/源典精读/` 的区别**：两处都是"源典"目录，形态也相同（每本一个目录 +
逐章 md + index），但分类轴不同，发布状态相反。

| | `meta/source-engineering/`（本目录） | `distillation/源典精读/` |
|---|---|---|
| 收哪类源典 | 工程方法论 | 思想与系统观 |
| 收录 | 工程控制论、IDDD、Event-Driven Microservices、Software Engineering at Google | 海德格尔《存在与时间》、老子《道德经》、钱学森《论系统工程》、James《实用主义》、Kant《纯粹理性批判》、Wittgenstein《逻辑哲学论》 |
| 形态 | 逐章蒸馏稿（工作底稿） | 精读成稿（对外正文） |
| 是否进 build | 否 | 是 |
| 读者 | AI | 人 |

**两处索引互指**：思想侧见 `distillation/源典精读/index.md`。

## 收录

| 源典 | 目录 | 规模 | 状态 |
|---|---|---|---|
| 《工程控制论》（钱学森、宋健 第三版） | `meta/source-engineering/cybernetics/` | 37 个主题目录 | mature |
| Implementing Domain-Driven Design（Vaughn Vernon） | `meta/source-engineering/iddd/` | 14 章 + index | mature |
| Building Event-Driven Microservices（Adam Bellemare） | `meta/source-engineering/event-driven/` | 17 章 + index | reading |
| Software Engineering at Google（Winters / Manshreck / Wright） | `meta/source-engineering/se-google/` | 23 章 + index | reading |

## 为什么不进 build

工作台里的内容是**过程底稿**，形态未收敛、章节间有重复、未标来源置信度。放进站点会
让读者误以为是成稿，也会把 L 层的引用链拉长。各 L 层的 `07-source/` 是给读者看的
索引页，指向正式产出的位置，而不是工作台。

这条约定写死在三处，改名时要同步：

- `.vitepress/config.mts` 的 `srcExclude`：`'**/meta/source-engineering/**'`
- `scripts/check-frontmatter.mjs` 的目录豁免
- `scripts/check-deadlinks.mjs` 的目录豁免

## 相关链接

- 源典精读（思想侧，对外正文）：`distillation/源典精读/`
- 骨架演进日志：`meta/evolution-log/`
- 写作范式：`meta/writing-style/`
