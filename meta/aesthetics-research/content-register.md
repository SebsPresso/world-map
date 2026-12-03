---
title: 美学完整文档目录
type: overview
layer: meta
group: aesthetics-research
status: mature
source: 现有美学与VI研究文档的职责归位
last_updated: 2026-10-15
related:
  - /aesthetics/00-structures/content-map
  - /meta/aesthetics-research/open-questions
  - /meta/aesthetics-research/teaching-foundations
---

# 美学完整文档目录

为每份已整理内容登记职责、认知节点与调用位置，使专题、方法、证据、复核、实践、历史与工作稿都能找到去向。

> ⚠️ **「认知节点」列现已定义并按实测重填（第 25 轮）。定义在先，回核在后。**
>
> **一、本列现在采用哪种读法（本页自定义，全库此前无定义）**
>
> **「覆盖 Aₙ」＝正文出现该节点编号 `Aₙ`，**或**该文档链到 `00-structures/` 下的对应节点页。二者有其一即算覆盖。**
>
> | 候选读法 | 是否采用 | 理由 |
> |---|---|---|
> | ①正文写出编号 | **采用（与②取并集）** | 可复算、可回核，读者按节点检索时能直接命中 |
> | ②链到节点页 | **采用（与①取并集）** | 只看①会漏掉「可达但没写编号」的文档；可达性本身就是可用证据 |
> | ③只承担该节点职责 | **不采用** | 无法从文档本身查证＝不可证伪；按③填表，这列恒等于「当初怎么填的」，是循环论证——实测 38.1% 对不上正是③的必然结果 |
>
> **图例**：数字＝正文写了该编号；`Aₙ†`＝**正文没写编号，但链到了该节点页（可达，只是没写号）**，单独标出以免与真正写过的混为一谈；
> `—`＝**正文无编号、也未链任何节点页，确实不覆盖任何节点**（不是漏填，是实测为零）。
>
> ⚠️ **两条排除规则（踩过的坑，务必沿用）**
> 1. **`/aesthetics/00-structures/` 是目录地址，不是节点页**，不构成对任何节点的覆盖。`brand-vi` 工作台的 `related` 只有这个目录地址，因此它不覆盖任何节点。
> 2. **本库另有一套编号复用 `A1`–`A6` 字形**：判据编号形如 `A1-1`／`A2-3`，模块清单形如 `S1/A1/A2/A5/E4`。测「是否写出节点编号」时必须用
>    `(?<![A-Za-z0-9_])A[1-6](?![A-Za-z0-9_\-0-9])`（排除 `A1-1`）。
>    ⚠️ **切勿用 `\b`**：Python 的 `\b` 把 CJK 当词字符，`A1经验与问题` 会漏配；本项目已因此出过两次错。本页全部数字由该修正写法产出。
>
**二、实测结果（两次口径，均保留；测量时间点 2026-10-16 16:32 CST）**

| 口径 | 有效分母 | 已一致 | 有出入 | 零覆盖 |
|---|---:|---:|---:|---:|
| 只看正文编号（原口径） | 203 | 118（58.1%） | 56（27.6%） | 29（14.3%） |
| 编号 ∪ 节点链接（现口径） | 210 | 130（61.9%） | 80（38.1%） | — |

⚠️ **两个分母相差 7 行，来源已查明**：其中 **5 行指向的是目录而非 `.md` 文件**
（`/aesthetics/00-structures/`、`/aesthetics/02-methods/`、`/meta/brand-vi-research/`、
`/meta/aesthetics-research/`、`/meta/evolution-log/`）。原口径的脚本把它们判为失效而排除，
现口径把它们计入。**这些是目录索引页，不是文档**——计入分母是否恰当是一个尚���裁定的问题，
两个口径因此**并列保留、不作合并**。

---

## 🔴 第 25 轮父会话裁定：**表内数值重填已全部回退**

> **worker 曾按上列定义重填 93 行（+143/−93）。父会话复核后全部还原为原值。**
> **保留的是定义与测量，丢弃的是重填。**

**回退理由（实测证据）**：定义里的第一条「正文出现编号 `Aₙ` 即算覆盖」**在有回退路由的页面上不成立**。

坐实样本——六个认知骨架节点页，每一个都被从「它自己那一个节点」判成了「覆盖全部六节点」：

| 页面 | 自身节点（H1 即证） | 重填后 | json 原值 |
|---|---|---|---|
| `00-structures/conception-creation.md` | **A5** 构想与创作 | A1–A6 | `['A5']` |
| `00-structures/critique-development.md` | **A6** | A1–A6 | `['A6']` |
| `00-structures/experience-question.md` | **A1** | A1–A6 | `['A1']` |
| `00-structures/form-relations.md` | **A2** | A1–A6 | `['A2']` |
| `00-structures/medium-generation.md` | **A3** | A1–A6 | `['A3']` |
| `00-structures/context-interpretation.md` | **A4** | A1–A6 | `['A4']` |

原因在正文里一目了然。`conception-creation.md:81`：

> 缺少经验细节回**A1**，组织松散进**A2**，
> 材料响应改变方向回**A3**，来处或立场需重查进**A4**。

⚠️ 这些是**回退路由指针**（「出问题就去找 A1」），**不是「本页覆盖 A1」**。
把它计入覆盖，等于**把六个骨架节点页全部改成「覆盖一切」**——这比原来的错值更误导。

**全表受影响 42 行**（重填值 ⊋ 原值），**降级 51 行**（重填值 ⊊ 原值）。
⚠️ **`catalog.assets/documents.json` 里那 242 条 `nodes` 本来是对的**，
是这次重填**覆盖掉了正确值**——而**没有任何 lint 校验 md ↔ json**，所以没有报错。

**⚠️ 补一条父会话另做的实测，它改变了这件事的性质**：

`catalog.assets/documents.json`（242 条 `documents[].nodes`）与本表 md
**在 203 个可比路径上完全一致，零分叉**（路径写法只差前导 `/` 与 `.md` 后缀）。

⇒ **md 与 json 一直是一对自洽的数据**，它们一起声称的节点覆盖与正文实际写出的编号不符，
**但彼此没有矛盾**。worker 所说的「json 会与本表分叉」是**重填之后**才出现的状态，现已随回退消失。

