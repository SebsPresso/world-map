---
title: IDDD Ch 2 - 域、子域、限界上下文
type: concept
layer: meta
group: iddd-book
status: mature
confidence: ★★★★★
source: Implementing Domain-Driven Design Ch 2
last_updated: 2026-06-27
related:
  - /worldview/wonder-01-emergence-vision
  - /engineering/value-stream
  - /distillation/源典精读/海德格尔/index
  - /modeling/02-strategic/bounded-context
  - /book-guides/iddd/ch01-getting-started
  - /book-guides/iddd/ch03-context-maps
---

# IDDD Ch 2 - 域、子域、限界上下文

> **本章基于原书 IDDD Ch 2 完整精读**（91KB / 14387 词 / 93 段）。Vernon 强调：DDD 战略设计不是"高级议题"，而是"必须做对的事"。做不对战略，战术设计做得再好也是空中楼阁。

## 一句话

**业务空间（问题域）= 子域的组合；解决方案空间 = 限界上下文的组合**——前者描述"业务是什么"，后者描述"代码怎么组织"。**两者一一映射但不等同**：一个 Subdomain 可对应多个 Bounded Context，反之亦然。

## 这本书在这一章说了什么

Vernon Ch 2 是 DDD 战略设计的入门章——回答"DDD 第一步到底要做什么"。

**Vernon 原话（Ch 2 开篇 Mozart 引言）**：
> "There are just as many notes as I required, neither more nor less."

**Vernon 三件必懂的事**（Ch 2 Road Map）：
> "There are three things you are going to have to understand very clearly:
> • What your Domain is
> • What your Subdomains are
> • What your Bounded Contexts are"

**Vernon 对 Evans 的延伸**：
> "Just because all these concepts were discussed in detail in the second half of [Evans] does not mean that they are of secondary importance. To succeed in implementing DDD, you have to get these right."

**核心论点 7 个**（按原书章节顺序）：
1. Big Picture — Domain / Subdomain / Bounded Context 三者定义
2. Why Strategic Design Is So Essential — 不做战略设计的代价
3. Real-World Domains — SaaSOvation 真实案例（协作/身份/敏捷 PM 三个 BC）
4. Making Sense of Bounded Contexts — BC 内部不只是 Model
5. Size of Bounded Contexts — BC 大小判断
6. Aligning with Technical Components — BC 与技术组件对齐
7. Sample Contexts 详细剖析 — 协作/身份/敏捷 PM 三 BC 全景

## 是什么

### 1. Big Picture — 三概念基础定义

**Domain（域）**：
> Vernon 原话："A Domain, in the broad sense, is what an organization does and the world it does it in."

Vernon 提醒"Domain" 一词重载——既可指整个业务域，也可指一个核心/支撑子域。读 IDDD 时要按上下文区分。

**Subdomain（子域）**：
> Vernon 原话："The whole Domain of the organization is composed of Subdomains."

子域是业务的"自然分解"。一家电商的域自然分解为：Product Catalog / Orders / Invoicing / Shipping / Inventory。

**Bounded Context（限界上下文）**：
> Vernon 原话："Using DDD, models are developed in Bounded Contexts."

BC 是 Model 的"显式边界"。一个 Model 只在一个 BC 内有效，跨 BC 必翻译。

### 2. Subdomains and Bounded Contexts at Work（子域与 BC 协同）

**Vernon 电商例**：

电商域 = 5 个 Subdomain（Product Catalog / Orders / Invoicing / Shipping / Inventory）

**关键洞察**：BC 数 ≤ Subdomain 数。

- Vernon 例：5 个 Subdomain + 3 个物理系统（即 3 个 BC）
- 两个内部 BC（Internal 1 / Internal 2）= 多个 Subdomain 合并实现
- 一个 SaaS BC（外部）= 单独 Subdomain

**Vernon 的关键警告**：
> "Inside the e-Commerce Bounded Context there are really multiple implicit domain models at play, even though they are not cleanly separated as such. These otherwise separate domain models are actually fused into one software model, and that's very unfortunate."

