---
title: IDDD Ch 8 - 领域事件
type: concept
layer: meta-source
group: iddd
status: draft
confidence: ★★★★★
source: Implementing Domain-Driven Design Ch 8
last_updated: 2026-06-22
related:
  - /l1-modeling/03-tactical/domain-service-event
  - /l2-design/04-patterns/cqrs-es
  - /l2-design/03-boundaries/event-contract
  - /l1-modeling/05-tools/event-storming
---

# IDDD Ch 8 - 领域事件

## 一句话

**领域事件 = 已发生的业务事实**——用过去时态命名（OrderCreated、MoneyTransferred），通过发布/订阅模式传播。

## Vernon 原话核心

> Vernon Ch 8 引言：
> "History is the version of past events that people have decided to agree upon. —Napoleon Bonaparte"

> Vernon Ch 8（What Is a Domain Event）：
> "Use a Domain Event to capture an **occurrence of something that happened in the domain**."

> Vernon Ch 8 引自 Evans Ref：
> "A domain event is a full-fledged part of the domain model, **a representation of something that happened in the domain**."

> Vernon Ch 8（How to listen for Events）：
> "Consider a few key phrases to listen for when domain experts talk:
> • "When . . ."
> • "If that happens . . ."
> • "Inform me if . . ." and "Notify me if . . ."
> • "An occurrence of . . ."""

## 核心论点

### 1. 领域事件的本质

```
领域事件 = 业务事实的不可变记录
  - 过去时态命名（OrderCreated, MoneyTransferred）
  - 包含事件数据
  - 包含事件元数据（时间、ID、源）
  - 一旦发生 = 不可变
```

**关键原则**：
- 事件是**已发生的**（不预测、不命令）
- 事件是**业务事实**（不只技术消息）
- 事件是**不可变的**（发布后不能改）

### 2. 事件命名

Vernon 强调**用 Ubiquitous Language 命名**：

```
好命名（过去时态 + 业务语言）：
  - OrderCreated
  - MoneyTransferred
  - ProductShipped
  - UserLoggedIn
  
坏命名（技术化、无业务感）：
  - OrderEvent
  - TransferMsg
  - StateChanged
```

### 3. 事件建模

```
事件 = 不可变对象
  - eventId: 唯一标识
  - occurredOn: 发生时间
  - eventType: 类型
  - aggregateType: 聚合类型
  - aggregateId: 聚合 ID
  - payload: 业务数据（值对象或基本类型）
```

**重要原则**：
- Payload 用值对象（避免耦合）
- 包含必要的 ID（用于回溯）
- 不要包含大对象（避免传输成本）

### 4. 事件的发布和订阅

```
[Aggregate] → publish(Event) → [Event Bus] → [Subscriber 1]
                                            → [Subscriber 2]
```

**Vernon 强调的轻量级模式**：
- Publish-Subscribe（Gamma et al.）
- 事件发布者不关心订阅者
- 订阅者异步处理

### 5. Event Store（事件存储）

Vernon 提到 Event Store 的概念：

```
Event Store = 事件日志
  - 不可变
  - 可重放
  - 可派生状态
  
  例：
  [OrderCreated, ItemAdded, OrderShipped, OrderCompleted]
  → 当前 Order 状态 = OrderCompleted
```

**这是 Event Sourcing 的基础**（Ch 8 简要，Ch 13 深入）。

### 6. 事件 vs 命令

| 维度 | 事件 | 命令 |
|---|---|---|
| 时态 | 过去 | 未来 |
| 来源 | 业务事实 | 用户意图 |
| 命名 | OrderCreated | CreateOrder |
| 数量 | 多个订阅者 | 单个处理器 |
| 失败 | 不可（已发生）| 可（可重试）|

## 业务实践

### 实战 1：识别领域事件

```
问业务专家：
  - "当 X 发生时，会发生什么？"
  - "如果 Y 发生了，谁需要知道？"
  - "业务有 '通知' 流程吗？"

听到这些触发：
  - "当..." → 事件
  - "如果...发生了" → 事件
  - "通知我..." → 事件
```

### 实战 2：事件命名

```
步骤：
  1. 找到业务关键动作
  2. 用过去时态命名
  3. 用业务语言（不是技术语言）
  4. 一致性（统一前缀/后缀）
```

### 实战 3：跨 BC 事件集成

```
[订单 BC] → OrderCreated Event → [消息队列] → [库存 BC] 预占库存
                                          → [支付 BC] 准备支付
                                          → [物流 BC] 创建运单
                                          
关键：
  - 事件包含最小必要信息
  - 各 BC 独立处理
  - 失败不传播（局部可重试）
```

## 性能指标

| 指标 | 衡量 |
|---|---|
| **事件覆盖率** | 多少业务动作建模为事件 |
| **事件 Payload 大小** | 平均事件大小（应小）|
| **订阅者数** | 平均每个事件多少订阅者 |
| **事件一致性** | 命名风格、Payload 结构的一致性 |

## 边界判断

**何时用领域事件**：
- 业务有"当...发生"的自然描述
- 跨 BC 通信
- 异步业务流程
- 业务审计需要

**何时不用领域事件**：
- 同步强一致需求
- 业务简单，无需解耦
- 性能敏感（事件总线有开销）

**何时升级到 Event Sourcing**：
- 需要完整审计跟踪
- 需要时间旅行
- 业务天然事件驱动

## 与现有 L 层的关系

| L 层位置 | Ch 8 关系 |
|---|---|
| l1-modeling/03-tactical/domain-service-event.md | 事件基础 ✓ |
| l1-modeling/05-tools/event-storming.md | 事件风暴 ✓ |
| l2-design/04-patterns/cqrs-es.md | CQRS + Event Sourcing ✓ |
| l2-design/03-boundaries/event-contract.md | 事件契约 ✓ |

## 待升格

**Ch 8 没有强升格需求**（核心内容已在 L 层）。但可补 1 个：

### 升格：事件命名规范
- **位置**：`l2-design/03-boundaries/event-naming-convention.md`
- **价值**：★★★（规范化）
- **核心**：过去时态 + 业务语言 + 一致后缀

## 状态

**当前状态**：Ch 8 draft 已完成。
