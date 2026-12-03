---
title: 反向审计报告：`aesthetics/brand-capabilities/agent-execution.md`
description: 第 25 轮自下而上反向审计产物之一，正文为 agent 原稿，父裁定附于文末
status: draft
verification_status: 报动作表与方法记录无映射、return_conditions 无完成判据、A3 一名二义；已落地三个警示块
confidence: ★★★☆☆
created: 2025-11-24
type: overview
layer: meta
group: brand-vi-research
---

> **取证原稿、未经父验裁定 —— 正文为 agent 原稿，父会话只在文末追加裁定，不改写正文。**
>
> ⚠️ **唯一一处对正文的改动**：agent 给自己的发现编了 `A-1`…`A-8`、`C-1`、`C-2` 作严重度编号，
> 与 `situation-criteria.md` 的**判据编号** `A-1`…`A-4`／`C-1`／`C-2` 撞号（13 个标题）。
> 父会话在这些标题前加了「发现 」二字（`### 发现 A-1 …`）以解除撞号，**发现文字一字未改**。
> 不解除的后果是 `check-semantic-drift.mjs` 会把本归档件判成**判据的第二处定义源**（实测报 6 处重复定义）。
> ⇒ 这也印证一条既有观察：**编号在两层之间共用同一套字母数字时，读者与检查器都会认错。**


# 反向审计报告：`aesthetics/brand-capabilities/agent-execution.md`

- 审计对象：`/Users/lisonghao/code/world-map/aesthetics/brand-capabilities/agent-execution.md`（119 行，frontmatter `status: draft`，`confidence: ★★★☆☆`，`last_updated: 2026-10-16`）
- 审计日期：2026-10-16
- 纪律：未修改仓库任何文件；未删除任何共享路径；台账断言一律自行复核；宣布「没有」前均已反向检索。
- 分母纪律：未引用任何页面的「本库统计」措辞作为比率证据；未使用 `page-count-fixed.tsv` 的偏移列作为证据。

---

## 0. 结论摘要

**链条评级：有断链（mid-chain 断，root 未断）**

最末端（PDF）这一环**经独立复核成立**，是全链最硬的一环；断链集中在**中段**——从「动作表」到「方法记录」的可解析性，以及编号／术语在跨页传递中的可控性。

- 锚点：**30/30 全部命中**，未发现锚点断链。
- 坐标：三条 MD5 与页数**独立复算吻合**；但偏移三例皆「未测」。
- 断链：8 条，其中严重 2、中 4、轻/缺 2。
- 一处**自我修正**：初判「换叙事」「卡牌提示」为孤儿词，反向检索后**推翻**（详见 §5.3）。

---

## 1. 末端动作：四段是否可执行

页面对 agent 的四段承诺见 `agent-execution.md:61`：「按触发条件选择……每项包含输入、步骤、输出、回返与已有路由入口」。

对 `aesthetics/brand-capabilities/concept-selection.assets/method-calls.json` 逐字段核对：

| 承诺字段 | JSON 实际字段 | 一致 |
|---|---|---|
| 触发条件 | `trigger` | ✅ |
| 输入 | `inputs` | ✅ |
| 步骤 | `steps` | ✅ |
| 输出 | `output_fields` | ✅ |
| 回返 | `return_conditions` | ✅ |
| 已有路由入口 | `existing_routes`（含 `catalog`+`id`+`document`） | ✅ |

八方法齐备：`concept-claim / concept-tension / concept-mechanisms / concept-probe / compare-frame / compare-discriminator / compare-evidence / compare-decision`，全部标 `status: draft_untested`（诚实）。

### 1.1 有真实判据的动作（可照做）

- `compare-frame` 步骤 1–2：「明确当前需要**合规验收、条件选型、竞争选优还是效果判断**」×「明确比较**概念、实现、贡献或判据**」——两个闭合四分集，agent 可判。
- `concept-mechanisms` 步骤 5：「区分**并行、递进、共同参照和反馈**等关系，检查**图形是否改变了关系类型**」——四个具名关系类型 + 一个可观测量，是全链判据质量最高的一条。
- `concept-probe` 步骤 2：「加入**一项**内容变化或边界场景」——数量有界。
- `compare-evidence` 步骤「历史认可**绑定原稿、原任务与原条件**；目标变化与新实验所得分开」——真规则。
- `compare-decision` 回返「未知不填写为失败」「依据不足允许可逆阶段选择」——真护栏。

