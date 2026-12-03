---
title: CROSSWIRE · 编号／锚点／术语横向专项审计
description: 第 25 轮自下而上反向审计产物之一，正文为 agent 原稿，父裁定附于文末
status: draft
verification_status: verifier 角色产出；报 E 系四方撞号、A 系 0 处漏网、VitePress 不验锚点、真断锚 1 条已修
confidence: ★★★☆☆
created: 2025-11-24
type: overview
layer: meta
group: brand-vi-research
---

> **取证原稿、未经父验裁定 —— 正文为 agent 原稿，父会话只在文末追加裁定，不改写正文。**

# CROSSWIRE · 编号／锚点／术语横向专项审计

审计对象：`/Users/lisonghao/code/world-map` @ HEAD（工作区有未提交修改，仅读，未改动任何文件）
方法：全库正则穷举 + 实际运行检查器 + 出仓构建实测锚点 + 受控实验验证检查器能力边界
排除：`.tmp/`（gitignore 的历史快照）、`node_modules`

---

## 0. 先推翻任务书里的两条前提（重要）

### 0.1 `/aesthetics/brand-capabilities/` **不是断链**
- 事实：`dist/aesthetics/brand-capabilities/index.html` 存在（8 个能力页 + index 全部渲染）。
- 产物 HTML：`meta/brand-vi-research/brand-knowledge-deepening.html` 中渲染为
  `href="/aesthetics/brand-capabilities/"`，构建零告警。
- 全库此类目录式链接 10+ 处（`capability-integration.md:92`、`brand-system-audit-20261016.md:77` 等）全部正常。
- 结论：**任务书「已知两类真实断链」的第一类不成立。**

### 0.2 `xxx.md:行号` **不是链接，是行内反引号引文**
- 全库 markdown 链接中形如 `](*.md:123)` 的：**0 条**（正则 `\]\([^)]*\.(md|txt|pdf):[0-9]+` 命中 0）。
- 但形如 `` `foo.md:744` `` 的反引号引文有 **228 处**，由 `check-semantic-drift.mjs` 规则 A 处理（非链接检查）。
- 结论：**任务书「已知两类真实断链」的第二类在「锚点断链」范畴内不成立**——它们是引文，不是 `#锚点`。

---

## 1. 编号混淆

### 1.1 实存编号系统清单（活层，非 `.tmp`）

| # | 系统 | 形态 | 定义处 | 治理登记？ |
|---|---|---|---|---|
| 1 | 认知骨架 | `A1`–`A6` | `00-structures/{experience-question,form-relations,medium-generation,context-interpretation,conception-creation,critique-development}.md:16`（H1） | ✅ content-register |
| 2 | 操作库资产卡 | `A1`–`A6` | `brand-vi-operation-library.md:115/132/149/167/185/204` | ⚠️ 部分 |
| 3 | 操作库系统卡 | `E1`–`E5` | 同上 `:219/234/247/266/283` | ⚠️ 部分 |
| 4 | 操作库策略卡 | `S1`–`S3` | 同上 `:68/87/100` | ✅ arsenal-index:222 |
| 5 | 手册自身章节码 | `A01`/`A02` | 证据页转录（中信 VIS p3/p4） | ✅ topic-cognitive-skeleton:61 |
| 6 | 13 条判据 | `A-1`…`D-1` | `situation-criteria.md:173…824` | ✅ |
| 7 | 思考路由 | `H1`–`H8` | `brand-vi-thinking-routes.md:45…133` | ❌ **未登记** |
| 8 | 通用方法 | `M01`–`M15` | `02-methods/observation-comparison.md:26`… `critique-transfer.md:72` | ❌ 未登记 |
| 9 | 工程骨架 | `E1`–`E5` | **仅存在于 `.vitepress/config.mts:14-19` 侧边栏** | ❌ **未登记** |
| 10 | event-driven 手册章 | `E1`–`E10` | `book-guides/event-driven/e1…e10` | ❌ 未登记 |
| 11 | 57 处境（已退役） | `A…G` + `E1`–`E34` | `situation-index.md` | ⚠️ |
| 12 | ctx 203 处境 | ctx | `situation-entries.md` | ✅ |

> 任务书称「四套」，实存 **≥12 套**，其中带字母序号的 ≥9 套。

