---
line_reference_map: meta/brand-vi-research/.assets/midlayer-line-history.json
title: 中间两层审计报告（00-structures / 01-learning / 02-methods / 03-applications）
description: 第 25 轮自下而上反向审计产物之一，正文为 agent 原稿，父裁定附于文末
status: draft
verification_status: 报 23 篇中间层页面 17 篇悬空、M01–M15 仅 M14 被能力页调用、教学层不能作方法论依据
confidence: ★★★☆☆
created: 2025-11-24
type: overview
layer: meta
group: brand-vi-research
---

> **取证原稿、未经父验裁定 —— 正文为 agent 原稿，父会话只在文末追加裁定，不改写正文。**

# 中间两层审计报告（00-structures / 01-learning / 02-methods / 03-applications）

仓库：`/Users/lisonghao/code/world-map`　审计日期：2026-10-16　性质：只读审计，未修改仓库

## 0. 纪律声明

- 未采用 `meta/brand-vi-research/page-count-fixed.tsv` 的任何断言（1,543/1,561 行偏移为"从未测量"，非 0）。
- 未采用任何页面的"本库统计"措辞；本报告全部数字为本次实测（`grep`/`wc -l` 直接对当前工作树）。
- 行数实测与任务书完全一致，可作为分母锚点：
  `00-structures` 1,110 行/10 篇 · `01-learning` 528 行/4 篇 · `02-methods` 518 行/5 篇 · `03-applications` 429 行/4 篇 · `brand-capabilities` 1,155 行/9 篇（含 index）。
- 「搜不到」已做反向检索：M03/M12 用大小写不敏感与 `#m0?3` 两种写法全树复检；A01/A02 用 `A0[1-9]` 正则全树复检；能力页引用同时用 Markdown 链接 `](...)` 与裸路径两种方式提取。

## 1. 悬空清单

八张能力页对中间两层的实际触达（`aesthetics/brand-capabilities/*.md` 全部出链已逐页提取）：

| 层 | 篇章数 | 被能力页触达 | 悬空（cap=0） | 悬空率 |
|---|---|---|---|---|
| 00-structures | 10 | 2（A1、A3） | **8** | 80% |
| 01-learning | 4 | 1 | **3** | 75% |
| 02-methods | 5 | 1 | **4** | 80% |
| 03-applications | 4 | 2 | **2** | 50% |
| 合计 | 23 | 6 | **17** | **74%** |

被触达的 6 篇及唯一来源：
- `00-structures/experience-question` ← `research-strategy.md`
- `00-structures/medium-generation` ← `strategy-to-concept.md:180`
- `01-learning/independent-project` ← `end-to-end-validation.md:117`（**仅页脚相关链接**）
- `02-methods/critique-transfer` ← `evaluation-selection.md`、`system-transfer.md`
- `03-applications/brand-vi` ← `agent-execution.md`、`brand-capabilities/index.md`（cap=4）
- `03-applications/vi-rules-handoff` ← `production-handoff.md:97`

悬空的具体条目（cap=0，且能力页完全未提）：
- **00-structures（8/10）**：`index.md`、`content-map.md`、`learning-path.md`、`research-fields.md`（研究领域地图，182 行，全库最大单篇之一）、A2 `form-relations`、A4 `context-interpretation`、A5 `conception-creation`、A6 `critique-development`。**认知骨架六个节点里有四个没有任何能力页在用。**
- **01-learning（3/4）**：`objects-to-inquiry`（152 行）、`relations-to-expression`（167 行）、`rules-to-practice`。
- **02-methods（4/5）**：`index.md`、`observation-comparison.md`（M01–M05）、`translation-generation.md`（M06–M10）、`object-relations.md`。
- **03-applications（2/4）**：`art-practice.md`（145 行）、`digital-surface.md`。

**最严重的孤岛**：`research-fields.md`——它是 02-methods/index.md 指定的范围选择入口（「尚在选择研究范围时，先用研究领域地图展开」），但没有任何能力页可达。反向看，`brand-capabilities/index.md` 只链到 `/aesthetics/00-structures/`（目录级，不落到具体节点），未落到 `research-fields`。

## 2. M01–M15 被调用情况

能力页对 M 编号锚点的引用总数 = **1**（`system-transfer.md:63` → `critique-transfer#m14`）。