### 1.2 无法照做的动作（**断链 A-2**）

| 位置 | 问题 |
|---|---|
| 八方法**全体** | 只有 `return_conditions`（**何时回退**），**没有任何 completion criterion（何时算做完）**。字面照做的 agent 没有停止规则。 |
| `concept-probe` 步骤 4 | 「让候选获得**足够表达**后交比较」——「足够」无阈值（几稿？何种尺寸？何种分辨率？）。 |
| `compare-frame` 回返 2 | 「**表达不足**回 concept-probe」——同一未定义阈值，构成往返回环。 |
| `compare-decision` 步骤 3 | 「选择继续、修订、**并存或分场景**、补证或补稿、淘汰当前路线中的动作」——「并存或分场景」把两项并成一个短语，合法动作集**不可解析**（并列是 5 项还是 6 项？）。 |

### 1.3 步骤越界（**断链 A-5**）

`compare-discriminator` 步骤 5：
> 「适配检查追踪有语义职责的节点、标签和连接，不能仅凭无溢出判断完整」

这是 World Map 那一轮 SVG 图示适配检查的**实现补丁**（对应 `handoff-record.example.json` 的 `artifact: progressive-invitation.svg`），被写进通用方法步骤。在非图示语境下此步骤**不可执行**，且掩盖了它原本的适用范围。

### 1.4 页面自有动作表（**断链 A-1，严重**）

`agent-execution.md:36-41` 四行表，是本页对 agent 的**主分流器**。逐条比对：

- **「当前状态」列 = 方法触发条件的同义改写**（非独立判据）：
  - 行 2「来源有趣但候选雷同」 ≈ `concept-mechanisms.trigger`「多稿仍像同一方案」
  - 行 4「解释自洽但效果不明」 ≈ `compare-discriminator.trigger`「候选差别明确，比较尚不能推进决定」
- **「可调用的动作」列 = 六种工具／八方法的受控压缩，但未给出映射**：
  - 「改属性」← 六工具「变属性」
  - 「迁移关系」← H3「在不同媒介之间迁移关系结构」（全库 17 处命中，唯一真正可溯源的一项）
  - 「换叙事」← 六工具「跨界拼」所列四类之一（外形/动作/组合/叙事）
  - 「定构件、操作、角色与条件」← 不可解析为 1 个还是 4 个动作
- 呈现问题：该表以**独立判据表**的外观出现，读者会误以为这是与八方法并行的另一套已验证分流规则；实为触发条件的改写。

---

## 2. 第一环：上游页面是否真的提供了它依赖的东西

### 2.1 链接完整性 —— 全部通过

`agent-execution.md` 共 8 条正文外链，全部解析到真实文件：

| 行 | 链接 | 结果 |
|---|---|---|
| 26 | `/meta/brand-vi-research/capability-wiring` | ✅ 存在 |
| 43 | `/aesthetics/brand-vi-thinking-routes` | ✅ H1–H8 齐备 |
| 43 | `/aesthetics/brand-vi-operation-library` | ✅ S1–S3 / A1–A6 / E1–E5 齐备（14 张） |
| 47 | `/meta/brand-vi-research/capability-integration#迁移与执行` | ✅ 文件+锚点均命中（`capability-integration.md:65`） |
| 87 | `/meta/brand-vi-research/world-map-brand-round1#八项能力怎样在同一任务接续` | ✅ 文件+锚点均命中（`world-map-brand-round1.md:143`） |
| 106 | `/meta/aesthetics-research/mindmap-brand-capabilities` | ✅ 存在 |
| 111 | `/aesthetics/03-applications/brand-vi` | ✅ |
| 112 | `/aesthetics/brand-vi-exploration-process` | ✅ |

### 2.2 反向锚点 —— 全部通过

