---
title: EDM Ch 2 - 事件驱动微服务基础
type: concept
layer: meta
group: event-driven-book
status: mature
confidence: ★★★★★
source: Building Event-Driven Microservices Ch 2
last_updated: 2026-06-27
related:
  - /worldview/wonder-02-emergence-action
  - /engineering/value-stream
  - /book-guides/iddd/ch10-aggregates
  - /book-guides/iddd/ch08-domain-events
---

# EDM Ch 2 - 事件驱动微服务基础

## 一句话

**微服务拓扑 = 输入流 + 处理 + 物化状态 + 输出流；事件 = 业务事实的不可变记录；Single Writer = 一聚合一服务一写者。**

## 这本书在这一章说了什么

Bellemare Ch 2 是事件驱动微服务的"建筑学"——给事件、微服务、Broker 三者一个清晰的拓扑与责任划分。核心是把"事件"从"通知"提升到"事实记录"（SSOT 视角）。

**Bellemare 原话**（Ch 2 引言）：
> "Event-driven microservices derive all of the data they require from event streams and produce events to event streams. Each microservice can derive its own materialized state from the events it has access to."

**核心论点 6 个**：
1. 拓扑 2 种（微服务拓扑 vs 业务拓扑）
2. 事件结构 = Key + Value
3. 事件 3 种类型（Unkeyed / Entity / Keyed）
4. Single Writer Principle
5. Event Broker vs Message Broker
6. Microservice Tax（微服务税）

## 是什么

### 1. 拓扑 2 种

```
微服务拓扑（Microservice Topology）：
  - 一个微服务内部的事件流图
  - 输入流 → 转换 → 物化 → 输出流

业务拓扑（Business Topology）：
  - 多微服务组成业务功能
  - 微服务 + 事件流 + API 的图
```

**关键**：**两个拓扑都要画**——一个看"服务内部"，一个看"业务全局"。微服务拓扑只服务开发者；业务拓扑服务架构师 + 产品。

### 2. 事件结构 = Key + Value

```
Key（可空）：
  - 唯一 ID
  - 用于路由、聚合
  - 必须可哈希/可分区

Value：
  - 完整事件内容（自描述）
  - 不依赖外部上下文
  - 通常用 JSON/Avro/Protobuf 序列化
```

**关键**："自描述"是 Value 的硬要求——消费方不能 JOIN 数据库去补字段。

### 3. 事件 3 种类型

| 类型 | Key | 例子 | 用途 |
|---|---|---|---|
| **Unkeyed Event** | 无 | ISBN: 372719 | 简单通知（广播）|
| **Entity Event** | 实体 ID | OrderCreated(orderId=123) | 实体生命周期 |
| **Keyed Event** | 实体 ID + 当前状态 | Order(orderId=123, status=CONFIRMED) | 状态变更（事件溯源）|

**判断**：业务有"实体状态"吗？有 → Entity/Keyed Event。**Keyed Event 通常用于事件溯源（Event Sourcing）**——把"事件"和"状态"合并成同一条记录。

### 4. Single Writer Principle（单写者原则）

```
原则：
  - 一个聚合 = 一个微服务 = 唯一写者
  - 其他服务只能消费，不能修改
  - 即使是"协调"也只是发事件，不直接写

原因：
  - 避免分布式写冲突
  - 简化一致性模型（无须分布式锁）
  - 责任清晰（Bug 定位容易）
```

**对位 IDDD**：IDDD Ch 10 聚合边界 = 一个事务边界。一个聚合只有一个写者 = Single Writer 是 IDDD 聚合的物理延伸。

### 5. Event Broker vs Message Broker

| 维度 | Event Broker | Message Broker |
|---|---|---|
| 消费次数 | 多次（持久）| 一次（销毁）|
| 重放 | 支持 | 不支持 |
| 状态 | 物化的来源 | 通知 |
| 例子 | Kafka、Pulsar | RabbitMQ（默认）、ActiveMQ |

**关键**：**Event Broker 是事件驱动架构的基础设施**——选错 Broker = 选错架构。