| M | 名称 | 全树入链 | 来自能力页 |
|---|---|---|---|
| M01 | 确定观察边界 | 1 | 0 |
| M02 | 选择比较尺度 | 3 | 0 |
| **M03** | **比较相对关系** | **0** | **0** |
| M04 | 比较尺度与时间 | 3 | 0 |
| M05 | 保留竞争解释 | 1 | 0 |
| M06 | 把感受展开为条件 | 2 | 0 |
| M07 | 将概念改写为动作与状态 | 4 | 0 |
| M08 | 迁移关系结构 | 7 | 0 |
| M09 | 分配职责与联合信号 | 6 | 0 |
| M10 | 从实际条件反推实现 | 5 | 0 |
| M11 | 分开反馈支持的判断 | 1 | 0 |
| **M12** | **定位修改层次** | **0** | **0** |
| M13 | 保留基准并安排替换 | 5 | 0 |
| M14 | 条件迁移 | 2 | **1** ✅ |
| M15 | 校准证据与更新判断 | 4 | 0 |

- **M03 与 M12 全树入链为 0**：除 `02-methods/index.md` 的选择表与所在文件内的导航句（`observation-comparison.md:42`「进M03」、`critique-transfer.md:26`「再用M12定位修改」）外，`aesthetics/`、`meta/` 下无任何页面引用它们。`.tmp/` 历史快照里曾有引用（`form-relations.md:28 #m03`、`critique-development.md:32 #m11 #m12`），**当前树中这些引用已消失**——属"缺"，不是"错"。
- 编号闭合性：M01–M15 无断号、无引用不存在的 M；`02-methods/index.md` 的 15 条锚点全部解析成功（按 slug 小写化后逐条比对目标 H2，无死链）。M 族自身的内部衔接是完整的（M01→M05→M06→M10→M11→M15 链条在正文导航句中闭合）。**问题不在编号完整性，在无人调用。**
- M07/M08 的来源登记表次序：M12/M08 附近 `translation-generation.md:64` 留有一段自陈修订理由（把来源登记从 M08 末尾前移到 M07，理由是"真正产出候选的 H2、H3、A3 和概念生成都不经过 M08"）——这是编辑推理留在正文里，非读者内容。属体例瑕疵，非事实错误。

**判据来源核查（"判据是否来自未检验页"）**：
- M15 自身的判据纪律是干净的：它要求"区分归纳与留出、按实际文件身份与分析单位与分母"，并指向 `brand-vi-appreciating-method` 与 `vi-intake`，未挂靠单例判据页。
- 真正未检验的判据页在 meta 层，且**能力页引用时已带限定**：`handoff-criteria.md` frontmatter 明写"未经检验 — 从未在真实交付上跑过（有效分母 3，检验覆盖 0/3）"；`production-handoff.md:97` 引用它时补了"其整体有效性继续通过接手任务验证"。`situation-criteria.md` 的 current-use 表记录 B-6 已改写解禁（21 页已检/13 页适用）、C-1 收窄版未复测、C-2 停用。
- 结论：**没有发现 M 方法把判据挂靠在未检验判据页上的实例**；反例纪律是显式写下的（`round-24-arsenal-index.md` 裁决二以 n=1 否决挂载 W9）。这一项干净。

## 3. A1–A6 与另外两套编号的混淆风险

**权威登记在 meta 层，不在读者层。** 编号澄清的完整版本只存在于：
- `meta/brand-vi-research/round-24-arsenal-index.md:266-273`——"库里实存**四套**编号，同形不同指，不可互为证据"：①认知骨架 A1–A6（定位）②操作库资产卡 A1/A2（制作）③操作库系统卡 E1–E5（制作）④手册自身章节码 A01/A02（中信 VIS p3「A01 主标志释义」、p4「A02 主标志制图」，600dpi 目视）。
- `meta/brand-vi-research/round-24-evidence/topic-cognitive-skeleton.md:64-65,181`——引用纪律"写 A2 必须四选一说清"，并给出可推翻条件。
- `meta/aesthetics-research/reader-integration-20261016.md:32`——承认"M 方法、H 路由、S/A/E 卡和认知 A1—A6 同时出现"增加阅读负担。

**风险一（最实际）：六个节点页自身零提示。** `00-structures/` 全目录检索 `A01`、「手册章节」、「资产卡」、「同形」——**六个节点页无一处提及编号冲突**，全部以裸 "A1"…"A6" 行文。读者进入 A2 页看到"A2"，无从知道手册里也有一张叫"A02 主标志方格制图"的图纸。