⚠️ 因此这 42 行膨胀不是「覆盖掉了正确值」这么简单，而是：
**重填拿一条不可靠的规则（正文出现编号＝覆盖），去覆盖一对本来就自洽、且与 json 完全对齐的数据。**
其中六个骨架节点页，json 记的 `['A5']`／`['A6']` 等**与各自 H1 完全相符**——是本页原值对、json 对，
只有那条规则错。

⇒ **结论：定义（可复算、可回核、不循环论证）是可用的；「正文出现编号 ⇒ 覆盖」这条规则不可用。**
**正确的重填需要一条能区分「路由提及」与「承担该节点」的规则**，那是独立一轮工作，本轮未做。
⚠️ 本表数值**维持原样**，不做任何猜测性修改。

**三、原表错值与缺值的分布（仅登记，未改）**
> - **错值（声明多了，会主动误导）**：45 行被撤下至少一个此前声明、实测并未覆盖的节点，其中 `能力补充` 9 行、`基础与解释专题` 4 行、`专项方法` 4 行、`知识维护` 4 行最集中。
> - **缺值（声明少了，只是缺口）**：35 行补齐了实测确有、此前漏填的节点。
> ⚠️ **两类都只是「与实测不符」，不等于文档写得不好**——能力页与工作台那组仍是全表失配最集中处：`end-to-end-validation`、`logo-wordmark-craft`、`production-handoff`、`system-transfer` 四份字面与节点链接双双为 0。
>
> **四、关于两张入口工作台（刻意不按「入口页应当覆盖全部」处理）**
> `brand-vi` 与 `digital-surface` 面向初学者，其价值确实在「按认知节点组织学习顺序」，但**「编排学习顺序」不等于「覆盖该节点」**——覆盖讲的是本文档自身是否承载该节点内容。
> 二者实测：`brand-vi`＝`—`（只有目录地址），`digital-surface`＝`A3†`（只链 `medium-generation`）。
> ⇒ 本列不再宣称它们覆盖 A1–A6，**但它们的入口/序位职能不受影响、仍由「调用位置」列承担**；把它们写成 `A1–A6` 只会让按节点检索的读者翻到从未提及该编号的页面。
>
> **五、两条已知缺口（不在本轮修复范围）**
> 1. **`catalog.assets/documents.json` 仍是旧的自报值**，与本表现已不一致；本轮只拥有本 `.md`，未同步 json。三项 lint 均不校验 md↔json 对应关系，故不报错，但两者已分叉。
> 2. **正文散见式提及无法逐条判语义**：`S1/A1/A2/A5/E4` 这类模块清单与真正的节点引用在正则层面无法区分；本列按字面计入，可能高估少量行的覆盖。

本次登记210份站点文档与32份相关本地工作稿。范围包括美学、VI研究、归位历史与教学维护；图像和原始数据跟随其所属文章，未读手册库继续按研究计划推进。

研究报告快照、预判及源页图像作为回流页面资产单独登记，不混入文档或独立品牌计数。

职责和节点用于知识定位；内容完成状态、原查阅范围与结论强度分别维护。原报告的日期、页码和独立复核范围继续保留，目录登记不替代原件复核。

首次学习从[一轮观察与改变](/aesthetics/01-learning/relations-to-expression#第一轮-先完成一次观察与改变)起步；此页在需要回查位置时使用。专题之间怎样生长由[内容地图](/aesthetics/00-structures/content-map#新内容从哪项认识继续长出)维护，逐轮责任由[学习路径](/aesthetics/00-structures/learning-path)维护。

## 内容层次与数量

<a :href="catalogUrl">机器可读目录</a>保存相同的文件、职责、节点、使用入口及状态，供后续登记与检查。

| 职责 | 文档数 | 使用方式 |
|---|---:|---|
| 专项方法 | 9 | 通过下方对应组进入 |
| 专题证据 | 65 | 通过下方对应组进入 |
| 共同方法 | 5 | 通过下方对应组进入 |
| 初扫与比较 | 11 | 通过下方对应组进入 |
| 历史快照 | 12 | 通过下方对应组进入 |
| 基础与解释专题 | 10 | 通过下方对应组进入 |
| 处境与修正 | 3 | 通过下方对应组进入 |
| 学习单元 | 4 | 通过下方对应组进入 |
| 实践与反馈 | 14 | 通过下方对应组进入 |
| 应用专题 | 9 | 通过下方对应组进入 |
| 应用工作台 | 4 | 通过下方对应组进入 |
| 教学依据 | 1 | 通过下方对应组进入 |
| 本地工作稿 | 32 | 通过下方对应组进入 |
| 来源复核 | 20 | 通过下方对应组进入 |
| 演进记录 | 2 | 通过下方对应组进入 |
| 知识维护 | 11 | 通过下方对应组进入 |
| 研究维护 | 10 | 通过下方对应组进入 |
| 能力补充 | 9 | 通过下方对应组进入 |
| 认知骨架 | 11 | 通过下方对应组进入 |

## 认知骨架

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [A5 构想与创作](/aesthetics/00-structures/conception-creation) | A5 | [使用入口](/aesthetics/00-structures/) |
| [美学内容归位与补充顺序](/aesthetics/00-structures/content-map) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/00-structures/) |
| [A4 语境与解释](/aesthetics/00-structures/context-interpretation) | A4 | [使用入口](/aesthetics/00-structures/) |
| [A6 批评与发展](/aesthetics/00-structures/critique-development) | A6 | [使用入口](/aesthetics/00-structures/) |
| [A1 经验与问题](/aesthetics/00-structures/experience-question) | A1 | [使用入口](/aesthetics/00-structures/) |
| [A2 形式与关系](/aesthetics/00-structures/form-relations) | A2 | [使用入口](/aesthetics/00-structures/) |
| [美学认知骨架](/aesthetics/00-structures/) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/00-structures/) |
| [美学渐进学习路径](/aesthetics/00-structures/learning-path) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/00-structures/) |
| [A3 媒介与生成](/aesthetics/00-structures/medium-generation) | A3 | [使用入口](/aesthetics/00-structures/) |
| [美学研究领域与认知路径](/aesthetics/00-structures/research-fields) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/00-structures/) |
| [美学](/aesthetics/) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/) |

