---
title: IDDD 蒸馏索引 - 14 章全图汇总
type: index
layer: meta-source
group: iddd
status: mature
confidence: ★★★★★
source: Implementing Domain-Driven Design (Vaughn Vernon)
last_updated: 2026-06-22
related: /meta/source-engineering/cybernetics/index
---

# IDDD 蒸馏索引 - 14 章全图汇总

## 一、本书定位

**Vernon 的 IDDD = DDD 的工程实现**。Evans 2003 年原书讲"为什么"和"是什么"，Vernon 2013 年 IDDD 讲"怎么做"——把 DDD 战略和战术模式落到具体代码、架构、集成层面。

**与控制论基底的关系**：
- IDDD = 软件工程实现层（控制论的"被控对象"具体形态）
- 工程控制论 = 跨域的数学原理（控制论基底）

**IDDD 的 14 章覆盖了从战略到集成的全栈 DDD 实践**。

## 二、14 章结构

| # | 章 | 主题 | 战略/战术 | L 层对位 |
|---|---|---|---|---|
| 1 | Getting Started with DDD | DDD 价值评估、实施前提 | 战略基础 | L1 概览 |
| 2 | Domains, Subdomains, Bounded Contexts | 域、子域、限界上下文 | **战略** | L1 战略建模 |
| 3 | Context Maps | 上下文映射、关系类型 | **战略** | L1 跨上下文 |
| 4 | Architecture | 架构风格（CQRS/六边形/事件驱动）| 战略+架构 | L2 架构 |
| 5 | Entities | 实体（唯一身份+生命周期）| **战术** | L1 战术建模 |
| 6 | Value Objects | 值对象（不可变+无身份）| **战术** | L1 战术建模 |
| 7 | Services | 领域服务（无状态操作）| **战术** | L1 战术建模 |
| 8 | Domain Events | 领域事件（已发生的事）| **战术** | L1 战术建模+L2 集成 |
| 9 | Modules | 模块（命名容器）| **战术** | L1 战术建模+L3 包结构 |
| 10 | Aggregates | 聚合（一致性边界）| **战术** | L1 战术建模（核心）|
| 11 | Factories | 工厂（复杂对象创建）| **战术** | L3 创建模式 |
| 12 | Repositories | 仓储（持久化抽象）| **战术** | L3 持久化 |
| 13 | Integrating Bounded Contexts | 集成（REST/消息/CQRS）| 战术+架构 | L2 集成+L3 部署 |
| 14 | Application | 应用层（用例编排）| **战术** | L3 应用服务 |

## 三、核心论点（3-5 条）

1. **战略设计先于战术设计**：先识别子域和限界上下文，再选战术模式（Ch 1, 2, 3）
2. **一致性边界 = 业务不变量的边界**：聚合的本质是不变量的边界（Ch 10）
3. **解耦是 DDD 的核心价值**：限界上下文之间通过显式 Context Map 解耦（Ch 3, 13）
4. **实体-值对象-服务-事件** 是战术建模的四元组：选择哪一个取决于"是否需要唯一身份"（Ch 5, 6, 7, 8）
5. **聚合小而专**：大聚合破坏性能，跨聚合用最终一致性（Ch 10）

## 四、概念图谱

```mermaid
mindmap
  root((IDDD 14 章))
    战略设计
      域/子域/限界上下文
      上下文映射
      架构
    战术设计
      实体
      值对象
      服务
      事件
      模块
      聚合
      工厂
      仓储
    集成
      REST
      消息
      CQRS
    应用层
      应用服务
      用例编排
```

## 五、与项目骨架的映射

### 5.1 与控制论基底的关系

| IDDD 概念 | 控制论对位 | 项目位置 |
|---|---|---|
| 限界上下文 | 互不影响（Ch 6 §6.3）| l1-modeling/02-strategic/bounded-context.md ✓ |
| 上下文映射 | 协调控制（多 BC 协调）| l1-modeling/04-cross-context/ |
| 聚合 | 一致性边界（钱学森未直接讲）| 待升格 |
| 实体 | 被控对象（有状态）| l1-modeling/03-tactical/entity-vo.md ✓ |
| 值对象 | 不可变描述符 | l1-modeling/03-tactical/entity-vo.md ✓ |
| 领域服务 | 控制器（无状态操作）| l1-modeling/03-tactical/domain-service-event.md ✓ |
| 领域事件 | 离散信号（Ch 17 有限自动机）| l1-modeling/03-tactical/domain-service-event.md ✓ |
| 仓储 | 状态存取（建模层抽象）| l1-modeling/03-tactical/repository-factory.md ✓ |
| 工厂 | 复杂对象创建 | l1-modeling/03-tactical/repository-factory.md ✓ |
| 架构（CQRS/六边形）| 解耦控制 + 最优控制 | l2-design/02-architecture/ |
| 集成 | 跨 BC 协调 | l2-design/03-boundaries/ |
| 应用层 | 控制律的具体实现 | l3-implementation/02-code/ |

### 5.2 IDDD 关键概念 → L 层现状