### 6. Microservice Tax（微服务税）

```
成本：
  - 部署复杂度 ↑（容器/编排）
  - 监控复杂度 ↑（分布式追踪）
  - 测试复杂度 ↑（跨服务）
  - 团队协作 ↑（接口协调）
  - 数据一致性 ↓（最终一致）

收益：
  - 独立演化（不同节奏）
  - 故障隔离
  - 技术异构（每服务可用最适合的技术栈）
```

**判断**：规模小 → 单体；规模大 → 微服务。**不要为微服务而微服务**——团队规模与系统复杂度匹配才划算。

## 为什么

### 为什么事件流 = SSOT？

**传统架构**：数据库 = 真理源 → 多个服务直连数据库 → 紧耦合、难演化。
**事件流架构**：事件流 = 真理源 → 各服务从流中物化自己的状态 → 每个服务独立、可重放。

**根本**：事件流是"时间序列"，不可变 + 完整；数据库是"当前状态"，可变 + 截断。事件流保留了**变化过程**，数据库只保留**当前快照**。业务事实的"为何"被事件流保留，被数据库抹去。

### 为什么 Single Writer？

**反例**：订单服务和支付服务都写"订单状态"字段 → 谁先谁后冲突、谁覆盖谁难定、谁负责的 Bug 难定位。

**Single Writer**：只有一个服务有权写 → 一致性收敛到"单一权威" → 分布式协调成本降低到 0。

### 为什么 Event Broker 而不是 Message Broker？

**消息队列**（RabbitMQ）：消费即销毁 → 消息只活 1 次 → 新增消费者需要"重放"历史数据 → 状态丢失。
**事件流**（Kafka）：持久 + 多消费者 → 任意时间点可消费任意分区 → 新增消费者无需"重放" → 状态可重放可重建。

**根本区别**：消息队列是"通知"语义；事件流是"事实"语义。

## 怎么做

### Step 1：划分微服务拓扑

```
输入：
  - 业务需求文档
  - DDD 限界上下文（来自 IDDD）
  
操作：
  1. 每个 BC 映射到一个微服务
  2. 每个微服务画出"输入流 + 处理 + 物化 + 输出流"
  3. 验证 BC 之间的边界（= Single Writer 边界）
  
产出：
  - 微服务拓扑图
  - 事件流清单（输入/输出）
  - 物化状态清单
```

### Step 2：选择事件结构

```
判断树：
  Q1: 业务事件有"实体"吗？
    否 → Unkeyed Event（通知）
    是 ↓
  Q2: 实体有"当前状态"吗？
    否 → Entity Event（OrderCreated(orderId=123)）
    是 ↓
  Q3: 需要事件溯源吗？
    否 → Entity Event + 独立状态存储
    是 → Keyed Event（Order(orderId=123, status=CONFIRMED)）
```

### Step 3：选择 Event Broker

```
判断标准：
  1. 吞吐量要求（Kafka 100万+/秒 vs RabbitMQ 1万/秒）
  2. 持久化要求（必须 vs 可选）
  3. 顺序保证（按 Key 分区内有序 vs 全局有序）
  4. 重放需求（事件溯源 = 必须持久）
  
默认推荐：
  - 高吞吐 + 重放需求 → Kafka / Pulsar
  - 低延迟 + 简单通知 → NATS / Redis Streams
  - 传统企业 + 复杂路由 → RabbitMQ + Streams 插件
```

### Step 4：实施 Single Writer

```
规则：
  1. 每个聚合在一个微服务中
  2. 写操作只通过该微服务的 API
  3. 其他服务只能"读"或"消费事件"
  4. 跨 BC 写通过"事件 + Saga"实现，不是直接写
  
反模式检测：
  - 两个服务写同一张表 → 拆分
  - 一个服务写另一个服务的 DB → 改为事件
  - 分布式锁协调写 → 重构为 Single Writer
```

## 什么时候用 / 什么时候不用

### 用的 2 大场景