## 学习单元

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [自主课题与过程档案](/aesthetics/01-learning/independent-project) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/00-structures/learning-path) |
| [物件关系的三个创作练习](/aesthetics/01-learning/objects-to-inquiry) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/03-applications/art-practice) |
| [从观察与关系走向表达语言](/aesthetics/01-learning/relations-to-expression) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/00-structures/learning-path) |
| [从规则读解走向试作与交接](/aesthetics/01-learning/rules-to-practice) | A2、A3、A4、A5、A6 | [使用入口](/aesthetics/00-structures/learning-path) |

## 应用工作台

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [艺术观看与创作工作台](/aesthetics/03-applications/art-practice) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/03-applications/art-practice) |
| [品牌VI设计工作台](/aesthetics/03-applications/brand-vi) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [数字表面与Hero工作台](/aesthetics/03-applications/digital-surface) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [VI规则 参照与交接工作台](/aesthetics/03-applications/vi-rules-handoff) | A2、A3、A4、A5、A6 | [使用入口](/aesthetics/03-applications/brand-vi) |

## 能力补充

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [AI agent的品牌创作执行接口](/aesthetics/brand-capabilities/agent-execution) | A1、A3、A5、A6 | [使用入口](/aesthetics/brand-capabilities/) |
| [完整品牌项目的贯通验证](/aesthetics/brand-capabilities/end-to-end-validation) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/brand-capabilities/) |
| [品牌方案评价与选优](/aesthetics/brand-capabilities/evaluation-selection) | A1、A4、A6 | [使用入口](/aesthetics/brand-capabilities/) |
| [品牌推导能力补充计划](/aesthetics/brand-capabilities/) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [原创标志与字标精修](/aesthetics/brand-capabilities/logo-wordmark-craft) | A2、A3、A5、A6 | [使用入口](/aesthetics/brand-capabilities/) |
| [品牌生产与资产交付](/aesthetics/brand-capabilities/production-handoff) | A3、A4、A6 | [使用入口](/aesthetics/brand-capabilities/) |
| [品牌研究与战略定义](/aesthetics/brand-capabilities/research-strategy) | A1、A4 | [使用入口](/aesthetics/brand-capabilities/) |
| [品牌策略到创意概念](/aesthetics/brand-capabilities/strategy-to-concept) | A4、A5、A6 | [使用入口](/aesthetics/brand-capabilities/) |
| [视觉生成与系统的跨题材迁移](/aesthetics/brand-capabilities/system-transfer) | A2、A3、A5、A6 | [使用入口](/aesthetics/brand-capabilities/) |

## 应用专题

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [从物件关系发展品牌创作机制](/aesthetics/brand-creative-mechanisms) | A1、A3、A4、A5、A6 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [从肌理与形式关系细化品牌感知方向](/aesthetics/brand-sensory-direction) | A5、A2、A3 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [品牌调性：从切入点到完整表达方向](/aesthetics/brand-tone-strategy) | A1、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [品牌 VI 资产的推导与协调](/aesthetics/brand-vi-asset-derivation) | A5、A2、A3 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [品牌 VI 的组合与变化规则](/aesthetics/brand-vi-composition-rules) | A2、A5、A6 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [品牌 VI 的探索 推导与迭代流程](/aesthetics/brand-vi-exploration-process) | A5、A6 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [品牌 VI 设计骨架研究稿](/aesthetics/brand-vi-framework) | A5、A6、A4 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [品牌字体如何长成排版系统](/aesthetics/brand-vi-typography-system) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [从材料特征到品牌 VI 的推导与迭代](/aesthetics/material-vi-derivation) | A5、A3、A6 | [使用入口](/aesthetics/03-applications/brand-vi) |

## 基础与解释专题

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [审美经验](/aesthetics/aesthetic-experience) | A1、A4 | [使用入口](/aesthetics/03-applications/art-practice) |
| [色彩关系：从相对知觉到画面组织](/aesthetics/color-relations-perception) | A2、A1、A3 | [使用入口](/aesthetics/03-applications/art-practice) |
| [商业艺术的并行发展：形式、物件与体验](/aesthetics/commercial-art-development) | A4、A3、A5 | [使用入口](/aesthetics/03-applications/art-practice) |
| [形式与意味](/aesthetics/form-meaning) | A2、A4 | [使用入口](/aesthetics/03-applications/art-practice) |
| [生命与环境 从材料变化追到系统关系](/aesthetics/life-environment) | A3、A5、A6 | [使用入口](/aesthetics/03-applications/art-practice) |
| [维护与劳动 日常秩序怎样持续](/aesthetics/maintenance-labor) | A3、A4、A6 | [使用入口](/aesthetics/03-applications/art-practice) |
| [感知与身体 中介怎样组织经验](/aesthetics/perception-body-mediation) | A1、A2、A3、A4 | [使用入口](/aesthetics/03-applications/art-practice) |
| [境界与意境](/aesthetics/realm-conception) | A4、A1 | [使用入口](/aesthetics/03-applications/art-practice) |
| [肌理与物质感知：从观看到审美判断](/aesthetics/texture-material-perception) | A3、A2、A5 | [使用入口](/aesthetics/03-applications/art-practice) |
| [明度与明暗结构：从黑白灰进入艺术的形式分析](/aesthetics/value-tonal-structure) | A2、A1、A3 | [使用入口](/aesthetics/03-applications/art-practice) |

## 共同方法

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [批评与迁移方法](/aesthetics/02-methods/critique-transfer) | A6、A4 | [使用入口](/aesthetics/02-methods/) |
| [美学方法与调用地图](/aesthetics/02-methods/) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/02-methods/) |
| [从物件属性发展创作问题](/aesthetics/02-methods/object-relations) | A1、A3、A4、A5 | [使用入口](/aesthetics/02-methods/) |
| [观察与比较方法](/aesthetics/02-methods/observation-comparison) | A1、A2 | [使用入口](/aesthetics/02-methods/) |
| [转译与生成方法](/aesthetics/02-methods/translation-generation) | A5、A3 | [使用入口](/aesthetics/02-methods/) |