### 1.2 A 系：有防御，未发现漏网
三处显式消歧，**实际存在且有效**：
- `aesthetics/brand-vi-operation-library.md:27`：「资产卡A2」与认知骨架「A2形式与关系」分别用于制作和定位问题
- `aesthetics/02-methods/index.md:96`：「认知骨架的A1—A6标记问题，操作卡中的A1—A6标记资产制作；本页用「节点」与「资产卡」区分」
- `meta/brand-vi-research/round-24-evidence/topic-cognitive-skeleton.md:64`：「本文件一律写「认知骨架 A2 形式与关系」、「手册 A02」、「资产卡 A2」」

复合词约定（`A1源形` vs 骨架裸 `A1`）构成**第二重防御**，经全库检索一致执行。
→ **A 系未发现无防护混淆点。**

### 1.3 E 系：四方撞号，**零防护** ← 最危险
| 系统 | E1 指什么 | 出现位置 |
|---|---|---|
| 操作库系统卡 | 把同一套资产配置成表达模式 | `brand-vi-operation-library.md:219` |
| 工程骨架（侧栏） | 价值流 | `.vitepress/config.mts:14` |
| event-driven | 入门 | `book-guides/event-driven/e1-getting-started.md` |
| 57 处境（退役） | 我正在判断这份 VI 归谁 | `situation-index.md:141` |

- `situation-index.md` **单文件内** E1–E5 出现两次（L141–145 产权类 / L394–398 错误类型类），**字面碰撞 5 处**，全库零消歧句。
- 工程侧 E1–E5 **只存在于侧边栏 chrome**，正文 H1 是 `# 价值流 (Value Stream)`（`engineering/value-stream.md:16`，无 E 编号）——读者在正文里永远找不到「E1」，只在导航里看到。
- `numbering-governance.md` 自称「编号治理全景：五套编号」，`grep -c "H1\|H8"` = **0**，且 0 次提及 engineering 侧栏 E1–E5。

### 1.4 S 系
`S1/S2/S3` 已在 `round-24-arsenal-index.md:222` 明确登记「不是新的一套编号」。合规。

---

## 2. 判据编号混淆

### 2.1 检查器实跑
```
node scripts/check-semantic-drift.mjs   →  错误 0 · 警告 0 · ✅ 全部通过 (exit 0)
【C】判据编号定义源：共识别 13 个编号，重复定义 0 个
```
### 2.2 「裸判据编号开头」漏网：**未发现**
- 全库 h1–h6 以裸判据编号开头的标题：**13 条，全部在 `situation-criteria.md`**（L173/221/265/307/362/416/468/519/572/638/703/765/824）。
- `grep -rlE '^#{2,4}\s+[A-D]-[0-9]+'` → **仅 1 个文件**（SSOT 自身）。SSOT 必须自带定义，规则不适用。
- 排除方法：三级标题 grep + 加粗体定义 grep + 表格行首定义 grep，三路交叉。

### 2.3 潜在缺口（低，未触发）
`scripts/check-semantic-drift.mjs:139` `CRIT_ID = /^([A-D])-(\d)$/` 只认**一位数**，
而 `:141` `DEF_H = /^#{2,4}\s+([A-D])-(\d+)\b/` 认**多位数**。
若将来出现 `### A-10 …`，会被登记为定义源但不被识别为判据编号。当前库内无 `A-10`，**属防御缺口，非现存缺陷**。

### 2.4 🔴 我推翻了什么（其一）
> `meta/brand-vi-research/situation-criteria.md:44`：「② `aesthetics/brand-vi-handoff.md` 把 `B-1/B-2/C-1/C-2/D-1` 当**动作来源**用」

**该断言在 HEAD 为假。** `aesthetics/brand-vi-handoff.md`（全文 59 行）实测：
- `B-1`/`B-2`/`C-1`/`C-2`/`D-1` 命中 **0**（另试全角/不换行连字符变体 `‑` `－`，均 0）
- 全文 0 次提及「判据」「处境判据」「situation-criteria」

