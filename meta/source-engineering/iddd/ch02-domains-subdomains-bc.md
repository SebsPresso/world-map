---
title: IDDD Ch 2 - 域、子域、限界上下文
type: concept
layer: meta-source
group: iddd
status: draft
confidence: ★★★★★
source: Implementing Domain-Driven Design Ch 2
last_updated: 2026-06-22
related:
  - /meta/source-engineering/cybernetics/non-interaction
  - /l1-modeling/02-strategic/bounded-context
  - /meta/source-engineering/iddd/ch01-getting-started
---

# IDDD Ch 2 - 域、子域、限界上下文

## 一句话

**业务空间（问题域）= 子域的组合；解决方案空间 = 限界上下文的组合**——前者描述"业务是什么"，后者描述"代码怎么组织"。

## Vernon 原话核心

> Vernon Ch 2 引言：
> "There are **three things you are going to have to understand very clearly**:
> • What your Domain is
> • What your Subdomains are
> • What your Bounded Contexts are"

> Vernon Ch 2：
> "**The whole Domain of the organization is composed of Subdomains**.
> Using DDD, models are developed in Bounded Contexts."

> Vernon Ch 2：
> "Any attempt to define the business of even a moderately complex organization in a single, all-encompassing model will be at best extremely difficult and will usually fail."

## 核心论点

### 1. 问题空间 vs 解决方案空间

```
问题空间（Problem Space）：
  - 业务是什么
  - 子域（Subdomain）的划分
  - 不涉及具体技术
  
解决方案空间（Solution Space）：
  - 代码怎么组织
  - 限界上下文（Bounded Context）的实现
  - 涉及具体技术（微服务/模块/包）
```

**关键洞察**：**一个 Subdomain 可以对应多个 Bounded Context**（复杂子域），但**通常一个 Bounded Context 对应一个 Subdomain**（简单情况）。

### 2. 子域的 3 种类型

Vernon 把 Subdomain 分为 3 类：

| 类型 | 含义 | 投资策略 | 实例 |
|---|---|---|---|
| **Core Domain** | 业务的核心竞争力、独特价值 | 重点投资（最好的团队）| 电商的"个性化推荐" |
| **Supporting Subdomain** | 业务必需但非核心、专门定制 | 中度投资 | 电商的"库存预占" |
| **Generic Subdomain** | 业务必需但无差异、可买现成 | 最小投资/外购 | 邮件发送、支付 |

**关键原则**：
- **Core Domain = 业务存在的理由**。**Supporting = 自己开发但非核心**。**Generic = 外购或最小化**。
- **不要把资源平摊到所有子域**——80% 资源投在 Core。

**控制论对位**：
- Core = 高价值控制律（设计最复杂）
- Supporting = 通用控制律
- Generic = 标准件

### 3. Bounded Context 的本质

```
Bounded Context = 模型的边界
  - 一个 BC = 一个模型
  - 一个 BC = 一个团队（理想情况）
  - 一个 BC = 一个部署单元（微服务）
  - 一个 BC = 一套通用语言
```

**关键原则**：
- **BC 内部高度自治**（Owns its Model）
- **BC 之间通过 Context Map 通信**（显式集成）
- **不要跨 BC 共享代码**（共享内核是例外）

### 4. 真实案例：SaaSOvation 的"aha! 时刻"

Vernon 描述 SaaSOvation 团队如何发现子域划分：

```
初始：
  - 一个大系统，所有业务逻辑
  - 团队协作混乱
  
发现：
  - 业务其实分 3 个子域：
    1. Identity & Access（用户/权限）— Generic（用现成方案）
    2. Collaboration（团队协作）— Supporting
    3. Agile Project Management（敏捷项目管理）— Core
  - 每个子域 = 一个 BC
  - 团队重组：3 个小团队，各负责一个 BC
  
效果：
  - Core Domain 投入 80% 资源
  - Generic 域用现成方案（节省成本）
  - Supporting 域中等投入
```