## 专项方法

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [品牌 VI 品读方法：从提取到判断](/aesthetics/brand-vi-appreciating-method) | A4、A1、A6 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [品牌 VI 的切入点与设计方法库](/aesthetics/brand-vi-design-reasoning) | A5、A1、A4 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [品牌 VI 策略与操作卡](/aesthetics/brand-vi-operation-library) | A5、A2、A3 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [品牌 VI 的思考策略与启发式路由](/aesthetics/brand-vi-thinking-routes) | A5、A1、A6 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [品牌 VI 的阶段性认知与设计判断](/aesthetics/brand-vi-working-conclusions) | A6、A4 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [载体依赖分级：这 66 条模式里有多少能离开「企业 VI 手册 PDF」](/meta/brand-vi-research/carrier-dependency) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |
| [交接的三份判据（七项检查 · 四句话模板 · 取件状态表）](/meta/brand-vi-research/handoff-criteria) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |
| [二十条必须写进方法的护栏](/meta/brand-vi-research/method-guardrails) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |
| [跨页判别式：D1 达标、D2 作废，以及一份两个判别式都看不见的纯图件](/meta/brand-vi-research/spread-criteria) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |

## 实践与反馈

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [容纳与边界 耗损与时间的比较样稿](/meta/aesthetics-research/boundary-time-study) | A1、A3、A5、A6 | [使用入口](/aesthetics/01-learning/objects-to-inquiry) |
| [被修补的知识的两种阅读样稿](/meta/aesthetics-research/repair-study) | A3、A4、A5、A6 | [使用入口](/aesthetics/01-learning/objects-to-inquiry) |
| [纸纤维的材料表意修正](/meta/brand-vi-research/fiber-correction) | A2、A3、A5、A6 | [使用入口](/aesthetics/01-learning/relations-to-expression) |
| [颗粒感与磨砂表面的设计研究](/meta/brand-vi-research/grain-perception-study) | A2、A3、A5、A6 | [使用入口](/aesthetics/01-learning/relations-to-expression) |
| [纸材料的平面视觉语言与三触点试作](/meta/brand-vi-research/paper-graphic-language) | A2、A3、A5、A6 | [使用入口](/aesthetics/01-learning/relations-to-expression) |
| [材料研究工作室的组合试作](/meta/brand-vi-research/practice-round1) | A2、A3、A5、A6 | [使用入口](/aesthetics/01-learning/relations-to-expression) |
| [材料研究工作室的识别资产与三触点试作](/meta/brand-vi-research/practice-round2) | A2、A3、A5、A6 | [使用入口](/aesthetics/01-learning/relations-to-expression) |
| [材料研究工作室的小尺寸与纸面适配](/meta/brand-vi-research/practice-round3) | A2、A3、A5、A6 | [使用入口](/aesthetics/01-learning/relations-to-expression) |
| [纸材料研究的多信号充分表达](/meta/brand-vi-research/signal-rich-study) | A2、A3、A5、A6 | [使用入口](/aesthetics/01-learning/relations-to-expression) |
| [World Map Hero 的入口与视觉引导](/meta/brand-vi-research/world-map-entry-guidance-study) | A2、A3、A5、A6 | [使用入口](/aesthetics/01-learning/relations-to-expression) |
| [World Map Hero 的比例与布局](/meta/brand-vi-research/world-map-hero-proportion-study) | A2、A3、A5、A6 | [使用入口](/aesthetics/01-learning/relations-to-expression) |
| [World Map 品牌 VI 的入口探索](/meta/brand-vi-research/world-map-vi-entry-study) | A1、A5、A6 | [使用入口](/aesthetics/01-learning/relations-to-expression) |
| [World Map 品牌 VI 的两组系统试作](/meta/brand-vi-research/world-map-vi-system-study) | A2、A3、A5、A6 | [使用入口](/aesthetics/01-learning/relations-to-expression) |
| [World Map公共知识品牌第一轮推导](/meta/brand-vi-research/world-map-brand-round1) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/03-applications/brand-vi) |