- `capability-wiring.md` → `/aesthetics/brand-capabilities/agent-execution#从概念方法接到选择记录` ✅ 命中 `agent-execution.md:59`
- `mindmap-brand-capabilities.md:72` → `.../agent-execution#一份推导怎样交给下一步` ✅ 命中 `agent-execution.md:51`

### 2.3 JSON 内 30 条锚点 —— 全部通过（独立脚本核验）

对 `method-calls.json` 中全部 30 条 `document` 值做 slug 匹配（含 A3／E4 标题中空格→连字符的转换）：**file=OK, anchor=OK, BAD: 0/30**。

### 2.4 内容对得上吗

| 页面的声称 | 上游实际内容 | 判定 |
|---|---|---|
| `:32`「飞书的**六种工具**」 | `mindmap-brand-capabilities.md:26` 逐项列出六种：变属性、跨界拼、破常识、换感官、伴物人、改规则 | ✅ 对得上 |
| `:32`「**卡牌提示**也能帮助卡住的探索换一个角度」 | `mindmap-brand-capabilities.md:55` 一手核查 Eno Oblique Strategies「用简短提示帮助创作者换角度」 | ✅ 对得上 |
| `:47` Starbucks「电子资产、确认与留样」 | 见 §5.2，取值／确认／留样均在页 | ✅ 实质对得上 |
| `:47` 联想「命名页…资产角色、取值和格式」 | 上游 `capability-integration.md:70` 写的是「标签、占位符、合法代码及说明」，**没有「命名页」这个说法** | ⚠️ 见 §4.1 |
| `:24`「**六模块**组织任务范围」 | `brand-vi-framework.md:53 ## 六个工作模块` 存在，**但本页无任何链接指向它** | ❌ 断链 A-3 |

---

## 3. 第二环 / 第三环：理论支撑与实测证据

### 3.1 第二环（方法层）

- `method-calls.json` 自带 `knowledge_source: /meta/aesthetics-research/mindmap-concept-selection` ✅ 存在。
- 其 `purpose` 自陈：「供 agent 按触发条件解释和调用的方法接口；**不是自动评分器或已运行执行器**」——与 `agent-execution.md:65`「尚未成为自动评分器或独立执行结果」一致，**诚实**。
- 理论支撑的性质：八方法 × H 路由 × 操作卡 × M 方法的**可组合性是被断言的，不是被演示的**。仓库内唯一一次实际串联记录是 `world-map-brand-round1`，而该记录自陈范围为「单 agent 实际工作后整理；通用执行器和新 agent 接手未检」。

### 3.2 第三环（meta 研究记录）

`world-map-brand-round1.md:143-155` 的八行表含「当前范围」列，其中 agent 执行行明写：
> 「本轮按八方法形成产物、记录变更与未决 ｜ **单 agent 实际工作后整理；通用执行器和新 agent 接手未检**」

`agent-execution.md:87` 的转述与此完全一致，**未夸大**。同页「它是本轮工作的结构化整理，不冒充逐时自动工具日志」亦与 `:87`「工作后的结构化整理与逐时自动日志分别标明」一致。

### 3.3 守纪律的一处（正面发现）

本项目最严的护栏是 C-2。`situation-criteria.md:765`：
> 「C-2 · 你要给一个末端执行者派活，而你不知道他手边有什么」
> **触发组数 0（0/12 触发）… 有效分母 0，无比率 ⇒ 记 `未经检验`，不得记「工作正常」**

`capability-wiring.md` 更显式**拒收**了「手册条款密集 ⟹ 能力已被证明」这条推理。

`agent-execution.md:47` 的写法与该护栏完全一致：
> 「…**不能据此推出 agent 自主执行已经有效**。」

**这是全链最好的一环。** 它没有把手册条款的存在当成执行有效性的证据。

---

## 4. (A) 断链清单（按严重程度）

### 发现 A-1 【严重】动作表 → 方法记录：无解析路径

