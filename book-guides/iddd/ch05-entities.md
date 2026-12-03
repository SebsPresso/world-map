---
title: IDDD Ch 5 - 实体
type: concept
layer: meta
group: iddd-book
status: draft
confidence: ★★★★★
source: Implementing Domain-Driven Design Ch 5
last_updated: 2026-06-22
related:
  - /modeling/03-tactical/entity-vo
  - /design/03-boundaries/api-design
---

# IDDD Ch 5 - 实体

## 一句话

**实体 = 需要唯一身份 + 生命周期的领域对象**——选择"实体"还是"值对象"，取决于业务是否需要"区分不同的实例"。

## Vernon 原话核心

> Vernon Ch 5 引言：
> "I’m Chevy Chase . . . and you’re not. —Chevy Chase"

> Vernon Ch 5（Why We Use Entities）：
> "We design a domain concept as an Entity **when we care about its individuality**, when distinguishing it from all other objects in a system is a mandatory constraint."

> Vernon Ch 5：
> "An Entity is a unique thing and is capable of being **changed continuously** over a long period of time. Changes may be so extensive that the object might seem much different from what it once was. Yet, it is the same object by identity."

> Vernon Ch 5：
> "There are times when an Entity is **not the appropriate modeling tool** to reach for. Misappropriated use happens far more often than many are aware. Often a concept should be modeled as a Value."

## 核心论点

### 1. 实体的本质

```
实体的两个核心特征：
  1. 唯一身份（Identity）
     - 整个生命周期中保持不变
     - 即使其他属性都变了，身份不变 = 还是同一个对象
  2. 连续性（Continuity）
     - 可以被修改
     - 可能被创建、修改、删除
     - 跨越时间
```

### 2. 唯一身份的生成策略

Vernon 列出多种身份生成方式：

| 策略 | 适用 | 优缺点 |
|---|---|---|
| **用户/算法分配** | 用户名、订单号 | 简单，但有冲突风险 |
| **应用程序分配** | UUID、雪花 ID | 唯一性好，但无业务含义 |
| **数据库分配** | 自增 ID | 简单，但需先持久化 |
| **持久化机制分配** | ORM 主键 | 简单但绑定持久化 |
| **外部系统分配** | 第三方 ID | 跨系统稳定 |

**关键原则**：
- 身份在 BC 内唯一
- 跨 BC 用 ID 引用（不解引用）
- 身份生成应早于业务规则

### 3. 实体的设计原则

```
原则 1：Tell-Don't-Ask
  - 对象暴露行为，不暴露数据
  - 不问对象"你有什么"，告诉对象"做什么"
  
原则 2：行为丰富
  - 实体 = 数据 + 行为
  - 行为应该反映业务规则
  - 不是 getter/setter 容器
  
原则 3：校验在实体内部
  - 状态变化前校验
  - 不在外部 Service 校验
  
原则 4：变化跟踪（可选）
  - 跟踪何时、由谁、怎么变化
  - 审计、合规需要
```

### 4. 何时用 Entity vs Value Object

| 信号 | 用 Entity |
|---|---|
| 需要区分不同的实例 | ✓ |
| 跨时间持续存在 | ✓ |
| 状态可变 | ✓ |
| 业务有"生命周期" | ✓ |
| 业务说"这个用户" | ✓ |

| 信号 | 用 Value Object |
|---|---|
| 仅描述、量化、衡量 | ✗ |
| 无需区分实例 | ✗ |
| 不可变 | ✗ |
| 可以互相替换 | ✗ |
| 业务说"金额是 100" | ✗ |

### 5. 角色的设计

Vernon 强调：实体可能扮演多个角色。

```
实体的不同角色：
  - 身份：唯一标识
  - 行为：业务操作
  - 关系：与其他实体的关联
  
  例：User 实体
    身份：userId
    行为：register, login, changePassword
    关系：Profile, Orders
    
  注意：避免一个实体承担过多角色
  → 拆成多个实体
```

## 业务实践

### 实战 1：识别实体的"身份需求"