## 专题证据

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [品牌 VI 资产推导案例记录](/meta/brand-vi-research/asset-review) | A2、A4、A5、A6 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [品牌 VI 案例深度解析](/meta/brand-vi-research/capability-case-deep-dive) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |
| [品牌 VI 第一轮案例检验](/meta/brand-vi-research/case-review) | A2、A4、A5、A6 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [品牌 VI 组合规则案例记录](/meta/brand-vi-research/composition-review) | A2、A4、A5、A6 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [场所运营里的商业艺术：建筑、影像与节展IP](/meta/brand-vi-research/deep-art-production) | A3、A4、A5 | [使用入口](/aesthetics/03-applications/art-practice) |
| [图形怎样进入构图：Blank ME、每日黑巧与 LEGO](/meta/brand-vi-research/deep-composition) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [持续内容与动态图形：数字媒介中的署名、运动和界面](/meta/brand-vi-research/deep-content-media) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [文化如何转为可观看、可触碰的形式：观夏、闻献与花西子](/meta/brand-vi-research/deep-cultural-translation) | A3、A4、A5 | [使用入口](/aesthetics/03-applications/art-practice) |
| [历史资产跨年代与媒介的重新分工：NASA、Burberry与Cadillac](/meta/brand-vi-research/deep-history-media) | A3、A4、A5 | [使用入口](/aesthetics/03-applications/art-practice) |
| [商业艺术逐条细查：从画面组织到场所与时间](/meta/brand-vi-research/deep-investigation) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [商品形体、材料与空间如何承载记忆：三顿半、Tagi.与Blue Bottle张园](/meta/brand-vi-research/deep-objects-space) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [作品与品牌框架怎样共处：公共文化的两种组织](/meta/brand-vi-research/deep-public-content) | A3、A4、A5 | [使用入口](/aesthetics/03-applications/art-practice) |
| [标志与字标精修 · 案例深度解析报告](/meta/brand-vi-research/logo-wordmark-cases) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |
| [品牌 VI 方法库第三轮案例检验](/meta/brand-vi-research/method-review-round3) | A2、A4、A5、A6 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [品牌 VI 生成过程案例记录](/meta/brand-vi-research/process-review) | A2、A4、A5、A6 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [品牌生产与资产交付 · 案例深度解析](/meta/brand-vi-research/production-handoff-cases) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |
| [十二份服饰、制造与零售资料：商品如何接触身体与日常](/meta/brand-vi-research/round10-sensorial-breadth) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [八份商业与公共机构指南中的字族、字标和内容层级](/meta/brand-vi-research/round11-typography-breadth) | A2、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [图形怎样接到模板、文化与工作流程](/meta/brand-vi-research/round12-presentations-breadth) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [从空间索引到行动文本：十二份公共与机构信息样本](/meta/brand-vi-research/round13-information-breadth) | A2、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [十二份产品与服务资料：视觉识别如何连接佩戴、使用与选择](/meta/brand-vi-research/round14-sensorial-breadth) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [信息路径、商品体验与组织训练：续查三十一份资料](/meta/brand-vi-research/round15-18-investigation) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [从路径到标签：十二份信息与公共识别样本](/meta/brand-vi-research/round15-information-breadth) | A2、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [九份原始演示资料：商品、活动、推介与理论编录](/meta/brand-vi-research/round16-presentations-breadth) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [十二份消费与服务资料：图像如何连接商品、包装与体验](/meta/brand-vi-research/round17-sensorial-breadth) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [七份旧演示资料：模板、商品陈列与组织训练](/meta/brand-vi-research/round18-legacy-presentations) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [文字角色、内容层级与商品情境：续查三十六份资料](/meta/brand-vi-research/round19-21-investigation) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [十二份消费与生活方式资料：图像如何组织商品与场景](/meta/brand-vi-research/round19-sensorial-breadth) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [符号进入工序与使用：NASA Artemis II、Burberry 触点](/meta/brand-vi-research/round2-history-touchpoints) | A3、A4、A5 | [使用入口](/aesthetics/03-applications/art-practice) |
| [商业艺术第二轮：形式进入材料、动作与制作](/meta/brand-vi-research/round2-investigation) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [从运动规则到实际帧序：任务素材与创作过程的分工](/meta/brand-vi-research/round2-motion-evidence) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [三顿半返航小罐与Tagi苹果礼屋：从动作到现场记录的第二轮核验](/meta/brand-vi-research/round2-objects-use) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [两个品牌识别边界的配对校对：Blank ME 大B与每日黑巧三角线](/meta/brand-vi-research/round2-packaging-release) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [方所影片与摩登天空草莓视觉的制作署名补查](/meta/brand-vi-research/round2-production-credits) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [窗、席与移动陈列：闻献囍堂、花西子隐园的空间核查](/meta/brand-vi-research/round2-space-making) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [信息层级如何落到页面与触点：十二份机构识别读本](/meta/brand-vi-research/round20-information-breadth) | A2、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [字体怎样承担任务：十二份识别与传播资料](/meta/brand-vi-research/round21-typography-breadth) | A2、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [从品牌方向到条件选择与完整表达](/meta/brand-vi-research/round22-23-investigation) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [第22轮消费与空间：方向从产品、人群、文化和运营条件展开](/meta/brand-vi-research/round22-sensorial-breadth) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [内容、机构关系与文化主题怎样进入表达](/meta/brand-vi-research/round23-information-breadth) | A2、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [图像怎样与信息共处：NASA 的主体、位置和使用情境](/meta/brand-vi-research/round3-image-context) | A2、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [公共导视如何编排复杂信息：铁路、校园、城市与医院](/meta/brand-vi-research/round3-information) | A2、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [商业艺术第三轮：语言、信息、材料与图像情境](/meta/brand-vi-research/round3-investigation) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [光线如何显出材料：四组商业影像的尺度与分工](/meta/brand-vi-research/round3-sensorial) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [字形怎样接住语言：方正 IT、UCL、巴黎 2024 与 Ringling College](/meta/brand-vi-research/round3-typography) | A2、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [公共信息如何分层：从校园导视到文化机构与城市界面](/meta/brand-vi-research/round4-information-breadth) | A2、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [商业艺术第四轮：内容、场景与作品资源的配套](/meta/brand-vi-research/round4-investigation) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [支付品牌怎样分配识别、动作与状态：五份资料的对照](/meta/brand-vi-research/round4-payments-interface) | A2、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [图像、字句与内容怎样共处：八份观察的恢复与复看](/meta/brand-vi-research/round4-recovered-observations) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [商业图像怎样分配观看距离：八份产品与空间资料抽读](/meta/brand-vi-research/round4-sensorial-breadth) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [商业字体、编辑与图像系统：八份品牌指南的视觉抽读](/meta/brand-vi-research/round4-typography-breadth) | A2、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [文化内容如何进入零售：书店、活动与文物资源](/meta/brand-vi-research/round5-culture-retail) | A3、A4、A5 | [使用入口](/aesthetics/03-applications/art-practice) |
| [信息层级怎样穿过空间与受众：八份公共内容样本](/meta/brand-vi-research/round5-information-breadth) | A2、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [商业艺术第五轮：作品怎样进入组织、内容与持续使用](/meta/brand-vi-research/round5-investigation) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [商品图、表面与陈列：八份品牌资料中的感官编码](/meta/brand-vi-research/round5-sensorial-breadth) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [品牌规则如何走进组织与制作现场：八份识别手册抽读](/meta/brand-vi-research/round5-typography-breadth) | A2、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [商业艺术第六轮：字体、产品与场景的配套](/meta/brand-vi-research/round6-investigation) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [八份原始演示文稿：产品、人物和空间怎样接续](/meta/brand-vi-research/round6-presentations-breadth) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [光、表面与场景尺度：八份品牌资料的感官表达](/meta/brand-vi-research/round6-sensorial-breadth) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [字族、内容与交付流程：八份品牌指南抽读](/meta/brand-vi-research/round6-typography-breadth) | A2、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [产品图像怎样让表面可读：八份消费品牌资料中的光、背景与尺度](/meta/brand-vi-research/round7-sensorial-breadth) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [产品怎样进入日常：十二份消费品牌资料中的包装、影像与陈列](/meta/brand-vi-research/round8-sensorial-breadth) | A2、A3、A5 | [使用入口](/aesthetics/03-applications/digital-surface) |
| [商业艺术续查：信息任务、商品关系与持续使用](/meta/brand-vi-research/round9-14-investigation) | A2、A3、A4、A5 | [使用入口](/aesthetics/commercial-art-development) |
| [从远距导向到行动文本：八份信息系统样本](/meta/brand-vi-research/round9-information-breadth) | A2、A4、A5 | [使用入口](/aesthetics/03-applications/brand-vi) |
| [品牌调性案例记录](/meta/brand-vi-research/tone-review) | A1、A4、A5 | [使用入口](/aesthetics/brand-tone-strategy) |