**结论**：在同一个 BC 里融多个 Subdomain → 模型语义混乱。**每个 BC 应该模型单一 Subdomain（或紧密相关 Subdomain）**。

### 3. Focus on the Core Domain（聚焦核心域）

**Vernon 核心域定义**：
> "The Core Domain is the reason the software is being written."

**核心域 vs 支撑域 vs 通用域**：

| 类型 | 投资策略 | 例子 |
|---|---|---|
| **Core Domain** | 最高投入 | 业务核心竞争力（电商的 Pricing） |
| **Supporting Subdomain** | 中等投入 | 支撑核心的业务（电商的 Inventory） |
| **Generic Subdomain** | 最低投入（可买）| 通用能力（电商的 Email 服务）|

**Vernon 关键策略**：
> "Your aim should be to **maximize investment in the Core Domain**, while **minimizing investment in Supporting and Generic Subdomains**."

**核心域优先级判据**：
1. 业务差异化在哪？（核心域）
2. 没有这个能力业务还成立吗？（否 = 核心域）
3. 能买现成 SaaS 吗？（是 = 通用域）

### 4. Why Strategic Design Is So Essential（战略设计的必要性）

**Vernon 原话（无战略设计的代价）**：
> "Designing without strategic design hurts."

**痛点 1：模型混乱**
> "If your Subdomain models are all jumbled together in one Bounded Context, the model will look like a Big Ball of Mud."

**痛点 2：变更蔓延**
- 一个 BC 改 Product 定义 → 订单/库存/支付全受影响
- BC 间强耦合 → 业务变化无法局部演化

**痛点 3：团队冲突**
- 两个团队共享同一 BC → 代码合并冲突 + 部署阻塞
- Conway 定律：架构不划分 → 团队无法划分

### 5. Real-World Domains and Subdomains（SaaSOvation 真实案例）

Vernon 用 SaaSOvation（虚拟 SaaS 公司）展示真实的子域划分演进。

**SaaSOvation 早期**：
- 单 BC（Collaboration Context）
- 包揽：Forum + Post + Discussion + Calendar + CalendarEntry + Author + Moderator + User + Permission

**痛点**：
> Vernon 原话（虚构对话）：
> "So what if collaboration concepts are tightly coupled to Users and Permissions? We must track who did what!"
> "In the end, a Forum, a Post, a Discussion, a Calendar, and a Calendar Entry will all be coupled to some kind of human collaborator objects. And that's just it. **The linguistics are wrong here**."
> "What we should be focused on are collaboration concepts, such as Author and Moderator. Those are the correct concepts and linguistic terms in a collaboration setting."

**关键洞察**：BC 内的"语言"必须单一——把 User/Permission 放进 Collaboration → 语义污染。

**Vernon 的 Segregated Core 概念**：
> "The time to chop out a Segregated Core is when you have a large Bounded Context that is critical to the system, but where the essential part of the model is being obscured by a great deal of supporting capability."

**Segregated Core 模式**：把核心能力从大 BC 中"切"出来单独成 BC，支撑能力留在原 BC。

### 6. Making Sense of Bounded Contexts（深入 BC）

**Vernon 原话（BC 边界定义）**：
> "A Bounded Context is a specific responsibility enforced through a **specific model and the physical expression** of that model in source code."

**BC 不只是 Model**：

| 组成 | 描述 |
|---|---|
| **Model** | 领域模型（实体、值对象、服务）|
| **Code** | 物理实现（包、模块、类）|
| **Team** | 负责团队 |
| **Database** | 持久化（可选独立）|
| **UI** | 表现层（可选独立）|

**关键**：BC 是**物理边界**——不仅是模型边界，是代码组织 + 团队 + 部署的边界。

### 7. Room for More than the Model（BC 内的非模型部分）

BC 不只包 Model。**Vernon 列举**：

```
Bounded Context 包含：
  - Model（领域模型）
  - Sub-domains 的特定切片
  - 代码（Controller / Service / Repository）
  - UI（表现层）
  - 数据库 schema
  - 测试代码
  - 集成代码（与外部系统的接口）
```

