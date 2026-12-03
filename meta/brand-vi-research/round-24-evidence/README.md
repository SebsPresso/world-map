---
title: 第24轮取证原稿归档 · 阅读说明与已知订正
type: overview
layer: meta
group: brand-vi-research
status: draft
confidence: ★★☆☆☆
verification_status: "22 份原稿、9,433 行，全部为 worker sub agent 原始产出。父会话抽样复核 6 份 18 条主张：确认 14、推翻 3、未能确认 1。本页集中登记已被父验推翻或订正的条目，供引用前避坑"
source: 第 24 轮 20 路并发取证 + 父会话抽样复核（/tmp/vi-agents/ARSENAL-SPOTCHECK.md、FIVE-FIELD-AUDIT.md、DENOM-AUDIT.md）
last_updated: 2026-10-16
related:
  - /meta/brand-vi-research/round-24-arsenal-index
  - /meta/brand-vi-research/denominator-governance
---

# 第24轮取证原稿归档

## 这个目录是什么

第 24 轮 20 路并发取证产出的 **22 份原始报告**，为保证可追溯而原样归档。

**它们不是已裁定的知识。** 每一份顶部都挂了状态横幅，写明它未经父会话逐条回像素复核。归档时只补了 frontmatter、状态横幅，并把断掉的站内链接改写为仓库路由式（`./x` → `/aesthetics/x`）——**论断正文一字未改**，包括下面这些被推翻的说法。

裁决与改写清单见[第24轮索引页](/meta/brand-vi-research/round-24-arsenal-index)，两者冲突时以索引页为准。

## 父验抽样复核的结果

抽 **6 / 22 份**（27.3%），核 **18 条**主张：**确认 14 · 推翻 3 · 未能确认 1**。

### 已推翻的三条（引用前必看）