## 初扫与比较

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [美妆与香氛品牌手册：商业艺术与资产路径初扫](/meta/brand-vi-research/broad-scan-beauty) | A2、A3、A4 | [使用入口](/aesthetics/commercial-art-development) |
| [公共文化机构与城市视觉：五册手册抽读](/meta/brand-vi-research/broad-scan-culture) | A2、A3、A4 | [使用入口](/aesthetics/commercial-art-development) |
| [数字与内容平台品牌系统广撒网初读](/meta/brand-vi-research/broad-scan-digital) | A2、A3、A4 | [使用入口](/aesthetics/commercial-art-development) |
| [场所、节展与创意组织：四册商业文化生态抽读](/meta/brand-vi-research/broad-scan-ecosystems) | A2、A3、A4 | [使用入口](/aesthetics/commercial-art-development) |
| [饮食与咖啡品牌视觉宽扫：五册证据与线索](/meta/brand-vi-research/broad-scan-food) | A2、A3、A4 | [使用入口](/aesthetics/commercial-art-development) |
| [商业艺术广域调查的年代锚点与当代对照](/meta/brand-vi-research/broad-scan-history) | A2、A3、A4 | [使用入口](/aesthetics/commercial-art-development) |
| [五个生活方式、时尚与情绪消费品牌的手册抽读](/meta/brand-vi-research/broad-scan-lifestyle) | A2、A3、A4 | [使用入口](/aesthetics/commercial-art-development) |
| [交通与科技产品品牌识别手册广撒网初读](/meta/brand-vi-research/broad-scan-mobility) | A2、A3、A4 | [使用入口](/aesthetics/commercial-art-development) |
| [零售与大众商品品牌手册：四册证据与线索](/meta/brand-vi-research/broad-scan-retail) | A2、A3、A4 | [使用入口](/aesthetics/commercial-art-development) |
| [Pidan、OPPO与Burberry的同品牌资料版本对照](/meta/brand-vi-research/broad-scan-versions) | A2、A3、A4 | [使用入口](/aesthetics/commercial-art-development) |
| [商业艺术广撒网：品牌、文化与媒介样本总览](/meta/brand-vi-research/broad-scan) | A2、A3、A4 | [使用入口](/aesthetics/commercial-art-development) |

## 来源复核

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [商业艺术文化与历史研究复核：归属、版本与媒介证据](/meta/brand-vi-research/deep-audit-culture-history) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [形式判断与物体空间案例独立复核](/meta/brand-vi-research/deep-audit-form-objects) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [台账体检：最危险的一档被度量缺陷伪装成了中间档](/meta/brand-vi-research/ledger-audit) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |
| [对抗轮案例补缺：本轮推翻了什么，坐实了什么](/meta/brand-vi-research/round-23-adversarial-cases) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |
| [第10轮剩余11份来源的独立目视复核](/meta/brand-vi-research/round10-audit) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [IKEA题材指南的身份复核：圆方构想与正式标志史](/meta/brand-vi-research/round10-root-audit) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [字体组八份来源的单页复核：形状、色值与未完成样张](/meta/brand-vi-research/round11-root-audit) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [第12轮PPTX信息稿复核：页面事实与阶段边界](/meta/brand-vi-research/round12-audit) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [第13轮信息组单页独立抽查](/meta/brand-vi-research/round13-audit) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [第16轮演示资料独立复核：身份与页面边界](/meta/brand-vi-research/round16-audit) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [第17轮消费与服务资料单页复核](/meta/brand-vi-research/round17-root-audit) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [第18轮旧演示独立复核：页面事实与转换边界](/meta/brand-vi-research/round18-audit) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [第19轮单页复核：商品图像与身份细节](/meta/brand-vi-research/round19-root-audit) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [商业艺术第二轮专题原始证据复核](/meta/brand-vi-research/round2-audit) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [第21批十二份字体资料的独立原页复核](/meta/brand-vi-research/round21-audit) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [商业艺术第三轮专题证据复核](/meta/brand-vi-research/round3-audit) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [第四轮材料的交叉复核：规则、样张和项目证据的边界](/meta/brand-vi-research/round4-audit) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [第五轮交叉复核：图像、来源与证据边界](/meta/brand-vi-research/round5-audit) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [第六至八轮独立单页复核：图像与来源边界](/meta/brand-vi-research/round6-8-audit) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |
| [信息系统样本的独立单页复核](/meta/brand-vi-research/round9-audit) | A4、A6 | [使用入口](/aesthetics/02-methods/critique-transfer) |

## 处境与修正

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [13 条处境判据表（VI 品读）](/meta/brand-vi-research/situation-criteria) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |
| [处境条目库：品读沉淀](/meta/brand-vi-research/situation-entries) | A4、A5、A6 | [使用入口](/meta/aesthetics-research/situation-index) |
| [VI处境索引V2研究原稿](/meta/brand-vi-research/situation-index) | A4、A6 | [使用入口](/meta/aesthetics-research/situation-index) |

## 研究维护

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [从灵感地图补入品牌创作能力](/meta/aesthetics-research/mindmap-brand-capabilities) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/brand-capabilities/) |
| [策略到概念与选优的飞书深读](/meta/aesthetics-research/mindmap-concept-selection) | A4、A5、A6 | [使用入口](/aesthetics/brand-capabilities/strategy-to-concept) |
| [灵感地图的体系扩读与骨架审视](/meta/aesthetics-research/mindmap-system-reading) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/00-structures/research-fields) |
| [感知 维护与生命环境 三线深读与架构复检](/meta/aesthetics-research/mindmap-three-lines) | A1、A2、A3、A4、A5、A6 | [使用入口](/aesthetics/00-structures/research-fields) |
| [全库赏析执行计划：七层分级](/meta/brand-vi-research/appreciation-plan) | A4、A6 | [使用入口](/meta/aesthetics-research/open-questions) |
| [品牌案例怎样进入创作与判断](/meta/brand-vi-research/capability-integration) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |
| [VI 阶段性结论的依据与待验证项](/meta/brand-vi-research/conclusion-evidence) | A4、A6 | [使用入口](/meta/aesthetics-research/open-questions) |
| [品牌 VI 研究记录](/meta/brand-vi-research/) | A4、A6 | [使用入口](/meta/aesthetics-research/open-questions) |
| [商业艺术持续研究：全库覆盖与完成标准](/meta/brand-vi-research/library-coverage) | A4、A6 | [使用入口](/meta/aesthetics-research/open-questions) |
| [品牌 VI 研究策略与实践节奏](/meta/brand-vi-research/research-and-practice-plan) | A4、A6 | [使用入口](/meta/aesthetics-research/open-questions) |