- **层**：能力页正文（36-41 行）→ 能力页自带的 `method-calls.json`
- **下游声称**：「当前状态」决定「可调用的动作」，四行四态可分流。
- **上游实际**：该表的动作列是六工具／八方法的同义压缩，**页面未给出任何映射**；`method-calls.json` 的八个 `id` 与表中八个动作短语之间无对应关系可推导。`改属性/迁移关系/换叙事/定构件` 各自指向不同族（六工具／H3／跨界拼／构件），粒度不齐。
- **后果**：agent 无法把「只有感受词」可靠地落到 `concept-claim` 或别的哪个方法；表中「定构件、操作、角色与条件」是 1 个动作还是 4 个不可判。

### 发现 A-2 【严重】方法记录 → 终止条件：四段缺一段半

- **层**：`method-calls.json` 八方法全体
- **下游声称**（`:61`）：每项包含输入、步骤、输出、**回返**。
- **上游实际**：`return_conditions` 只覆盖**回退**，**无完成判据**；`concept-probe` 的「足够表达」与 `compare-frame` 的「表达不足」构成无阈值的往返回环。
- **判据区分**：这是**缺**（无停止规则），不是**错**（无错误值）。

### 发现 A-3 【中】六模块 → 无指针

- **层**：`agent-execution.md:24`「六模块组织任务范围」
- **上游实际**：`brand-vi-framework.md:53 ## 六个工作模块` 存在，但**本页 8 条外链中无一条指向 brand-vi-framework**；`related` frontmatter 也未列。
- **加重项**：库中另有一套「六类工作」= 骨架 A1–A6（`00-structures/content-map.md:24`）。两套都叫「六」，本页两处都没链接，读者无从判别在说哪个。

### 发现 A-4 【中】认知骨架层整体缺席

- 编号治理（`numbering-governance.md`）认定「真正在活层跑的编号是骨架六节点 A1–A6，664+ 处 / 120+ 文件，且从未被判过」。
- `agent-execution.md` **不使用、不链接** `00-structures`。它运作在 H / S / A-E / M / VI 六族编号上，**与治理页认定的活编号无交集**。
- 这不是断链而是**层缺席**：本能力页在编号治理上自成一套闭环。

### 发现 A-5 【中】通用方法里混入单轮实现补丁

见 §1.3。`compare-discriminator` 步骤 5 是 SVG 适配检查的结论，被提升为通用方法步骤。

### 发现 A-6 【轻】compare-decision 步骤 3 选项集不可解析

见 §1.2。并列项「并存或分场景」语义合并，agent 无法确定合法动作集。

### 发现 A-7 【轻】声称六种工具，实际携带 3/6 且未说明

- `agent-execution.md:32`「飞书的六种工具**可以**作为创造候选的动作词典」；`:34` 只展开 **跨界拼 / 变属性 / 改规则**。
- 另三种在源页被**明确路由到别处**：`mindmap-brand-capabilities.md:40` 破常识→策略到概念、`:43` 换感官→生成与迁移、`:39` 伴物人→研究与战略。
- **缺**：本页未说明「另三种不在此页」，读者会以为六种都在。
- 措辞「可以」为许可式，非断言式，故不判为**错**。

### 发现 A-8 【缺，非错】坐标字段不完整 / 能力页自身不带坐标

- 三条坐标的「偏移」三例皆**未测**（我独立复核的是 MD5 与页数，未复核偏移）⇒ 每条坐标**只有 4/5 字段可核**。
- `agent-execution.md:47` 的两个案例是**散文引用**，库内编号／品牌／页码／MD5／偏移五字段**一个都没有**，全部委托给 `capability-integration#迁移与执行`。
- 按「能否独立复核」的标准：**能力页层 = 不可独立复核**；须下钻一层。

---

## 5. (B) 编号 / 锚点 / 术语混淆

### 5.1 锚点 —— 本次审计未发现任何锚点断链

- `agent-execution.md` 自身两条锚点目标：✅✅
- 上游反向指向本页两条：✅✅
- `method-calls.json` 内 30 条：✅ 30/30

### 5.2 编号：本链上并存的编号族（实测）