**影响**：该条是「这 13 条是判据不是示例」四项证据之一（①②③④）。撤下它，论证基数由 4 降为 3。
**归因**：handoff.md 经改写后已缩短至 59 行（现为「从读到的结论到自己写的规定」，6 个 H2），消费关系随改写丢失，SSOT 页未回查——与本项目自陈的 PITFALLS 107「转述未经复核」同型。

### 2.5 🔴 我推翻了什么（其二）
> `meta/brand-vi-research/numbering-governance.md` §一.3：「**13 条判据在活层渗透 = 0**（分母 14 个 VI 工作文件）」

**实测为 2，非 0：**
- `aesthetics/brand-capabilities/logo-wordmark-craft.md:84` → `[B-6当前状态](/meta/brand-vi-research/situation-criteria#current-use)`
- `aesthetics/brand-vi-typography-system.md:158` → `[B-6旧硬禁令的当前状态](…#current-use)`

两处均指向能力页/VI 工作文件，落在其自称的 14 文件分母内，且 `#current-use` 锚点经 dist 验证**真实存在**。
**讽刺点**：同一份治理页 §九「订正②」刚刚批评「把一个口径值当事实陈述是错的——它会随检索式变化」，
而 §一.3 的「= 0」正是一个未标口径的渗透率断言，按其自身标准已被判死。

---

## 3. 锚点断链

### 3.1 先验证工具能力边界（受控实验）
在 `/tmp/vi-agents/anchortest/` 造最小站点，链出：好锚点 / **坏锚点** `./target#nonexistent-anchor-xyz` / 坏页面 / 坏目录页。

```
(!) Found dead link ./nope-not-here in file …/index.md:7
(!) Found dead link ./nodir/index in file …/index.md:9
Error: 2 dead link(s) found.
```
**结论（实测，非推测）：VitePress 2.0.0-alpha.20 只校验目标页面，不校验锚点。**
仓库 `.vitepress/config.mts` 未设 `ignoreDeadLinks`（默认 false），实仓 `docs:build` **11.59s 通过、零告警**——
但据上实验，**该结果对锚点有效性零信息量**。任务书「VitePress 的中文标题锚点转换规则必须实测确认」→ 已实测，见 3.3。

### 3.2 中文标题锚点规则（从 dist 实际 `id` 读出）
| Markdown 标题 | 生成 id |
|---|---|
| `## ② 武器五栏表（8 条）` | `_2-武器五栏表-8-条` |
| `### W1 变量槽声明：先写死"什么不变"，再写"哪一格可变"` | `w1-变量槽声明-先写死-什么不变-再写-哪一格可变` |
| `# 理论缺口一「…」取证武器库` | `理论缺口一「…」取证武器库` |

规则：**带圈数字 `②`→`_2`（前缀下划线）；全角括号 `（）` 删除；全角标点 `：，""`→连字符；英文小写化；空格→连字符。**
中文本身不转写（无百分号编码）。

### 3.3 全库锚点核查
自建扫描器：从 `dist` 反向抽取 1,098 个页面的全部 `id`，对全库 **984 个 .md** 的 **5,388 条**链接
（剥离代码围栏、排除外链与资源）解析，**771 条带锚点链接逐条比对**。

**构建页面上的真实断锚：2 条**

| # | 位置 | 链接 | 正确形式 | 性质 |
|---|---|---|---|---|
| 1 | `meta/brand-vi-research/round-24-evidence/gap1-whole-system.md:229` | `#武器五栏表8-条` | `#_2-武器五栏表-8-条` | 🔴 **真断链**。同页另一处（L~232 区块）**已用正确形式** `#_2-武器五栏表-8-条`，同页自相矛盾；漏掉 `②` 前缀 |
| 2 | `meta/writing-style/visual-rules/index.md:53` | `#小节名` | — | ⚪ **非缺陷**。该行是「写作约定表」里的**格式示例**（`[文字](#小节名)`），非导航链接 |

其余 101 条 bad-anchor 全部落在 `notes/`、`meta/source-engineering/`、`meta/ai-collaboration/drafts/`——均为
`.vitepress/config.mts:317` `srcExclude` 排除的目录，不进构建，**不构成站内断链**。

