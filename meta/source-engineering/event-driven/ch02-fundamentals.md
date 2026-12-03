---
title: Ch 2 - Event-Driven Microservice Fundamentals
type: concept
layer: meta-source
group: event-driven
status: draft
confidence: ★★★★★
source: Building Event-Driven Microservices Ch 2
last_updated: 2026-06-22
---

# Ch 2 - 事件驱动微服务基础

## 一句话

**微服务拓扑 = 输入流 + 处理 + 物化状态 + 输出流；事件 = 业务事实的不可变记录**

## 核心论点

### 1. 拓扑 2 种

```
微服务拓扑（Microservice Topology）：
  - 一个微服务内部的事件流图
  - 输入流 → 转换 → 物化 → 输出流
  
业务拓扑（Business Topology）：
  - 多微服务组成业务功能
  - 微服务 + 事件流 + API 的图
```

### 2. 事件结构 = Key + Value

```
Key（可空）：
  - 唯一 ID
  - 用于路由、聚合

Value：
  - 完整事件内容
  - 必须自描述（无外部上下文依赖）
```

### 3. 事件 3 种类型

| 类型 | Key | 例子 | 用途 |
|---|---|---|---|
| **Unkeyed Event** | 无 | ISBN: 372719 | 简单通知 |
| **Entity Event** | 实体 ID | OrderCreated(orderId=123) | 实体生命周期 |
| **Keyed Event** | 实体 ID + 当前状态 | Order(orderId=123, status=CONFIRMED) | 状态变更 |

**判断**：业务有"实体状态"吗？有 → Entity/Keyed Event。**Keyed Event 通常用于事件溯源**。

### 4. Single Writer Principle（单写者原则）

```
原则：
  - 一个聚合 = 一个微服务 = 唯一写者
  - 其他服务只能消费，不能修改
  
原因：
  - 避免分布式写冲突
  - 简化一致性模型
  - 责任清晰
```

**对位**：IDDD Ch 10 聚合边界（一个聚合 = 一个事务边界）。

### 5. Event Broker vs Message Broker

| 维度 | Event Broker | Message Broker |
|---|---|---|
| 消费次数 | 多次（持久）| 一次（销毁）|
| 重放 | 支持 | 不支持 |
| 状态 | 物化的来源 | 通知 |
| 例子 | Kafka | RabbitMQ（默认）|

**关键**：Event Broker 是事件驱动架构的基础设施。

### 6. Microservice Tax（微服务税）

```
成本：
  - 部署复杂度 ↑（容器/编排）
  - 监控复杂度 ↑（分布式追踪）
  - 测试复杂度 ↑（跨服务）
  - 团队协作 ↑
  
收益：
  - 独立演化
  - 故障隔离
  - 技术异构
```

**判断**：规模小 → 单体；规模大 → 微服务。**不要为微服务而微服务**。

## 升格候选

**高价值升格**（待精读后定）：

1. **event-structure-types.md**（Ch 2）：事件 3 种结构 + 选择决策 ★★★★
2. **single-writer-principle.md**（Ch 2）：单写者原则 + 与聚合边界的关系 ★★★★
3. **microservice-tax.md**（Ch 2）：微服务税 + 何时该拆 ★★★

## 状态

Ch 2 draft 完成。
