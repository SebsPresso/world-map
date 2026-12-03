---
title: IDDD Ch 13 - 集成限界上下文
type: concept
layer: meta
group: iddd-book
status: draft
confidence: ★★★★★
source: Implementing Domain-Driven Design Ch 13
last_updated: 2026-06-22
related:
  - /design/03-boundaries/api-design
  - /design/03-boundaries/event-contract
  - /design/04-patterns/cqrs-es
  - /modeling/04-cross-context/anti-corruption-layer
---

# IDDD Ch 13 - 集成限界上下文

## 一句话

**集成 = 把 Context Map 落到代码**——REST 用于同步、消息用于异步、SOA/ESB 用于企业集成；关键是选择合适的集成风格。

## Vernon 原话核心

> Vernon Ch 13 引言：
> "Making mental connections is our most crucial learning tool, the essence of human intelligence; to forge links; to go beyond the given; to see patterns, relationships, context. —Marilyn Ferguson"

> Vernon Ch 13（Integration Basics）：
> "When two Bounded Contexts need to integrate, there are a few reasonably straightforward ways this can be done in code. One such straightforward approach is for a Bounded Context to expose an **application programming interface (API)**, and another Bounded Context to use that API via **remote procedure calls (RPCs)**."

> Vernon Ch 13：
> "A second straightforward way to integrate Bounded Contexts is through the use of a **messaging mechanism**. Each of the systems that need to interact do so through the use of a message queue or a **Publish-Subscribe** mechanism."

## 核心论点

### 1. 集成的 3 种基础方式

| 方式 | 同步/异步 | 耦合度 | 适用 |
|---|---|---|---|
| **RPC / SOAP / HTTP API** | 同步 | 高 | 内部、强一致 |
| **REST** | 同步（可异步）| 中 | 跨系统、资源导向 |
| **Messaging (Pub/Sub)** | 异步 | 低 | 事件驱动、解耦 |

### 2. REST 集成

Vernon 详细讨论了 REST 的优劣：

**REST 优势**：
- 标准化（HTTP 语义）
- 可缓存
- 工具支持好
- 适合资源导向

**REST 劣势**：
- 同步（性能受限）
- 强耦合 URL 设计
- 难以表达业务流程

**Vernon 强调**：
- REST 适合 CRUD 场景
- 不适合复杂业务流程
- 跨 BC 优先用值对象（最小耦合）

### 3. 消息集成

**消息机制**：
- 消息队列（Kafka, RabbitMQ, RocketMQ）
- Pub/Sub 模式
- 事件溯源

**Vernon 强调**：
- 消息适合**业务流程**
- 一个业务事件 = 一个消息
- 订阅者独立处理

**消息模式**：
- 同步应答：消息 + 响应（不推荐）
- 异步事件：消息 + 独立处理（推荐）
- Saga 模式：多步骤协调（见 themes/data-consistency.md）

### 4. 跨 BC 集成时的数据复制

Vernon 明确讨论了**信息复制（Duplication）**：

```
原则：
  - 不同 BC 可能有"重复"的数据
  - 例如：订单 BC 有客户姓名，CRM BC 也有客户姓名
  - 这不是问题，是解耦的代价
  
反模式：
  - 跨 BC 实时 join 查询（紧耦合）
  - 跨 BC 共享数据库（反 Context Map）
  
正模式：
  - 跨 BC 传递值对象（最小集成）
  - 异步同步（事件驱动）
  - 接受最终一致
```

### 5. 集成方式的选择

```
业务需求：
  - 强一致、实时 → RPC / 同步 API
  - 资源导向 → REST
  - 业务流程 → 消息
  - 事件驱动 → Pub/Sub
  - 跨 BC 通信 → 优先消息 + 值对象
```

### 6. 集成成熟度模型

Vernon 隐含的成熟度（基于 Ch 13 内容）：

```
Level 1：数据库共享
  - 多个 BC 共享一个数据库
  - 直接 SQL join
  - 最差（反 DDD）
  
Level 2：RPC 集成
  - 同步调用
  - 强耦合
  - 易级联失败
  
Level 3：REST 集成
  - 资源导向
  - 解耦中等
  - 适合 CRUD
  
Level 4：消息 + 事件
  - 异步解耦
  - 最终一致
  - 适合业务流程
  
Level 5：事件溯源 + CQRS
  - 完整审计
  - 时间旅行
  - 复杂但强大
```

## 业务实践

### 实战 1：选择集成方式

