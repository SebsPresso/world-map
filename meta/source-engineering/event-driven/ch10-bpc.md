---
title: Ch 10 - 基础生产者/消费者微服务
type: concept
layer: meta-source
group: event-driven
status: draft
confidence: ★★★
source: Building Event-Driven Microservices Ch 10
last_updated: 2026-06-22
---

# Ch 10 - 基础生产者/消费者微服务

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