## 知识维护

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [美学完整文档目录](/meta/aesthetics-research/content-register) | A4、A6 | [使用入口](/meta/aesthetics-research/) |
| [美学知识维护与研究档案](/meta/aesthetics-research/) | A4、A6 | [使用入口](/meta/aesthetics-research/) |
| [灵感地图的阅读与采纳](/meta/aesthetics-research/mindmap-intake) | A3、A4、A5、A6 | [使用入口](/meta/aesthetics-research/) |
| [美学问题与证据台账](/meta/aesthetics-research/open-questions) | A4、A6 | [使用入口](/meta/aesthetics-research/) |
| [VI处境与修正的完整索引](/meta/aesthetics-research/situation-index) | A4、A6 | [使用入口](/meta/aesthetics-research/) |
| [VI新研究回流与采纳记录](/meta/aesthetics-research/vi-intake) | A3、A4、A6 | [使用入口](/meta/aesthetics-research/) |
| [品牌能力与判据的调用关系](/meta/brand-vi-research/capability-wiring) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |
| [折叠复核登记：哪些折叠在藏知识，哪些折得对](/meta/brand-vi-research/fold-review) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |
| [编号治理全景：五套编号各自跑在哪一层，以及唯一真正在用的那套](/meta/brand-vi-research/numbering-governance) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |
| [骨架接缝登记：六个节点与军火库的连接，以及可重放的变换配方](/meta/brand-vi-research/skeleton-connections) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |
| [判据接线体检：13 条零渗透是缺陷，成因是那次重写](/meta/brand-vi-research/wiring-criteria) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |

## 演进记录

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [品牌 VI 骨架修订记录](/meta/brand-vi-research/evolution) | A4、A6 | [使用入口](/meta/evolution-log/) |
| [index](/meta/evolution-log/) | A4、A6 | [使用入口](/meta/evolution-log/) |

## 历史快照

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [审美经验的占位稿快照](/meta/aesthetics-research/history/aesthetic-experience-stub-2026-10-14) | A4、A6 | [使用入口](/meta/aesthetics-research/) |
| [形式与意味的占位稿快照](/meta/aesthetics-research/history/form-meaning-stub-2026-10-14) | A4、A6 | [使用入口](/meta/aesthetics-research/) |
| [境界与意境的占位稿快照](/meta/aesthetics-research/history/realm-conception-stub-2026-10-14) | A4、A6 | [使用入口](/meta/aesthetics-research/) |
| [品牌 VI 初始骨架快照](/meta/brand-vi-research/baseline-v0.1) | A4、A6 | [使用入口](/meta/aesthetics-research/) |
| [品牌 VI 骨架 v0.2 快照](/meta/brand-vi-research/baseline-v0.2) | A4、A6 | [使用入口](/meta/aesthetics-research/) |
| [品牌 VI 骨架 v0.3 快照](/meta/brand-vi-research/baseline-v0.3) | A4、A6 | [使用入口](/meta/aesthetics-research/) |
| [品牌 VI 骨架 v0.4 快照](/meta/brand-vi-research/baseline-v0.4) | A4、A6 | [使用入口](/meta/aesthetics-research/) |
| [品牌 VI 骨架 v0.5 快照](/meta/brand-vi-research/baseline-v0.5) | A4、A6 | [使用入口](/meta/aesthetics-research/) |
| [品牌 VI 骨架 v0.6 快照](/meta/brand-vi-research/baseline-v0.6) | A4、A6 | [使用入口](/meta/aesthetics-research/) |
| [品牌 VI 骨架 v0.7 快照](/meta/brand-vi-research/baseline-v0.7) | A4、A6 | [使用入口](/meta/brand-vi-research/capability-integration) |
| [商业艺术研究暂停记录](/meta/brand-vi-research/pause-checkpoint) | A4、A6 | [使用入口](/meta/aesthetics-research/) |
| [美学内容归位前的入口快照](/meta/evolution-log/aesthetics-entry-before-growth-2026-10-14) | A4、A6 | [使用入口](/meta/aesthetics-research/) |

## 教学依据

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| [美学教学与源典的阅读依据](/meta/aesthetics-research/teaching-foundations) | A4、A6 | [使用入口](/meta/aesthetics-research/) |

## 本地工作稿