| 位置 | 原稿写法 | 实测 | 出处 |
|---|---|---|---|
| `commercial-art-development` | 标「Ferrari p20 区」；`heights greater than or equal to 10 mm` | 引文实为**物理 p5**；p20 讲盾形商标、门槛是 **100 mm**；原文是 `heights **exceeding** 10 mm`——**> 被抄成 ≥** | 600dpi 目视 |
| `gap5-meaning-metaphor` | 「小鹏前 4 份**逐字节同构**，都是 186 次释义」；「820 次全来自小鹏」 | 4 份分属**两个不同文本层版本**，词次为 186/186/**185/185**；**820 应为 789**（其去重结论「计 1 份」仍存活） | 文本层计数 |
| `topic-color-relation` | gamescom 印面 p26 | 页脚实印 **`Page 27`**，偏移是 **0 不是 1**（内容逐字全对，仅页码错） | 600dpi 目视 |

### 已订正的两处数值（口径漂移）

- **`gap5` 的「1,045 份可检索件」** —— 那是旧快照 1,271 时的结果，当前规范值是 **1,043**。这一条曾被写进[操作库](/aesthetics/brand-vi-operation-library)，**已改正**。
- **`topic-color-relation` 的「226 份零字节」** —— 实测磁盘上真正的零字节文件只有 **1 份**；226 是**剥空白后零字符**，两者差 226 倍。口径见[有效分母口径](/meta/brand-vi-research/denominator-governance)。

### 横幅本身的订正（2026-10-16 台账全量复核后）

本目录 22 份文件的横幅原本都写着「台账第 7 列『偏移』**已证实错 5 处**」。台账做完全量重算与逐份 600dpi 实测后，**这句话本身被推翻**：

- 第 7 列非「未测」**只有 18 行**，其余 **1,543 行是「从未测量」，不等于偏移为 0**；
- 实测结果：**6 行正确、1 行确凿错误**（广汽丰田，实为非跨页且无印刷页码）、**1 行前提被推翻**（优酷，2:1 比例但全页无页码）；
- **「错 5 处」未能复现。**

⇒ 22 份横幅已统一改为实测结论。**横幅改的是警告本身，不改原稿正文。**

⚠️ 顺带纠正一个容易混的概念：对抗轮那五份（联想VI700／上汽／三只松鼠／中信／广发）在台账第 7 列的取值是**「未测」**——
**台账根本不存在「常规」这个取值**。所以那五份属**空值而非错值**：**错值会主动误导，空值只是缺口**，混为一谈会把「台账没测」升级成「台账测错了」。
那五份的实测数值本身有效，但读数 dpi 未登记，按纪律暂不写入台账，标「待 600dpi 复核」。

### 🔴 这批原稿最一致的失败模式：元数据，不是内容

六处逐字引文**全部正确**，三条推翻里有两条错在页码与不等号。而且**同一份稿件内部偏移会时对时错**（中信 A18 的偏移正确、gamescom 的错误）——说明偏移是逐条临时估的、没有统一实测。**横幅原本警告的「台账偏移已错 5 处」正在新产出中复发**——该警告的措辞本身也已被全量复核订正，见下方「横幅的订正」。

⇒ **复核必须分两遍：先验逐字内容，再把页码／偏移／比较符号独立验一遍。** 只看内容通过就放行，是这三条漏网的直接原因。

⇒ 还有一类**逐字核对发现不了**的缺陷：宝马 p84 的引文为真，但同页另有一句「需要时尚的都市作为背景」，削弱了「1 系只写形容词、不可执行」这个定性——**内容真 ≠ 定性对**。

## 引用这批文件前必须知道的三件事

1. **语料分母三分裂**：`GE-corpus` 1,269 份 · `TA-corpus`／`GAP-corpus` 1,271 份 · 全库实测唯一 MD5 1,270 个。**各稿的件级比率不可互比**，必须写清用的是哪一份语料。
2. **按 MD5 锁件，不要按文件名。** 库中「理想」有一份 31 页同名件是**纯图件、文本层零字符**（MD5 `7f902c7e9b81`），按文件名定位必然落到它。蔚来也有三份同名件，只有 398 页那份含子品牌章节。
3. **案例计数对大小写敏感。** `revision` 大小写不敏感下命中 21 件、敏感下 19 件；`change log` 为 4 与 2。凡检索词含拉丁字母，引用时须注明。

## 文件清单

| 归档文件 | 对象 |
|---|---|
| [gap1-whole-system](/meta/brand-vi-research/round-24-evidence/gap1-whole-system) | 职责配套 → 审美整体 |
| [gap2-attention-reading-order](/meta/brand-vi-research/round-24-evidence/gap2-attention-reading-order) | 强调 → 注意与阅读顺序 |
| [gap3-tension-breath](/meta/brand-vi-research/round-24-evidence/gap3-tension-breath) | 重量／张力／呼吸 |
| [gap4-sensory-feasibility](/meta/brand-vi-research/round-24-evidence/gap4-sensory-feasibility) | 物理特征 → 关照／精密／信任 |
| [gap5-meaning-metaphor](/meta/brand-vi-research/round-24-evidence/gap5-meaning-metaphor) | 动词类比 → 可感意味 |
| [gap6-typeface-intermediary](/meta/brand-vi-research/round-24-evidence/gap6-typeface-intermediary) | 字体结构 → 性格 |
| [gap7-identity-distinctiveness](/meta/brand-vi-research/round-24-evidence/gap7-identity-distinctiveness) | 一致变化 → 识别专属性 |
| [gap8-experience-completeness](/meta/brand-vi-research/round-24-evidence/gap8-experience-completeness) | 行动顺序 → 完整经验 |
| [gap9-judgment-reasoned](/meta/brand-vi-research/round-24-evidence/gap9-judgment-reasoned) | 可比较 → 有理由的判断 |
| [topic-tone-value-structure](/meta/brand-vi-research/round-24-evidence/topic-tone-value-structure) | 价值基调结构 |
| [topic-color-relation](/meta/brand-vi-research/round-24-evidence/topic-color-relation) | 色彩关系 |
| [topic-texture-material](/meta/brand-vi-research/round-24-evidence/topic-texture-material) | 材料与肌理 |
| [topic-form-organization](/meta/brand-vi-research/round-24-evidence/topic-form-organization) | 形式组织与表现性 |
| [topic-form-meaning](/meta/brand-vi-research/round-24-evidence/topic-form-meaning) | 形式意味 |
| [topic-cognitive-skeleton](/meta/brand-vi-research/round-24-evidence/topic-cognitive-skeleton) | 认知骨架六节点 |
| [cards-S1-S3-research-direction](/meta/brand-vi-research/round-24-evidence/cards-S1-S3-research-direction) | 操作库 S1–S3 三卡的取证弹药 |
| [routes-H1-H8](/meta/brand-vi-research/round-24-evidence/routes-H1-H8) | H 路由 H1–H8 |
| [methods-M-family](/meta/brand-vi-research/round-24-evidence/methods-M-family) | M 方法族 M01–M15 |
| [judgments-seven](/meta/brand-vi-research/round-24-evidence/judgments-seven) | 七条工作判断 |
| [handoff-transfer](/meta/brand-vi-research/round-24-evidence/handoff-transfer) | 规则交接 |
| [maintenance-labor](/meta/brand-vi-research/round-24-evidence/maintenance-labor) | 维护劳动／生活环境 |
| [commercial-art-development](/meta/brand-vi-research/round-24-evidence/commercial-art-development) | 商业美术发展 |

## 派单数、回收数、成文数三者不等

派单 20 路，其中缺口六一路因网络中断失败并重派接手，回收后**落盘 21 份**（接手方直接复用了盘上已渲的证据图，没有第二份需要合并），
末尾补上晚收工的 S 卡一路，**共 22 份**。⚠️ 初稿曾据「失败＋重派＝两份产物」写成两份，经 `/tmp/vi-agents/` 全目录检索**证伪**——`grep -l '缺口六\|gap6'` 仅命中一份。

**派单数、失败数、回收数三者不可互相推算。** 这条在本轮已经栽过一次。