```
问题：BC 之间如何集成？

决策：
  1. 业务需要强一致？
     - 是 → RPC / 同步 API
     - 否 → 消息
  2. 业务是资源导向？
     - 是 → REST
  3. 业务是事件驱动？
     - 是 → 消息 / 事件溯源
  4. 跨 BC 数据查询？
     - 避免 → 复制数据
```

### 实战 2：REST 集成模式

```python
# Order BC 调用 Inventory BC
GET /inventory/products/{productId}/availability

# 优势：标准化
# 劣势：需要 HTTP 客户端
# 关键：用值对象，不用内部实体
```

### 实战 3：消息集成模式

```
[Order BC] → Kafka topic: order-events
  → [Inventory BC] 监听，扣减库存
  → [Shipping BC] 监听，创建运单
  → [Notification BC] 监听，发送通知
  
关键：
  - 事件格式标准化
  - 幂等处理（重试可能）
  - 失败不传播（局部重试）
```

### 实战 4：避免反模式

```
反模式 1：分布式事务滥用
  - 性能差
  - 难以调试
  - 用 Saga 替代
  
反模式 2：跨 BC 数据库 join
  - 紧耦合
  - 性能差
  - 用 API / 消息替代
  
反模式 3：实时同步数据
  - 反最终一致
  - 紧耦合
  - 用事件异步同步
```

## 性能指标

| 指标 | 衡量 |
|---|---|
| **集成风格数** | 用了多少种集成风格（少=好）|
| **同步/异步比** | 同步调用 vs 异步消息的比例 |
| **跨 BC 数据库 join** | 多少查询跨 BC join（应该 0）|
| **事件 SLA** | 消息处理延迟 |

## 边界判断

**何时用 REST**：
- 资源导向
- 同步可接受
- 工具链成熟

**何时用消息**：
- 业务流程
- 异步解耦
- 故障隔离

**何时用 RPC**：
- 强一致需求
- 内部系统
- 性能关键

**何时升级到 CQRS**：
- 读多写少
- 复杂业务规则
- 性能要求极高

## 与现有 L 层的关系

| L 层位置 | Ch 13 关系 |
|---|---|
| design/03-boundaries/api-design.md | API 设计 ✓ |
| design/03-boundaries/event-contract.md | 事件契约 ✓ |
| design/04-patterns/cqrs-es.md | CQRS + Event Sourcing ✓ |
| modeling/04-cross-context/anti-corruption-layer.md | ACL ✓ |
| themes/data-consistency.md | 集成 = 一致性主题 |
| **新增 integration-maturity-model.md** | **集成成熟度模型** |

## 待升格

**Ch 13 提供的 1 个新方法论值得升格**：

### 升格：集成成熟度模型
- **位置**：`design/03-boundaries/integration-maturity-model.md`
- **价值**：★★★★（决策框架）
- **核心**：5 级成熟度（数据库共享 → RPC → REST → 消息 → 事件溯源）

## 状态

**当前状态**：Ch 13 draft 已完成。

## 看不见的地方

### 失效模式 1：跨 BC 同步调用

**症状：订单 BC 同步调支付 BC → 强耦合 + 失败级联。根因：未识别集成模式。修复：跨 BC 优先用事件 + 最终一致。**

### 失效模式 2：共享数据库集成

**症状：多个 BC 共享同一数据库表 → 强耦合 + 部署阻塞。根因：图省事。修复：每 BC 独立数据库 + 集成通过事件/HTTP。**

### 失效模式 3：ACL 只做翻译不做保护

**症状：ACL 直接透传对方模型 → 对方改了我就崩。根因：ACL 不完整。修复：ACL 是独立的 BC，翻译 + 验证 + 保护。**

### 失效模式 4：分布式事务滥用

**症状：5 个 BC 用 Saga 但失败补偿全忘了 → 数据漂移。根因：未设计补偿。修复：每 Saga 步骤必须设计补偿，补偿要幂等。**

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-04-encounter** | 强 | BC 集成 = BC 间 "照面"模式——Open Host Service / ACL / 事件 |
| **wonder-05-concealment** | 中 | ACL = "揭开隐匿"——保护自己 BC 免受对方模型污染 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **value-stream** | 中 | BC 集成 = 跨 BC 价值流 |

### 与 IDDD 其他章对位

Ch 3 上下文映射（关系）/ Ch 8 领域事件（事件载体）

### 与 EDM 对位

Ch 4 CDC / Ch 8 Saga / Ch 13 混合架构

## 状态

**当前状态**：Ch V4 范本升级完成（V2 → V4：补"失效模式"+"相关节点"）。