| 文档 | 认知节点 | 调用位置 |
|---|---|---|
| VI 抽读稿：Spotify 与 Dropbox 的可变表达<br>本地：`meta/ai-collaboration/drafts/brand-vi/adaptive.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/case-review) | A2、A4、A5、A6 | VI2 到 VI3 抽读 - 麦当劳与 voco 的资产协调<br>本地：`meta/ai-collaboration/drafts/brand-vi/assets-consumer.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/asset-review) | A2、A4、A5、A6 | 数字品牌四资产的选择与协调：Spotify、Dropbox 与 Means 对照<br>本地：`meta/ai-collaboration/drafts/brand-vi/assets-digital.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/asset-review) | A2、A4、A5、A6 | 标志、字体、色彩与辅助图形的协调：RMIT / MIT Media Lab<br>本地：`meta/ai-collaboration/drafts/brand-vi/assets-institution.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/asset-review) | A2、A4、A5、A6 | VI4 第一轮 - 中文品牌的组合与信息规则<br>本地：`meta/ai-collaboration/drafts/brand-vi/composition-chinese.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/composition-review) | A2、A4、A5、A6 | VI4 数字传播组合规则：Dropbox 主对照与 Spotify 边界<br>本地：`meta/ai-collaboration/drafts/brand-vi/composition-digital.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/composition-review) | A2、A4、A5、A6 | VI4 第一轮：RMIT 如何把资产组成应用<br>本地：`meta/ai-collaboration/drafts/brand-vi/composition-rmit.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/composition-review) | A2、A4、A5、A6 | 消费品牌 VI 抽读 - 可口可乐与麦当劳<br>本地：`meta/ai-collaboration/drafts/brand-vi/consumer.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/case-review) | A2、A4、A5、A6 | 大型企业与专项执行抽读：Microsoft 2013 / FedEx 2009<br>本地：`meta/ai-collaboration/drafts/brand-vi/enterprise.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/case-review) | A2、A4、A5、A6 | VI 生成过程抽读：Spotify 与 Dropbox<br>本地：`meta/ai-collaboration/drafts/brand-vi/process-adaptive.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/process-review) | A2、A4、A5、A6 | 消费品牌 VI 如何长出来 - 原始过程证据<br>本地：`meta/ai-collaboration/drafts/brand-vi/process-consumer.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/process-review) | A2、A4、A5、A6 | 从生成结构切入：MIT Media Lab 两代身份系统<br>本地：`meta/ai-collaboration/drafts/brand-vi/process-enterprise.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/process-review) | A2、A4、A5、A6 | 第二轮资产方案审核：连续响应与样品索引<br>本地：`meta/ai-collaboration/drafts/brand-vi/round2-assets.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/asset-review) | A2、A4、A5、A6 | 材料研究工作室第二轮：假设简报<br>本地：`meta/ai-collaboration/drafts/brand-vi/round2-brief.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/practice-round2) | A2、A3、A5、A6 | 材料工作室第二轮内容角色与失效检查<br>本地：`meta/ai-collaboration/drafts/brand-vi/round2-content.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/practice-round2) | A2、A3、A5、A6 | 第三轮生产适配候选：签名、单色线图与双面样品卡<br>本地：`meta/ai-collaboration/drafts/brand-vi/round3-adaptation.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/practice-round3) | A2、A3、A5、A6 | 双面样品卡的内容分工与取舍<br>本地：`meta/ai-collaboration/drafts/brand-vi/round3-content.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/practice-round3) | A2、A3、A5、A6 | 第三轮：教育与文化活动的设计操作<br>本地：`meta/ai-collaboration/drafts/brand-vi/round3-culture.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/method-review-round3) | A2、A4、A5、A6 | 第三轮 VI 抽读：赛事专项与奥林匹克品牌主干<br>本地：`meta/ai-collaboration/drafts/brand-vi/round3-events.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/method-review-round3) | A2、A4、A5、A6 | 第三轮：证据边界与结束条件<br>本地：`meta/ai-collaboration/drafts/brand-vi/round3-evidence.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/method-review-round3) | A2、A4、A5、A6 | 第三轮 VI 抽读 - 酒店服务与实体体验<br>本地：`meta/ai-collaboration/drafts/brand-vi/round3-hospitality.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/method-review-round3) | A2、A4、A5、A6 | 第三轮根代理抽读 BBC Sounds 与 Pfizer<br>本地：`meta/ai-collaboration/drafts/brand-vi/round3-root.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/method-review-round3) | A2、A4、A5、A6 | 纸材料研究工作室：先拓宽信号，再检验删减<br>本地：`meta/ai-collaboration/drafts/brand-vi/signal-rich-brief.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/signal-rich-study) | A2、A3、A5、A6 | 纸材料研究的信号充分稿与删减检验<br>本地：`meta/ai-collaboration/drafts/brand-vi/signal-rich-content.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/signal-rich-study) | A2、A3、A5、A6 | 纸纤维研究的丰富视觉信号与删减依赖<br>本地：`meta/ai-collaboration/drafts/brand-vi/signal-rich-sensory.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/signal-rich-study) | A2、A3、A5、A6 | 品牌调性的确定与展开：Spotify、Dropbox、Mailchimp<br>本地：`meta/ai-collaboration/drafts/brand-vi/tone-digital.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/tone-review) | A1、A4、A5 | 酒店品牌调性的策略来源与贯彻<br>本地：`meta/ai-collaboration/drafts/brand-vi/tone-hospitality.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/tone-review) | A1、A4、A5 | 调性策略抽读：RMIT 与 IBM<br>本地：`meta/ai-collaboration/drafts/brand-vi/tone-institution.md` | A4、A5、A6 | [使用入口](/meta/brand-vi-research/tone-review) | A1、A4、A5 | 美学认知骨架与知识生长提案<br>本地：`meta/ai-collaboration/drafts/refactor-aesthetics-cognitive-skeleton.md` | A4、A5、A6 | [使用入口](/aesthetics/00-structures/) | A1、A2、A3、A4、A5、A6 | 美学认知骨架与渐进学习的整合方案<br>本地：`meta/ai-collaboration/drafts/refactor-aesthetics-integrated-plan.md` | A4、A5、A6 | [使用入口](/aesthetics/00-structures/) | A1、A2、A3、A4、A5、A6 | 美术教学与当代艺术培养体系对美学骨架的复审<br>本地：`meta/ai-collaboration/drafts/review-aesthetics-art-education.md` | A4、A5、A6 | [使用入口](/meta/aesthetics-research/teaching-foundations) | A4、A6 | 广美央美等院校的渐进式教学与美学学习路径<br>本地：`meta/ai-collaboration/drafts/review-domestic-art-school-progression.md` | A4、A5、A6 | [使用入口](/meta/aesthetics-research/teaching-foundations) |

## 新内容的登记

新增或调整内容时，明确职责、节点、实际产物和相邻入口；新的未知进入问题台账，旧判断保留版本或原记录。工作稿被提炼后链接公开正文，原稿仍按本地工作台规则保存。

## 相关链接

- [知识维护入口](./)
- [内容归位](/aesthetics/00-structures/content-map)
- [方法调用地图](/aesthetics/02-methods/)
- [处境与修正索引](./situation-index)
- [问题与证据台账](./open-questions)

<script setup>
import catalogUrl from './catalog.assets/documents.json?url'
</script>