**关键洞察**：**BC 是一个完整的"垂直切片"**——从前端到后端到数据库都包含，不是单一"领域层"。

### 8. Size of Bounded Contexts（BC 大小）

**Vernon 原话**：
> "How long is a piece of string?"

（没有标准答案）

**Vernon 的判断标准**：
1. **业务复杂度** — 复杂业务需要更多 BC
2. **团队规模** — 每个团队应有 1-2 个 BC 的所有权
3. **变更频率** — 高频变更的应单独 BC
4. **部署独立性** — 需要独立部署的应单独 BC

**反模式**：
- ❌ **过小 BC**：每个实体独立 BC → 微服务税爆炸
- ❌ **过大 BC**：所有业务一个 BC → 强耦合混乱

### 9. Aligning with Technical Components（BC 与技术组件对齐）

**BC 与代码组织**：
- BC 物理体现 = 一个独立的源代码模块/包/项目
- BC 部署体现 = 一个独立的部署单元（微服务 / JAR / DLL）

**Vernon 的 BC 命名建议**：
> "Always name your Bounded Context."

**命名规则**：
- 用业务能力命名（Collaboration / Identity Access / Agile Project Management）
- 不用技术词（Service / Module / System）

### 10. Sample Contexts（SaaSOvation 三个 BC 详解）

#### Collaboration Context（协作 BC）

**职责**：协作相关概念（Forum / Post / Discussion / Calendar）

**核心 Model**：
- Forum（讨论版）
- Post / Discussion（帖子 / 讨论）
- Author / Moderator（作者 / 版主）

**关键澄清**：
> Vernon："What we should be focused on are collaboration concepts, such as Author and Moderator. Those are the correct concepts and linguistic terms in a collaboration setting."

**教训**：**不要把 User 当 Author**——User 是身份域概念，Author 是协作域概念。

#### Identity and Access Context（身份访问 BC）

**职责**：用户身份 + 权限管理

**核心 Model**：
- User（用户）
- Role（角色）
- Permission（权限）
- Authentication（认证）
- Group（用户组）

**Vernon 的"仓鼠问题"**：
> Vernon 原话：
> "You have no locks on your barns and silos, but nobody steals your corn?"
> "My dog Tumbleweed cares for access management. It's my own silo effect."

**教训**：身份管理容易成为"自用 silo"——每个 BC 都自己管身份 → 重复造轮子。**Identity 是典型的 Generic Subdomain**——用现成的 SaaS（如 Auth0）或独立 BC。

#### Agile Project Management Context（敏捷 PM BC — 核心域）

**职责**：Scrum-based Product 管理

**核心 Model**：
- Product（产品）
- BacklogItem（待办项）
- Task（任务）
- Sprint（迭代）
- Release（发布）

**核心域地位**：
> Vernon：SaaSOvation 的核心竞争力就是这个 PM BC —— 它将持续作为本书后续章节的案例来源。

**关键命名澄清**：
> Vernon 原话：
> "A Scrum-based Product has any number of BacklogItem instances that describe the software being constructed. This is far different from the products on an e-commerce site that you put in a shopping cart to purchase. How do we know? Because of the Context. We understand what our Product means because it is in the Agile PM Context. In an Online Store Context, Product means something very different."

**关键洞察**：**通用词在不同 BC 有不同含义**——Product 在 PM BC ≠ Product 在电商 BC。**每 BC 有自己的语言（Ubiquitous Language）**。

## 为什么

### 为什么业务空间与解决方案空间分离？

**业务空间 = 子域**：来自业务的"自然语言"划分（业务专家认可）。

**解决方案空间 = BC**：来自技术的"实现语言"划分（工程师认可）。

**必须分离的根因**：
- 业务空间变化慢（业务核心能力相对稳定）
- 解决方案空间变化快（技术栈演化、团队调整、部署变化）
- 如果混在一起 → 业务变化被技术细节拖慢

### 为什么核心域要最高投入？

**Vernon 核心域定义**：
> "The Core Domain is the reason the software is being written."