**风险二：中间层唯一的澄清只覆盖四套中的两套。** `02-methods/index.md:96` 是读者层唯一提到冲突的地方：「认知骨架的A1—A6标记问题，操作卡中的A1—A6标记资产制作；本页用'节点'与'资产卡'区分。」——**完全未提手册章节码 A01/A02 与系统卡 E1–E5**。meta 层记的是四套，读者层讲的是两套，且"资产卡 A1/A2"在 `brand-vi-operation-library.md` 实际已扩到 **A1–A6**（A3 特征转译、A4 摄影类别、A5 字体角色、A6 色板角色），连"两套"的表述本身也已滞后于实存编号。

**风险三：读者层已出现实际混用。** `00-structures/content-map.md:116` 在一段走认知骨架的叙述中直接写「用[资产卡A3特征转译]制作」——此处 A3 是操作库资产卡，同一段的前后文在讲节点关系，未加任何区分。同页 62–98 行大量用 "A1，A3 与 A4" 标注理论层归属，与资产卡 A1–A6 同形。

**风险四：同一案例两套标注并存，已在漂移。** `01-learning/relations-to-expression.md:126-140` 用表格逐节点写「A1 经验与问题 … A6 批评与发展」；`00-structures/content-map.md:116` 用散文写同一纸材料案例的贯通。两处内容重叠但节点标签体系不同（前者认知节点、后者资产卡），互相不引用。属"缺"（缺交叉引用），尚未构成事实冲突。

**交接闭合性核查**：content-map.md:30-35 声称六节点"相互支撑的工作"。实测链接矩阵：

| 节点 | 指向的其他节点 |
|---|---|
| A1 / A2 / A3 / A5 / A6 | **各指向全部 5 个**（闭合） |
| **A4 `context-interpretation`** | 只指向 A1、A2、A3、A5 —— **无 A6** |

全目录检索确认：A4 页内不含 `A6` 或 `critique-development` 的任何引用。其交接段（`context-interpretation.md:89-91`）写"进 A5 继续取舍"，止于 A5。**六节点环缺 A4→A6 一条边**——解释层的成果没有交付给批评层。属"缺"。

**A1 证据不对称核查：登记属实，但未向下游传递。**
- `experience-question.md:64` 如实登记：正面例（"该给身体判据时条款长什么样"）只有观夏一份，且**明确声明"观夏品牌介绍不是 VI 手册，它是一份品牌介绍"**；反例侧（明确拒绝给阈值）有宝马 CI 这一份**规范件**。并给出使用限制："引用前者可用，引用后者须先补一份 VI 手册里的同类条款。"
- `experience-question.md:60` 还给出 A1→下游的实际分流闸门：有判据的进规则层、没判据但确有身体感受的进评审层、明确拒绝的进**豁免层**，并强调"「没有判据」与「明确不要」是两种不同状态"。
- **登记质量合格（错值 0，限定明确）。但闸门未随引用传递**：三分类（规则层/评审层/豁免层）全树只出现在 4 处，其中 3 处在 meta，唯一读者层位置就是 `experience-question.md` 自身。唯一引用 A1 的能力页 `research-strategy.md` 全文检索 `观夏|宝马|不对称|豁免|规则层`——**零命中**。
- 影响判断：这是"缺"而非"错"。A1 自己的推导被限定住了，但下游从 A1 取用的人看不到这个限定。风险随引用链传播而放大。

## 4. 教学单元能不能当方法论依据？

**正面回答：不能，且库内已有页自己划了这条界，本次审计确认这条界是成立的。**

依据：
1. **引用位置证明它不是依据。** `end-to-end-validation.md` 对 `independent-project` 的唯一引用在第 117 行，位于 `## 相关链接` 页脚链接表；正文（第 21–60 行，九个检查位置表与四个贯通方法）**从未引用教学层**。任务书"被能力页当依据引用"的前提**不成立**——这是页脚导航，不是论证承重。
2. **该页自身已排除教学证据。** `end-to-end-validation.md:23`："教学试作与资料审计也能推进知识，**阶段结论与真实品牌项目分别记录**。"第 25 行进一步限定外部案例"尚不能拼接为一个真实项目的完整过程"。这是把教学层明确划在贯通验证的证据线之外。
3. **成熟度不齐。** 四篇教学页 `objects-to-inquiry` 的 `status: draft`（另三篇 mature），`confidence` 均为 ★★★☆☆。draft 级教学单元作方法论依据不成立。
4. **功能定位不同。** 教学页 frontmatter `source` 为"院校教学对读/教学构想/学习单元编排"，`group: aesthetics-learning`；其正文产物是练习与过程档案（"作品完成度与自己承担的决定分别记录"），不是可迁移的判据。

正确用法：教学层可作为**练习路径与过程记录格式**的依据，不可作为**判据、方法有效性或贯通结论**的依据。库内现状（仅页脚链接）恰好符合这个正确用法——**未发现教学层被越权当作方法论依据的实例**。

