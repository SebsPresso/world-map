---
title: EDM Ch 10 - 基础生产者/消费者微服务
type: concept
layer: meta
group: event-driven-book
status: draft
confidence: ★★★
source: Building Event-Driven Microservices Ch 10
last_updated: 2026-06-22
---

# EDM Ch 10 - 基础生产者/消费者微服务

## 一句话

**BPC（Basic Producer/Consumer）= 简单的事件处理微服务；适合无状态、单向数据流**

## 核心论点

### 1. BPC 模板

```python
# Producer
producer = Producer({"bootstrap.servers": "..."})
producer.produce(topic, key, value)

# Consumer
consumer = Consumer({"group.id": "...", ...})
consumer.subscribe([topic])
while True:
    msg = consumer.poll()
    process(msg)
    consumer.commit(msg)  # 处理完才提交
```

### 2. 关键设计

```
- Consumer Group：每组独立消费
- Offset 管理：自动/手动
- 错误处理：重试/DLQ/告警
- 性能调优：批量/异步
```

### 3. 失败处理

```
模式：
  - Retry：网络抖动
  - DLQ（Dead Letter Queue）：无法处理
  - Alert：严重失败
  - Skip：已知无关
```

### 4. 与状态流处理对比

| 维度 | BPC | Stateful |
|---|---|---|
| 状态 | 无 | 有 |
| 复杂度 | 低 | 高 |
| 重启恢复 | 简单 | 需 changelog |
| 适用 | 简单 ETL | 聚合/关联 |

## 升格候选

**价值低**：BPC 是基础模式，已在 IDDD Ch 8 + Ch 14 覆盖。

## 状态

Ch 10 draft 完成。

## 看不见的地方

### 失效模式 1：生产者发事件不保证顺序

**症状：同一订单的 OrderCreated 和 OrderUpdated 乱序 → 消费方错。根因：多线程 / 多分区发送。修复：同 Key 事件必须同分区 + 同 Producer 单线程。**

### 失效模式 2：消费者批处理慢

**症状：单事件处理慢 → 积压 → 业务延迟。根因：批处理粒度过细。修复：合理批大小（如 100/批）+ 并行消费。**

### 失效模式 3：重复消费未做幂等

**症状：消费者收到重复事件 → 重复扣库存 → 数据错。根因：未做幂等。修复：消费逻辑必须幂等（用 eventId 去重）。**

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-02-emergence-action** | 中 | Producer/Consumer = "涌现作为"的两端——生产与消费的协同 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **value-stream** | 强 | Producer/Consumer = 价值流的最小单元 |

### 与 EDM 其他章对位

Ch 2 事件结构 / Ch 3 契约

### 与 IDDD 对位

Ch 8 领域事件（Producer 是领域事件发出方）

## 状态

**当前状态**：Ch V4 范本升级完成（V2 → V4：补"失效模式"+"相关节点"）。