```
Ch 1 (Getting Started)
  - DDD 价值 → 已经在 L1 概览
    
Ch 2 (Domains, Subdomains, BCs)
  - 子域分类（核心/支撑/通用）→ 待升格到 l1-modeling/02-strategic/subdomain.md
  - BC 关系图 → 待升格到 l1-modeling/04-cross-context/context-map.md
    
Ch 3 (Context Maps)
  - 9 种 BC 关系 → 待升格
  - Big Ball of Mud → 待升格
  - Customer-Supplier / Conformist / ACL / Shared Kernel / Partnership → 部分在 cross-context
    
Ch 4 (Architecture)
  - Layers / Hexagonal / CQRS / Event-Driven → 已在 l2-design/02-architecture/
  - Risk-Driven Architecture → 待升格
    
Ch 5 (Entities)
  - 唯一身份生成 → 已在 entity-vo.md
  - Tell-Don't-Ask → 待升格
    
Ch 6 (Value Objects)
  - 不可变性 → 已在 entity-vo.md
  - Standard Types → 待升格
    
Ch 7 (Services)
  - Domain Service vs Application Service → 已在 domain-service-event.md
  - 何时用 Service → 待升格
    
Ch 8 (Domain Events)
  - 已发生的事 → 已在 domain-service-event.md
  - Event Storming → 已在 l1-modeling/05-tools/event-storming.md ✓
  - Event Store → 待升格
    
Ch 9 (Modules)
  - 命名容器 → 已在 l3-implementation/02-code/package-structure.md ✓
  - 部署模块化 → 待升格
    
Ch 10 (Aggregates)
  - 一致性边界 → 已在 l1-modeling/03-tactical/aggregate.md ✓
  - 聚合规则 → 待升格
  - Tell-Don't-Ask / Law of Demeter → 待升格
  - 跨聚合最终一致 → 已在 themes/data-consistency.md ✓
    
Ch 11 (Factories)
  - 工厂方法 → 已在 repository-factory.md
  - 工厂作为领域服务 → 待升格
    
Ch 12 (Repositories)
  - 仓储 → 已在 repository-factory.md
  - 仓储类型层级 → 待升格
    
Ch 13 (Integrating Bounded Contexts)
  - REST 集成 → 已在 l2-design/03-boundaries/api-design.md
  - 消息集成 → 已在 l2-design/03-boundaries/event-contract.md
  - CQRS / 事件溯源 → 已在 l2-design/04-patterns/cqrs-es.md ✓
  - SOA / REST 成熟度 → 待升格
    
Ch 14 (Application)
  - 应用服务 → 待升格
  - 用例编排 → 待升格
  - 组合多个模型 → 待升格
```

## 六、精读顺序建议

### Phase 1：战略设计（Ch 1-3）
- Ch 1：DDD 整体价值评估（短）
- Ch 2：核心概念（域/子域/BC），最长也是最关键
- Ch 3：Context Map 的 9 种关系，工程实施必读

### Phase 2：架构（Ch 4）
- 4 种架构风格（CQRS 是重点）

### Phase 3：战术设计（Ch 5-10）
- Ch 5-9：战术四元组（实体/值对象/服务/事件）+ 模块
- Ch 10：聚合（最关键也最难）

### Phase 4：实现（Ch 11-14）
- Ch 11-12：工厂 + 仓储
- Ch 13：集成（REST/消息/CQRS）
- Ch 14：应用层

## 七、读 IDDD 时的"工作台"原则

按 cybernetics 蒸馏的经验：

1. **每章先读"Road Map"**：作者已经给了每章的核心要点
2. **每章提 3-5 个核心论点**：1 行概括
3. **找与控制论基底的对位**：1 个 IDDD 概念 ≈ 哪个控制论概念
4. **找 L 层空缺**：标记"待升格"
5. **避免堆砌 IDDD 原文**：业务语言重写为 L 层方法论
6. **每章写完后用 build 验证**

## 八、与 cybernetics 工作台的差异

| 维度 | cybernetics | iddd |
|---|---|---|
| **本质** | 数学原理（跨域通用）| 工程实现（软件专属）|
| **升格 L 层** | 大量升格（25 个）| 待评估 |
| **L 层归属** | L1-L5 都有 | 集中在 L1（建模）+ L2（架构/边界）|
| **与控制论对位** | 1:1（强）| 1:1（弱，DDD 是软件工程的非数学化）|
| **可重写性** | 强（数学→业务）| 中（概念→业务）|

## 九、初步判断：升格价值

读完全书结构后，**IDDD 的可升格方法论比 cybernetics 少得多**。原因：
- cybernetics 是数学原理，可以独立升格
- IDDD 大多是软件工程概念的细化，**已经分散在 L 层**了

**但仍有 5-8 个新方法论值得升格**：
- 子域分类（核心/支撑/通用）
- 9 种 Context Map 关系
- Risk-Driven Architecture
- 聚合规则
- Tell-Don't-Ask
- 部署模块化
- 仓储类型层级
- 用例编排

## 八、状态

**当前状态**：**14 章 draft 全部完成**（Phase 1-4 完整精读）。

**已完成**：
- AI 初读 + 骨架（index.md）
- Ch 1 Getting Started
- Ch 2 Domains/Subdomains/BCs
- Ch 3 Context Maps
- Ch 4 Architecture
- Ch 5 Entities
- Ch 6 Value Objects
- Ch 7 Services
- Ch 8 Domain Events
- Ch 9 Modules
- Ch 10 Aggregates
- Ch 11 Factories
- Ch 12 Repositories
- Ch 13 Integrating Bounded Contexts
- Ch 14 Application

**下一步**：一次性升格所有可升格方法论到 L 层（待用户指示）。