| 族 | 本链出现处 | 编号治理是否登记 |
|---|---|---|
| 骨架 A1–A6 | `capability-integration.md:66`「字标精修、**A2**关系」、`:68`「生产交付、**A3**生成」 | ✅ 第 1 族 |
| 判据 `A-`/`B-`/`C-`/`D-` | `capability-wiring.md` 表格（B-4/B-1/B-2/A-1/A-2/B-5/D-1/C-1/C-2） | ✅ 第 2 族 |
| 操作库**资产卡** A1–A6 | `method-calls.json` existing_routes（A1,A2,A3,A5,A6） | ✅ 第 5 族 |
| 操作库**系统卡** E1–E5 | `method-calls.json`（E1,E2,E4） | ✅ 第 5 族 |
| 操作库策略卡 S1–S3 | `method-calls.json`（S1,S2） | ✅ 第 5 族 |
| **H1–H8 路由** | `agent-execution.md:43` + `method-calls.json`（H1,H2,H3,H5,H6,H7,H8） | ❌ **不在治理表** |
| **M02/M11–M15** | `method-calls.json`（比较四法） | ❌ **不在治理表** |
| **VI1–VI6 / 六模块** | `agent-execution.md:24`（无链接） | ❌ **不在治理表** |

#### 5.2.1 同一 token `A2` / `A3` 在本链指两个不同的东西 —— **这是最实的编号混淆**

| 出处 | `A2` 指 | `A3` 指 |
|---|---|---|
| `capability-integration.md:66,:68` | **骨架 A2** 形式与关系（`00-structures/form-relations.md:16 # A2 形式与关系`） | **骨架 A3** 媒介与生成（`medium-generation.md:16 # A3 媒介与生成`） |
| `method-calls.json` | **资产卡 A2**「用一个结构母图生成成员或系列」 | **资产卡 A3**「把对象特征转换为线 面 边界与叠合」 |

两者都是字面「A2」「A3」，**都在 agent-execution 的引用链上**。

- `method-calls.json` 靠 `existing_routes[].catalog` 字段区分——**但该字段仅存在于 JSON，正文不显示**。
- `agent-execution.md:43` 正文只写「**操作卡**」三字，**不写编号**。
- ⇒ **只读正文、不下载 JSON 的 agent 会把骨架 A2/A3 与资产卡 A2/A3 当成同一个东西。**

编号治理页本身也承认该族风险：「两套编号共用 `A` 前缀…只匹配 `A1` 会把两者混为一谈」（`numbering-governance.md` §三、§四）。

#### 5.2.2 编号治理页自身的三处失准（与本链相关）

1. 它宣称「五套编号」，但本链实际在用的 **H1–H8、M02/M11–M15、VI1–VI6/六模块 三族未被列入**。
2. 它称判据族「活层渗透 **0** 处 / 14 文件」。**我实测** `aesthetics/` 下判据码命中 **2 处**（`logo-wordmark-craft.md:84`、`brand-vi-typography-system.md:158`，均为 B-6）。0 → 2 已轻微漂移。
3. 它称操作库族「8 处 / 1 文件（即定义文件自己）」。但 `method-calls.json`（**JSON 非 .md，不在其 166 份 .md 分母内**）已引用 **10 张**操作卡。⇒ **该页的渗透率分母排除了 assets，对本次审计对象不可直接采信。**

> 这是本报告对「不要相信本库统计」纪律的一次正面执行：治理页的分母（166 份 .md）不覆盖 assets，因而对本链失真。

### 5.3 术语漂移

#### 5.3.1 「命名页」—— 自造简写，中文两解，且全库仅 1 处

- **全库命中 1 次**：`agent-execution.md:47`。上游 `capability-integration.md:70` **不使用**该词。
- **实测原文**：
  - `【手册VI 393】lenovo-联想vis识别系统.pdf` **物理 p52**：`APPENDIX / File Naming & Formats / Use this naming convention guide to select the appropriate files for reproduction.`（含 `name-POS-color.eps`、资产枚举 LenovoLogo/LenovoWordmark/LenovoBP/LenovoPBP/LenovoPGoldBP、色值枚举 10 项、POS/REV、格式说明）
  - `【手册VI 699】联想中国区品牌视觉识别规范.pdf` **物理 p37**：`附录 / 文件命名及格式` —— **同一页的中文版**