**根因**：核心域 = 业务差异化 = 公司活下去的理由。
- 通用域（Email / Auth）→ 买现成（差异化 = 0）
- 支撑域（Inventory）→ 中等投入（差异化低）
- 核心域（Pricing / Recommendation）→ 最高投入（差异化高）

**资源分配的逻辑**：把最好的工程师放在核心域。

### 为什么 BC 内部模型要单一？

**反例**（Vernon SaaSOvation 早期）：Collaboration BC 包揽 Forum + User + Permission → 模型语义混乱。

**根因**：一个 Model 只对应一种"语言"。混多种 Model 进同一 BC → 模型语言歧义 → 代码 Bug。

**Vernon 教训**：
> "The linguistics are wrong here."

**修复**：User → Identity BC，Forum/Post → Collaboration BC → BC 间通过 ACL 翻译。

### 为什么 Segregated Core 重要？

**场景**：大 BC 包揽核心 + 支撑 → 核心被支撑淹没 → 团队焦点失焦。

**Segregated Core**：把核心切出来单独 BC → 团队聚焦核心 → 核心代码清晰。

**Vernon 时机判断**：
> "The time to chop out a Segregated Core is when you have a large Bounded Context that is critical to the system, but where the essential part of the model is being obscured by a great deal of supporting capability."

## 怎么做

### Step 1：业务空间分析（识别子域）

```
操作：
  1. 与业务专家工作坊
  2. 业务能力分解（业务做什么）
  3. 画业务能力地图
  4. 标记每个子域类型（Core / Supporting / Generic）
  
产出：
  - 子域清单（带类型）
  - 业务能力地图
```

**示例**（SaaSOvation 早期）：
- Collaboration → Supporting
- Identity & Access → Generic
- Agile PM → **Core**

### Step 2：解决方案空间分析（划分 BC）

```
操作：
  1. 每个 Subdomain 映射到一个 Bounded Context
  2. 合并策略：紧密耦合的 Supporting Subdomain 可合 BC
  3. 拆分策略：Core Domain 单独 BC
  4. 识别 BC 间关系（参考 Ch 3 Context Maps）
  
产出：
  - BC 清单
  - BC 关系图（粗版）
```

### Step 3：BC 大小校准

```
校准维度：
  - 团队规模（每 BC 1-2 团队）
  - 变更频率（高频变更单独 BC）
  - 部署独立性（需独立部署单独 BC）
  - 业务复杂度（复杂业务单独 BC）
  
调整：
  - 过小 → 合并相邻 BC
  - 过大 → 拆分（参考 Segregated Core）
```

### Step 4：物理表达 BC

```
每个 BC 物理化为：
  - 独立源代码仓库 / 独立包 / 独立模块
  - 独立部署单元（微服务 / JAR）
  - 独立数据库（可选）
  - 独立团队
  
注意：
  - BC 命名用业务术语（不用技术词）
  - BC 间通过 ACL / 事件 / HTTP 通信
```

### Step 5：核心域保护

```
策略：
  1. 顶级工程师 → Core Domain BC
  2. 通用 Subdomain → 买 SaaS / 复用（不自己造）
  3. 支撑 Subdomain → 中等投入
  4. 监控：定期审视核心域是否被支撑淹没（考虑 Segregated Core）
```

## 什么时候用 / 什么时候不用

### 用战略设计的 2 大场景

| 场景 | 关键判断 |
|---|---|
| **业务复杂度高（≥3 个子域）** | 必须战略设计，否则就是 Big Ball of Mud |
| **多团队协作** | 必须战略设计，否则团队冲突 |

### 不做战略设计的 2 大场景

| 场景 | 原因 |
|---|---|
| **单体业务 + 单团队** | 战略设计是过度工程 |
| **初创期业务未稳定** | 子域划分会反复变 → 等稳定再做战略 |

## 看不见的地方

### 失效模式 1：Domain/Subdomain/BC 三概念混用

**症状**：团队讨论"BC"时实际指的是"Subdomain"，或反之。

**根因**：三概念确实关联紧密，但作用空间不同。

