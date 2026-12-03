---
title: Ch 6 - 确定性流处理
type: concept
layer: meta-source
group: event-driven
status: draft
confidence: ★★★★★
source: Building Event-Driven Microservices Ch 6
last_updated: 2026-06-22
---

# Ch 6 - 确定性流处理

## 一句话

**确定性 = 同一输入流 → 同一输出；非确定性 = 时间/随机数/外部依赖**

## 核心论点

### 1. 三个时间概念

```
Broker Ingestion Time（Broker 摄取时间）：
  - 事件进入 broker 的时间
  - 唯一确定（broker 控制）
  
Consumer Ingestion Time（消费者摄取时间）：
  - 消费者读到事件的时间
  - 因消费者速度而异
  
Event Time / Processing Time：
  - 事件实际发生的时间 vs 处理时间
  - 关键区分：处理可能延迟
```

### 2. 确定性原则

```
确定性流处理：
  - 同一输入流 → 同一输出（多次重放结果一致）
  - 不依赖：时间、随机数、外部 API
  - 可测试、可重放、可恢复
```

**Bellemare 强调**：分布式系统时钟不同步是常态，确定性处理必须基于 event time。

### 3. Watermark（水位线）

```
Watermark = "事件时间 t 之前的数据都已到达"

作用：
  - 处理乱序事件
  - 触发窗口计算
  - 检测数据完整性
```

### 4. 窗口（Window）

```
窗口类型：
  - Tumbling（翻滚）：不重叠、固定大小
  - Sliding（滑动）：重叠、固定步长
  - Session（会话）：基于活动间隔
```

### 5. 处理模式

```
Event Time Processing：
  - 基于事件时间
  - 正确但需要 watermark
  
Processing Time：
  - 基于处理时间
  - 简单但结果依赖处理速度
```

## 升格候选

**★★★★ deterministic-streaming.md**：确定性流处理 + 测试友好 + 重放能力

## 与 cybernetics 对位

- 确定性 = Ch 4 §4.6 可重复性
- Watermark = Ch 7 §7.5 时延补偿
- 窗口 = Ch 4 §4.6 采样周期

## 状态

Ch 6 draft 完成。