- ⇒ 「命名页」作为 *File Naming* 页**属实**；但中文「命名页」同时可读作**品牌命名**页，而语料中确实另有一页语义完全不同的 `Company and Product **Name** Guidelines`（Starbucks **物理 p12**）。**两解并存，无消歧。**
- 附带：「**资产角色**」不是该页框架——该页讲的是「如何按命名规则挑选可复制的正确文件」。「**取值**」「**格式**」在页上，「资产角色」是推断。

#### 5.3.2 一处自我修正（推翻初判）

初判「换叙事」「卡牌提示」为**孤儿词（全库仅本页）**。**反向检索后推翻**：

| 词 | 初判 | 复检结果 | 修正后判定 |
|---|---|---|---|
| 卡牌提示 | 孤儿 | `mindmap-brand-capabilities.md:45`「改规则与**创意提示**」→ 接入 agent执行；`:55` 一手核查 Eno **Oblique Strategies**「用简短提示帮助创作者换角度」 | ❌ **初判错**。有充分上游依据 |
| 换叙事 | 孤儿 | 同义检索「叙事/故事化/叙述」命中 8 处；`agent-execution.md:34` 已列跨界拼四类含「叙事」，源自六工具「跨界拼」 | ❌ **初判错**。可溯源至跨界拼 |
| 展开角色 | 孤儿 | 同义检索命中 `mindmap-brand-capabilities.md:39`，但该处「不同角色」明确**接入研究与战略**，非 agent执行 | ⚠️ **跨页漂移**：角色类线索被源页路由给另一能力页，本页未注明即取用 |
| 改属性 | 孤儿 | 仅 3 命中，另 2 为无关（`modeling/03-tactical/entity-vo.md:113` 讲 setter；`round6-presentations-breadth.md:71` 讲文档元数据） | ⚠️ 与六工具「变属性」形近而未建立引用关系 |
| 定构件 | 孤儿 | 2 命中；`system-transfer.md:29`「先重定构件承担的意义」为**另一能力页、另一语义**（跨品牌迁移时重定构件意义） | ⚠️ 语义漂移风险 |

⇒ **修正后结论**：这些词**不是编造**，而是**未受控的同义压缩**。缺陷在于**缺少到六工具／八方法的显式映射**（即 A-1），而非「凭空发明」。按「区分错与缺」的纪律：此处为**缺（映射）**，非**错（内容）**。

#### 5.3.3 「退回」—— 上游转述比原文宽

`capability-integration.md:69` 将 Starbucks 条款概括为「官方电子资产的取得、确认、**退回**与留样安排」。
实测 p11 原文为使用方义务：
> 「If final designs are not submitted for review or are used without our approval, you **will be responsible for removing unauthorized materials or correcting any mistakes at your own cost**.」

这是「**移除/纠正义务，费用自担**」，**不是退回流程**。「退回」属**过宽概括**（轻度**错**）。`agent-execution.md:47` 转述为「电子资产、确认与留样相接」，**已避开「退回」**，故错误未传导到能力页。

---

## 6. 末端 PDF 坐标 —— 独立复核结果

**未依赖 `page-count-fixed.tsv` 的任何断言，全部自行重算。**

### 6.1 同名多件陷阱：真实存在，而本库处理正确

`1.【总包】1000+品牌手册合集/` 下星巴克相关文件共 **5 个编号 / 3 个不同文件**：

| 文件名 | MD5 | 字节 |
|---|---|---|
| 【必看074】星巴克 Starbucks.pdf | `5532ba35cbc7dc76c9050d6791d45a9c` | 6,908,328 |
| 【手册VI 946】星巴克 Starbucks.pdf | `5532ba35cbc7dc76c9050d6791d45a9c` | 6,908,328 |
| 【手册VI 520】Starbucks-星巴克-Logo-指南.pdf | `de60f3806784acb02991b67ff04bae83` | 2,240,748 |
| 【必看152】星巴克 Starbucks识别VI手册1.0版.pdf | `edd618d549e2df868db76c2f8fd1b342` | 1,791,671 |
| 【手册VI 947】星巴克 Starbucks识别VI手册.pdf | `edd618d549e2df868db76c2f8fd1b342` | 1,791,671 |