```
问题：业务对象 X 应该是实体还是值对象？

问 3 个问题：
  1. "X1 和 X2 是同一个吗？"
     业务关心 → 实体
     业务不关心 → 值对象
     
  2. "X 会随时间变化吗？"
     会 → 实体
     不会 → 值对象
     
  3. "X 有生命周期吗？"
     有（创建/修改/删除）→ 实体
     没有 → 值对象
```

### 实战 2：避免贫血实体

```
症状：
  - 实体只有 getter/setter
  - 行为都在 Service
  - 业务校验在外部

修复：
  - 行为下沉到实体
  - 校验在实体内
  - Service 只做跨实体编排
```

### 实战 3：身份设计的取舍

```
场景：订单 ID
  - 自增 ID：简单，但泄露业务量
  - UUID：唯一，但无业务含义
  - 业务编号：可读，但需要生成规则
  
选择：
  - 业务量大 → UUID（防止枚举攻击）
  - 业务量小 + 人类可读 → 业务编号
  - 跨系统 → UUID
```

## 性能指标

| 指标 | 衡量 |
|---|---|
| **行为下沉率** | 多少行为在实体上 vs Service |
| **贫血实体比例** | 多少实体只有 getter/setter |
| **身份唯一性** | ID 冲突率（应该 = 0）|
| **身份稳定性** | 身份是否跨生命周期保持 |

## 边界判断

**何时用 Entity**：
- 需要区分实例
- 有生命周期
- 状态可变

**何时不用 Entity（用 Value Object）**：
- 无需区分实例
- 不可变
- 可替换

**何时拆 Entity**：
- 承担多个角色
- 跨多个子域
- 行为差异大

## 看不见的地方

### 失效模式 1：贫血实体（Anemic Domain Model）

**症状**：实体只有 getter/setter，所有业务行为都在 Service → 实体只是"数据袋" → 业务逻辑散落各 Service。

**根因**：开发者按"数据库思维"建模（实体 = 表），不按"业务思维"建模（实体 = 行为 + 状态）。

**检测**：问"实体有几个行为方法？"——少于 3 个 = 贫血嫌疑。

**修复**：行为下沉到实体（实体方法包含业务规则 + 校验）；Service 只做跨实体编排。

### 失效模式 2：身份生成导致业务泄露

**症状**：用自增 ID（订单 ID = 100001, 100002...）→ 竞争对手枚举 → 业务量曝光。

**根因**：未考虑身份生成的副作用。

**修复**：内部 ID 用自增（性能），对外 ID 用 UUID / Snowflake（不可枚举）。

### 失效模式 3：身份依赖外部系统

**症状**：实体 ID 由外部系统生成 → 外部系统挂了实体无法创建 → 强耦合。

**根因**：实体身份不应依赖外部系统的可用性。

**修复**：实体自己生成 ID（UUID/Snowflake），外部系统只是"业务关联"。

### 失效模式 4：实体承担过多角色

**症状**：User 实体同时是"客户 + 员工 + 管理员" → 改一处影响所有角色 → 测试爆炸。

**根因**：未识别实体的不同角色。

**修复**：按角色拆成多个 BC（如 CustomerBC / EmployeeBC / AdminBC），每个 BC 有自己的 User 实体。

### 失效模式 5：实体身份跨生命周期丢失

**症状**：订单创建后订单详情被"重建"（新对象）→ 旧引用全部失效 → 业务追踪断裂。

**根因**：未保证身份的"全局唯一性"（重建 = 新身份）。

**修复**：身份必须全局稳定，跨序列化、跨重建、跨进程。

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-02-emergence-action** | 强 | 实体 = "涌现作为"的最小单位——身份稳定的"作为者" |
| **wonder-03-emergence-time** | 中 | 实体身份 = "时"的锚点——跨越变化的同一性 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **change-management** | 中 | 实体身份 = 变更管理的锚点——变更不破坏身份 |

### 与 IDDD 其他章对位