**与理论层是否重复**：存在结构性重叠，集中在"纸材料案例贯通"这一段。`relations-to-expression.md:126-140`（六节点表）与 `content-map.md:116`（同案例散文）各写一遍，标注体系不同、互不引用。当前尚未产生事实冲突，但这是明确的**双版本漂移位**。其余三篇教学页主要承担练习编排与责任递进，与理论层分工尚清楚。

## 5. 应用工作台与能力页的关系

- `03-applications` 四篇中两篇被能力页使用：`brand-vi`（cap=4，入口级）、`vi-rules-handoff`（cap=2，被 `production-handoff.md` 当共同字段引用）。
- **两套入口目前不冲突，因为能力页自己作了分工声明**：`agent-execution.md:22`「六模块组织任务范围，**工作台定位当前问题**，路由与操作卡帮助选择和制作；执行接口记录调用及产物之间的关系」——工作台被定位为"定位当前问题"的下位环节，能力页是编排层。`03-applications/brand-vi.md` 的"此刻最重要的未知 → 先做什么比较"表（4 行）与 `strategy-to-concept.md` 的做法**互补而非重复**：工作台给未知分类，能力页给可交付动作与回返。
- 但工作台的自主性远高于能力页对它的使用：`art-practice.md`（145 行）与 `digital-surface.md`（83 行）**零可达**，且 `brand-vi.md:20` 明确标注"上表是**待执行的检查建议，不能当成此作品已有结果**"。即工作台提供的是待执行方案，能力页提供的是已接线方法——**两者的证据成熟度不同，混用会把"待执行"读成"已验证"**。这是当前唯一实质性的双入口风险。

## 6. 最严重的一处

**认知骨架的编号冲突被完整登记在读者到不了的 meta 层，而进入 A2/A3 这类页面的读者看不到任何提示。**

后果：读者在 `form-relations.md` 读到"A2"，在 `brand-vi-operation-library.md` 读到"A2 把已有识别拆成可扩展的图形操作"，在 600dpi 看到的手册里读到"A02 主标志方格制图"——三者同名而无任何页面告知它们不同指。`round-24-arsenal-index.md` 写明"不可互为证据"，但该句的执行位置与读者的实际动线**完全错位**：纪律写在离读者最远的文件里，而 `content-map.md:116` 已经出现实际混用。

这会让读者作出一个具体的错误判断：把「A2 形式与关系」当作**手册第 A02 节**的理论依据来引用，从而把一张具体图纸的证据错接到一个提问动作上——`topic-cognitive-skeleton.md:65` 已明写二者"前者是一张具体图纸，后者是一类提问动作"。

## 7. 附：证据索引

- 能力页出链提取：`grep -oE '\]\([^)]+\)'` 逐页，覆盖全部 9 个文件
- M 锚点解析：按 GitHub slug 规则（小写化、空格转连字符）比对目标 H2，`02-methods/index.md` 15 条全部解析成功
- M03/M12 反向检索：`grep -rniE 'm0?3|m1?2'` 全树（含 meta/），仅命中自身导航与 meta 讨论件
- 编号四套：`round-24-arsenal-index.md:266-273`、`topic-cognitive-skeleton.md:60-65,178-186`
- 资产卡实存编号：`brand-vi-operation-library.md` H3 标题 S1–S3、A1–A6、E1–E5
- A 节点交接矩阵：逐页提取 `./<node>` 与 `[AN]` 两种写法
- A1 不对称：`experience-question.md:60,64`
- 闸门未传递：`grep -rlnE '豁免层|规则层'` → 4 处，3 处在 meta
- 教学层引用位置：`end-to-end-validation.md:23,25,117`
- 判据页检验状态：`handoff-criteria.md`、`situation-criteria.md` frontmatter + current-use 表

## 8. 未解决 / 需上游判断

1. A4→A6 缺边：是有意设计（解释层不直接进批评层）还是遗漏，需骨架作者裁定；本次仅报事实。
2. `handoff-criteria` 检验覆盖 0/3、`situation-criteria` C-1 未复测：被 `production-handoff.md`、`logo-wordmark-craft.md` 引用时已带限定语，是否足够需证据层复核。
3. M03/M12 入链为 0：`.tmp/` 快照显示引用曾存在后消失，删除动机未在库内留痕，无法判断是有意裁撤还是误删。
4. 未审计 `book-guides/`、`notes/`、`evolution/` 等目录是否另有引用路径；本次范围限定在任务书指定四层。