⚠️ **946 与 947 编号相邻、基名几乎相同，却是两个不同文件**（MD5 与体积均不同）。若按文件名检索，命中 946 的概率很高。

**`capability-integration.md:69` 写「【必看152／手册VI947】…`edd618d549e2`」——双编号 + MD5 锁定，正确。** 这是正面发现。

### 6.2 三条坐标逐字段复核

| 坐标 | 编号 | 品牌/件 | 页数（声称→实测） | MD5（前12→实测全值） | 页码 | 偏移 |
|---|---|---|---|---|---|---|
| 1 | 【必看152／手册VI947】 | Starbucks WPS | 12 → **12** ✅ | `edd618d549e2` → `edd618d549e2df868db76c2f8fd1b342` ✅ | 物理 p10—11 ✅ | **未测** ❌ |
| 2 | 【手册VI393】 | 联想VIS | 54 → **54** ✅ | `0ff74360bff9` → `0ff74360bff947734749c2ef16f9a850` ✅ | 物理 p52 ✅ | **未测** ❌ |
| 3 | 【手册VI699】 | 联想中国区 | 38 → **38** ✅ | `08146fc8db60` → `08146fc8db60c1ecae0f4fab2bdd8e28` ✅ | 物理 p37 ✅ | **未测** ❌ |

- MD5：**3/3 吻合**（`md5 -q` 自行重算）
- 页数：**3/3 吻合**（`mdls kMDItemNumberOfPages`）
- 页码：**3/3 实测命中**
- 偏移：**0/3 可核**（三例皆「未测」）
- 「必看152 ≡ 手册VI947 为同一字节」——**实测确认**（MD5 与体积均相同）

### 6.3 页内容逐条复核

**Starbucks p10**（`Applying the Guidelines / Appropriate Logo Use`）：主标志、WPS 字标用法、「should never function as your operation's identity」——在声称的 p10—11 区间内 ✅

**Starbucks p11**（`Placement Guidelines` + `Approval Process`）——**「取得／确认／留样」三项全部实测命中**：

| capability-integration 的措辞 | 原文 | 判定 |
|---|---|---|
| 取得 | 「Starbucks can provide you with **electronic files** of the primary WPS logo and WPS wordmark in several styles and graphic formats.」 | ✅ |
| 确认 | 「submit the piece to Starbucks Foodservice Marketing Services **for approval**」；「If you do not hear from us within **30 days**, assume your artwork has NOT been approved」 | ✅ |
| 退回 | 「you will be responsible for **removing unauthorized materials** or correcting any mistakes at your own cost」 | ⚠️ 过宽概括（见 §5.3.3） |
| **留样** | 「When the piece is finalized, we ask that you provide Starbucks with **three samples** of the finished version for us to **keep in our archives**.」 | ✅ **实测命中，位于 p11，在 p10—11 区间内** |

**「留样」曾是我最怀疑的过度解读——实测证明它是手册明文，且页码正确。**

**联想 VI393 p52**：实测为 `APPENDIX / File Naming & Formats`，含 `name-POS-color.eps` 三段闭合枚举 —— 与 `round-24-evidence/routes-H1-H8.md:99` 的 600dpi 记载（名称白名单 5 项、色值 10 项、扩展名 4 项）一致 ✅
**联想 VI699 p37**：中文同一页 `附录 / 文件命名及格式` ✅

### 6.4 坐标层小结

**末端这一环经独立复核成立**，是全链最硬的部分：编号双写正确、MD5 锁定正确（躲过了 946/947 同名陷阱）、页数正确、页码正确、「留样」明文可查。**唯一缺口是偏移三例皆未测**（缺，非错）。

---

## 7. (C) 推论当实证

### 发现 C-1 【正面】守住了本项目最严的护栏

见 §3.3。`agent-execution.md:47` 明确拒绝由手册条款推断执行有效性，与 C-2「触发 0 次 / 有效分母 0 / 记未经检验」及 `capability-wiring.md` 对「条款密集⟹已证明」的显式拒收完全一致。

### 发现 C-2 【中】单轮实现补丁被写成通用方法步骤

见 §1.3 / A-5。`compare-discriminator` 步骤 5 把本轮 SVG 适配检查的结论提升为通用规则——从「本轮图示检查」推到「方法步骤」。