| 章 | 关系 |
|---|---|
| Ch 6 值对象 | 实体 vs 值对象的判断（见本文）|
| Ch 10 聚合 | 实体是聚合的组成部分 |
| Ch 12 仓储 | 仓储按实体身份加载/保存 |

### 与 EDM 对位

| EDM | IDDD Ch 5 |
|---|---|
| Ch 2 实体事件 | Ch 5 实体身份作为事件 Key |

## 与现有 L 层的关系

| L 层位置 | Ch 5 关系 |
|---|---|
| modeling/03-tactical/entity-vo.md | 实体基础 ✓ |
| **新增 entity-tell-dont-ask.md** | Tell-Don't-Ask 原则 |
| **新增 entity-identity-strategy.md** | 身份生成策略 |

## 待升格

**Ch 5 提供的 2 个新方法论值得升格**：

### 升格 1：Tell-Don't-Ask
- **位置**：`modeling/03-tactical/tell-dont-ask.md`
- **价值**：★★★★（基础原则，反贫血模型）
- **核心**：对象暴露行为，不暴露数据

### 升格 2：身份生成策略
- **位置**：`modeling/03-tactical/entity-identity-strategy.md`
- **价值**：★★★（决策参考）
- **核心**：UUID/自增/业务编号的取舍

## 看不见的地方

### 失效模式 1：贫血实体（Anemic Domain Model）

**症状**：实体只有 getter/setter，所有业务行为都在 Service → 实体只是"数据袋" → 业务逻辑散落各 Service。

**根因**：开发者按"数据库思维"建模（实体 = 表），不按"业务思维"建模（实体 = 行为 + 状态）。

**检测**：问"实体有几个行为方法？"——少于 3 个 = 贫血嫌疑。

**修复**：行为下沉到实体（实体方法包含业务规则 + 校验）；Service 只做跨实体编排。

### 失效模式 2：身份生成导致业务泄露

**症状**：用自增 ID（订单 ID = 100001, 100002...）→ 竞争对手枚举 → 业务量曝光。

**根因**：未考虑身份生成的副作用。

**修复**：内部 ID 用自增（性能），对外 ID 用 UUID / Snowflake（不可枚举）。

### 失效模式 3：身份依赖外部系统

**症状**：实体 ID 由外部系统生成 → 外部系统挂了实体无法创建 → 强耦合。

**根因**：实体身份不应依赖外部系统的可用性。

**修复**：实体自己生成 ID（UUID/Snowflake），外部系统只是"业务关联"。

### 失效模式 4：实体承担过多角色

**症状**：User 实体同时是"客户 + 员工 + 管理员" → 改一处影响所有角色 → 测试爆炸。

**根因**：未识别实体的不同角色。

**修复**：按角色拆成多个 BC（如 CustomerBC / EmployeeBC / AdminBC），每个 BC 有自己的 User 实体。

### 失效模式 5：实体身份跨生命周期丢失

**症状**：订单创建后订单详情被"重建"（新对象）→ 旧引用全部失效 → 业务追踪断裂。

**根因**：未保证身份的"全局唯一性"（重建 = 新身份）。

**修复**：身份必须全局稳定，跨序列化、跨重建、跨进程。

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-02-emergence-action** | 强 | 实体 = "涌现作为"的最小单位——身份稳定的"作为者" |
| **wonder-03-emergence-time** | 中 | 实体身份 = "时"的锚点——跨越变化的同一性 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **change-management** | 中 | 实体身份 = 变更管理的锚点——变更不破坏身份 |

### 与 IDDD 其他章对位

| 章 | 关系 |
|---|---|
| Ch 6 值对象 | 实体 vs 值对象的判断（见本文）|
| Ch 10 聚合 | 实体是聚合的组成部分 |
| Ch 12 仓储 | 仓储按实体身份加载/保存 |

### 与 EDM 对位

| EDM | IDDD Ch 5 |
|---|---|
| Ch 2 实体事件 | Ch 5 实体身份作为事件 Key |

## 状态

**当前状态**：Ch 5 draft 完成 + V4 范本升级（补"失效模式"+"相关节点"）。