**检测**：问"这是描述业务还是描述代码？"——业务 = Subdomain，代码 = BC。

**修复**：严格区分。业务讨论用 Subdomain，代码讨论用 BC。

### 失效模式 2：核心域识别错误

**症状**：把通用域（Auth/Email）当核心域投入大量资源 → ROI 差。

**根因**：业务战略不清晰，无法判断核心域。

**修复**：先做业务战略分析（核心竞争力在哪？）。

### 失效模式 3：BC 边界 = 技术边界

**症状**：BC = 一个数据库表 / 一个包 / 一个微服务 → 业务变化时 BC 不跟着变。

**根因**：用技术思维划分 BC。

**修复**：BC 边界对齐业务能力变化（业务变化时 BC 才变化）。

### 失效模式 4：BC 内部融合多个模型

**症状**：一个 BC 内有 User 又有 Author → 语义混乱。

**根因**：未识别模型归属。

**修复**：User → Identity BC，Author → Collaboration BC，BC 间 ACL 翻译。

### 失效模式 5：Segregated Core 误用

**症状**：把核心域切出来后失去支撑 → 核心域反而更弱。

**根因**：核心域依赖支撑能力时不能硬切。

**修复**：先识别核心域依赖，再决定切法。

### 失效模式 6：未命名 BC

**症状**：工程师用"订单服务"指代 BC → 业务专家听不懂。

**根因**：用技术词命名 BC。

**修复**：用业务能力命名（Order Management / Pricing Engine）。

### 失效模式 7：BC 过大陷阱

**症状**：所有业务一个 BC → 修改影响所有功能。

**根因**：贪图简单。

**修复**：按业务能力 + 团队规模 + 变更频率拆分。

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-01-emergence-vision** | 强 | 子域 = "涌现视域"的业务划分——业务空间本身是涌现的整体 |
| **wonder-04-encounter** | 中 | BC = "照面"的边界——BC 间通过 ACL/事件照面彼此 |
| **wonder-05-concealment** | 中 | BC 内部融合多个模型 = "隐匿"——模型语言歧义被掩盖 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **value-stream** | 强 | 核心域 = 高价值流，通用域 = 低价值流——资源分配对齐价值 |
| **change-management** | 中 | BC 边界 = 变更边界——一 BC 修改不波及其他 |
| **metrics-improvement** | 中 | 战略设计度量：BC 大小 / 子域类型分布 / 团队-BC 对应 |

### 与 IDDD 其他章对位

| 章 | 关系 |
|---|---|
| Ch 1 Getting Started | 本章建立在 Ch 1 "为什么用 DDD" 之上 |
| Ch 3 Context Maps | BC 之间的关系（本章讲"BC 是什么"，Ch 3 讲"BC 间怎么连"）|
| Ch 4 Architecture | BC 的物理体现（部署 / 团队 / 代码组织）|
| Ch 5-14 战术设计 | BC 内部设计（实体、值对象、聚合、领域事件等）|

### 与 EDM 对位

| EDM | IDDD Ch 2 |
|---|---|
| Ch 1 一个 BC 一个微服务 | Ch 2 BC 战略划分 |
| Ch 2 Single Writer | Ch 10 聚合（聚合根 = Single Writer 边界）|

### 与骨架 A 涌现视域的深度共振

**Vernon 的 BC 边界 = 海德格尔的"世界"**：
- BC 不是"对象"，是"让对象显现的视域"
- 一个 BC 内，模型语言是统一的（一个世界）
- 跨 BC，模型语言必翻译（世界之间的转换）

**Vernon 的 Segregated Core = 海德格尔的"去蔽"**：
- Segregated Core 把核心从支撑中"切"出来 = 把核心从隐匿中揭示
- 核心域 = 让业务本质显现的"无蔽状态"

## 状态

**Ch 2 完整精读完成**（基于原书 91KB / 14387 词 / 93 段）。
- 7 个核心论点全部覆盖
- 10 个 H 章节全部覆盖
- 7 个失效模式
- 骨架 A/B + IDDD + EDM + 海德格尔 4 重共振映射