### 发现 C-3 【轻】触发条件的改写被呈现为独立判据

见 §1.4。四行表的「当前状态」列是 `trigger` 的同义改写，却以外观独立的分流表呈现。读者会误认其为另一套已验证规则。

### 发现 C-4 【记录：无越界】关于「本库未见 → 不存在」

本报告**未发现**任何页面把「本库未见」写成「不存在」。
反之，本报告自己在 §5.3.2 的初判（孤儿词）**被反向检索推翻并已更正**——这是纪律被实际执行、而非被声明的例证。

### 发现 C-5 【无】n=1 当普遍规律

`world-map-brand-round1` 的 8 行表每行均带「当前范围」列，且 agent 执行行明写「通用执行器和新 agent 接手未检」。**未发现把单轮结果推成普遍结论。**

---

## 8. 建议下一步（只读，不含改动）

1. **最高优先**：为四行动作表补一张到 `method-calls.json` 八 `id` 的显式映射；或直接删去该表，改用 `trigger` 字段。
2. 为八方法各补一条 **completion criterion**（何时算做完），并把 `concept-probe` 的「足够表达」量化为可观测阈值。
3. 将 `compare-discriminator` 步骤 5 移回 World Map 轮次记录，不留在通用方法里。
4. `:24` 的「六模块」加链接到 `brand-vi-framework#六个工作模块`；若指骨架六类工作，改链 `00-structures/content-map.md`。
5. 「命名页」改为引用 `capability-integration.md:70` 的原措辞（「标签、占位符、合法代码及说明」），或补编号＋页码消除「文件命名／品牌命名」两解。
6. `capability-integration.md:69` 的「退回」改为「移除未授权物料的义务」。
7. 若要重测编号渗透率，分母需**纳入 assets 目录**（`method-calls.json` 已引 10 张操作卡），否则治理页对该链失真。
8. 三条坐标的偏移若能实测，五字段才算完整。

---

## 附：本次实际执行的核验清单

| 核验项 | 方法 | 结果 |
|---|---|---|
| 8 条正文外链 | 文件存在性 | 8/8 ✅ |
| 2 个正文锚点 | slug 匹配 | 2/2 ✅ |
| 2 个反向锚点 | slug 匹配 | 2/2 ✅ |
| JSON 内 30 条锚点 | 脚本 slug 匹配 | 30/30 ✅ |
| method-calls.json 字段结构 | json 解析 + 逐字段比对 | 与四段承诺一致 ✅ |
| 两个 example.json 内容 | json 解析 + 逐字段比对 | 与 `:53`/`:79` 描述一致 ✅ |
| 6 种工具清单 | 源页 `:26` 比对 | 一致 ✅ |
| 三条 PDF 的 MD5 | `md5 -q` 重算 | 3/3 ✅ |
| 三条 PDF 的页数 | `mdls kMDItemNumberOfPages` | 3/3 ✅ |
| 星巴克同名件鉴别 | 5 件逐一 MD5 + 体积 | 3 个不同文件，946≠947 ✅ |
| 联想 p52 / p37 | `pdftotext -layout` | 「文件命名及格式」页，中英同页 ✅ |
| 星巴克 p10/11/12 | `pdftotext -layout` | 「留样」明文在 p11 ✅ |
| 「留样」是否存在于全件 | 全件文本 `grep` | 存在（p11，three samples / archives）✅ |
| 「退回」是否准确 | p11 原文比对 | 过宽概括 ⚠️ |
| 判据码活层渗透 | `grep` 正则扫 `aesthetics/` | 实测 2 处（治理页称 0）⚠️ |
| 动作列词汇溯源 | 全库 `grep` + 同义词反检 | 2 项初判被推翻，已更正 ⚠️ |
| 孤儿词复查 | 换叙事/卡牌/角色/构件 同义反检 | 见 §5.3.2 |

**未执行**：三条坐标的「偏移」实测（台账标未测，本次未重测）；`page-count-fixed.tsv` 的 1,543 行未测偏移**未逐行核对**（本次只对三条被引用坐标相关字段做了独立验证）。