| 场景 | 关键判断 |
|---|---|
| **多 BC 需要独立演化** | 每个 BC 团队节奏不同，Single Writer 让 BC 间无写冲突 |
| **需要事件溯源 / 时间旅行调试** | 业务需要"为什么状态是这样"的历史，Keyed Event 完整保留 |

### 不用的 3 大场景

| 场景 | 原因 | 替代 |
|---|---|---|
| **简单 CRUD + 单团队** | Single Writer 收益 = 0，但 Microservice Tax > 0 | 单体 + 模块 |
| **强一致 + 同步 RPC 必要** | 事件最终一致延迟不可接受 | gRPC + 同步数据库事务 |
| **小消息 + 通知场景** | 消息销毁是特性不是缺陷 | Message Broker（RabbitMQ） |

## 看不见的地方

### 失效模式 1：把 Message Broker 当 Event Broker 用

**症状**：用 RabbitMQ 默认队列做事件流 → 新增消费者失败 → 历史数据无法重放。

**根因**：RabbitMQ 默认行为是"消费即销毁"，不是"持久可重放"。

**检测**：问"我能重放过去 7 天的事件吗？"——不能，就是用错了。

**修复**：换 Kafka / Pulsar，或开启 RabbitMQ Streams 插件（不是默认 AMQP 队列）。

### 失效模式 2：事件 Value 不自描述

**症状**：消费者代码有 `event.getOrderId().getUserId()` 这种链式调用 → 修改生产者后消费者崩溃。

**根因**：Value 包含 ID 而非完整对象 → 消费者 JOIN 数据库 → 耦合到数据库 schema。

**修复**：Value 包含完整所需字段（denormalize），消费者不依赖任何外部查询。

### 失效模式 3：跨 BC 直接写数据库

**症状**：订单服务直接 UPDATE 库存表 → 库存服务不知道被改 → 数据漂移。

**根因**：违反 Single Writer 原则。

**修复**：订单服务发布 OrderCreated 事件 → 库存服务订阅 → 库存服务自己写库存表。

### 失效模式 4：把"事件"等同于"通知"

**症状**：团队认为"事件 = WebSocket 推送" → 推送失败就丢消息 → 业务状态丢失。

**根因**：未理解事件的"事实"语义——事件是"已经发生"的事实，不是"将要发生"的命令。

**修复**：事件必须有"过去时态"命名（OrderCreated 而非 CreateOrder）+ 持久化 + 多消费者。

### 失效模式 5：微服务税吃掉所有收益

**症状**：5 个微服务 + 3 个团队 + 单一业务领域 → 协调成本 > 收益。

**根因**：过早微服务化。

**修复**：先单体 + 模块化，到 50+ 开发者或 BC 边界清晰时再拆。

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-02-emergence-action** | 强 | Single Writer = "涌现作为"的物理实现——BC 间通过事件"作为"，不直接写 |
| **wonder-03-emergence-time** | 中 | 事件 = 时间序列 = "时"的物化——Keyed Event 把"时"压缩成"事件" |
| **wonder-04-encounter** | 弱 | Event Broker = "照面"基础设施——消费方照面事件 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **value-stream** | 强 | 事件流 = 价值流——价值从生产端流到消费端，每条事件 = 一段价值传递 |
| **feedback-mechanisms** | 中 | 事件订阅 = 反馈机制——消费方通过消费事件反馈到系统 |
| **change-management** | 中 | Schema 演化 = 变更管理——Ch 3 展开 |
| **quality-assurance** | 中 | Single Writer = 质量保障——责任唯一 → Bug 定位简单 |

### 与 IDDD 对位

| IDDD | EDM |
|---|---|
| Ch 8 领域事件 | Ch 2 事件 3 类型 |
| Ch 10 聚合 | Ch 2 Single Writer（聚合边界 = 写者边界）|
| Ch 13 集成 BC | Ch 4 CDC + Ch 8 Saga |

## 状态

Ch 2 V4 范本升级完成（V2 → V4：补 Bellemare 原话 + 为什么 / 怎么做 / 何时用不用 / 失效模式 / 相关节点）。