**no-page（非锚点）：0 条真实缺陷。** 初筛 163 条经三轮降噪后归零：
- 42 条为 `/`（我的脚本对根页 `index.html`→`/` 的映射 bug；实测 `dist/index.html` 存在，构建亦通过）
- 模板占位符 `/path/`、`href`、`/l1-modeling/...` 等（`meta/writing-style/**`、`meta/conventions/**`）
- 资源文件链接 → 已改为单独校验磁盘存在性，**缺失资源 0**

### 3.4 与既有检查器的对比
`scripts/check-deadlinks.mjs` 仅验目标文件存在（已读源码确认），**不验锚点**——任务书判断正确。
即：**当前 CI（`pnpm run ci` = lint + docs:build）对锚点的检出率为 0。** 771 条锚点无一被任何自动化把关。

---

## 4. 术语漂移

| 词 | 各层定义出处 | 是否真冲突 |
|---|---|---|
| **模式** | ① 资产配置型：`brand-vi-design-reasoning.md:86/103/105/107`、操作库 `E1 把同一套资产配置成表达模式`（`:219`）② 结论/分类型：`situation-index.md` 第 2 层「模式一…模式六十二」，定义见 `:70`「结论**回答什么问题**、有多可信」 | ✅ **真漂移**。同词在末端层指「可制作的东西」，在证据层指「一条结论」。二者无互指、无消歧。操作库 E1 卡标题即含「表达模式」，与 `模式四十` 同形不同指 |
| **层** | ① `layer: aesthetics`（frontmatter 分类，64 处）② `meta/writing-style/l-layer-concept-promotion/index.md:17`「L 层概念页」= 成熟度 ③ 美学认知「层次」 | ❌ 不冲突。①②分属治理元层与内容分类，③为普通义。**跨域同名，非漂移** |
| **轨道** | ① 视觉实体：`commercial-art-development.md:77`「轨道细线」、`broad-scan-beauty.md:83` ② 流程义：`round-24-evidence/cards-S1-S3-research-direction.md:127`「双轨年度日历：轨道一…轨道二」 | ❌ 不冲突。①为被描述对象的形状特征，②为编排隐喻，且 127 行当场自定义了两轨含义 |
| **角色** / **关系** / **入口** / **字段** | 未做逐层穷举 | ⚠️ **未扫完**，见下 |

---

## 5. 未扫到 / 受限

1. **术语漂移未穷举**：「角色/关系/入口/字段」四词未做分层定义比对（时间预算）。「关系」一词全库 >2000 处且跨美学/工程两域，未系统抽样。**结论不可信，勿引用。**
2. **`.tmp/` 未纳入**：`aesthetics-continuity/`、`progressive-reading/` 等历史快照含大量同形编号（`A1`–`A6` 命中 60+ 文件）。因 gitignore 且非活层，按「活层」口径排除；若将来误入构建，风险面远大于本次结论。
3. **`page-count-fixed.tsv` 未采信**：按任务书要求未使用其断言（1,543/1,561 为「从未测量」）。本报告所有分母均为自测值。
4. **工作区非干净 HEAD**：`git status` 显示 30+ 文件已修改未提交。本报告结论适用于**当前工作区状态**，与已提交 HEAD 可能不同。
5. **未验证渲染后的 DOM 行为**：锚点比对基于构建产物 HTML 的 `id` 属性；未在浏览器中实测 VitePress 客户端路由跳转。

---

## 6. 结论

| 类别 | 发现数 | 其中「错」（会误导） | 其中「缺」（仅缺口） |
|---|---:|---:|---:|
| 1 编号混淆 | E 系四方撞号 **1 族 / 5 处字面碰撞** + 治理登记缺 **2 套**（H1–H8、工程 E1–E5）；A 系 **0 处漏网** | 5 处碰撞 | 2 套未登记 |
| 2 判据编号 | 检查器 **0 错 0 警**；漏网 **0**；**2 处被推翻的断言**；1 处潜在规则缺口 | 2 处错值 | 1 处缺口 |
| 3 锚点断链 | 构建页面真断锚 **1**；非缺陷 **1**；CI 锚点检出率 **0** | 1 | 1（CI 盲区） |
| 4 术语漂移 | 「模式」**1 处真漂移**；「层」「轨道」经查**不冲突** | 1 | — |

**VERDICT: PARTIAL** — 四类均已实测并给出可签发结论，但术语漂移仅完成 2/7 高危词，且工作区含未提交修改。