**控制论对位**：这是钱学森 Ch 21 大系统理论在软件工程的具体应用——**多级分散 + 重点突出**。

### 5. 子域与 BC 的关系

Vernon 强调：

```
1:1（最简单）：
  - 一个 Subdomain = 一个 BC
  - 子域简单、模型清晰
  
1:N（复杂子域拆 BC）：
  - 一个 Subdomain 太大
  - 拆成多个 BC 协作
  
N:1（多个 Subdomain 共享一个 BC）：
  - 多个子域都简单
  - 共享一个 BC 的基础设施
  - 不常见
```

## 业务实践

### 实战 1：识别你的子域类型

```
问题：新项目，如何划分子域？

步骤：
  1. 列出业务的所有活动
  2. 划分成子域
  3. 评估每个子域：
     - 是业务核心竞争力吗？→ Core
     - 业务必需但非独特？→ Supporting
     - 行业通用？→ Generic

检查：
  - Core Domain 不应超过 1-2 个（多了就分不清核心）
  - Generic Subdomain 应优先用现成方案
  - 投入比例：Core 50-80%, Supporting 20-40%, Generic < 10%
```

### 实战 2：识别 BC 边界

```
问题：一个子域应该拆几个 BC？

判断信号：
  - 团队规模（> 9 人 → 拆）
  - 部署频率（不同步 → 拆）
  - 数据一致性要求（独立事务 → 拆）
  - 业务变更速度（不同步 → 拆）

反信号（不要拆）：
  - 频繁跨 BC 调用
  - 强一致事务
  - 业务高度耦合
```

### 实战 3：避免常见错误

```
错误 1：把所有子域都当 Core
  → 资源分散，没有重点
  
错误 2：把 Generic Subdomain 自己也开发
  → 浪费资源
  
错误 3：把 BC 拆得太多
  → 分布式事务、运维复杂
  
错误 4：BC 边界不清晰
  → 一个模型跨越多个 BC，导致耦合
```

## 性能指标

| 指标 | 衡量 |
|---|---|
| **Core Domain 投入比** | 核心域的代码/资源占比 |
| **BC 边界清晰度** | 跨 BC 调用次数 vs BC 内调用 |
| **BC 自治度** | BC 内部修改是否需要其他 BC 配合 |
| **子域复用度** | Generic 域是否复用现成方案 |

## 边界判断

**何时拆 BC**：
- 团队规模 > 9 人
- 业务独立演化
- 部署频率不同
- 数据可最终一致

**何时不拆**：
- 频繁跨域调用
- 强一致事务
- 团队小（< 9 人）
- 业务高度耦合

**何时用现成方案**：
- 行业标准子域（认证、支付、邮件）
- 无差异化需求
- 第三方 SaaS 可用

## 与现有 L 层的关系

| L 层位置 | Ch 2 关系 |
|---|---|
| l1-modeling/02-strategic/bounded-context.md | BC 的基础（互不影响）|
| l1-modeling/02-strategic/ | **新增 subdomain.md**（子域分类）|
| l1-modeling/01-overview/ | **新增 subdomain-vs-bc.md**（区分）|

## 待升格（关键）

**Ch 2 提供的 2 个新方法论值得升格到 L 层**：

### 升格 1：子域分类（Core/Supporting/Generic）
- **位置**：`l1-modeling/02-strategic/subdomain.md`
- **价值**：★★★★★（战略性极高）
- **核心**：80% 资源投在 Core，避免平均用力

### 升格 2：问题空间 vs 解决方案空间
- **位置**：`l1-modeling/01-overview/problem-vs-solution.md`
- **价值**：★★★★（思维框架）
- **核心**：业务划分 ≠ 代码划分

## 状态

**当前状态**：Ch 2 draft 已完成。
**关键发现**：**子域分类**是 IDDD 战略层的核心方法论，**目前 L 层没有专门文档**。
**下一步**：Ch 3（Context Map）+ 评估升格。

**注意**：本稿是 AI 工作台（meta/source-engineering/iddd/），不入 wiki 展示。
