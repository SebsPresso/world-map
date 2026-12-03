---
title: EDM Ch 6 - 确定性流处理
type: concept
layer: meta
group: event-driven-book
status: draft
confidence: ★★★★★
source: Building Event-Driven Microservices Ch 6
last_updated: 2026-06-22
---

# EDM Ch 6 - 确定性流处理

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

## 看不见的地方

### 失效模式 1：非确定性导致重放结果不一致

**症状：流处理含 Date.now() / Random → 重放结果不同 → 业务错误。根因：处理函数有副作用。修复：所有副作用通过确定性函数表达，或明确标注"非确定性边界"。**

### 失效模式 2：错误处理吃掉失败

**症状：try-catch + log → 失败事件丢失 → 业务状态错。根因：未区分"可恢复"与"不可恢复"错误。修复：可恢复错误重试；不可恢复错误死信队列。**

### 失效模式 3：顺序假设被破坏

**症状：按事件顺序假设处理 → 分区乱序时业务错。根因：未按 Key 分区。修复：必须按 Key 分区（保证同 Key 顺序）。**

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-03-emergence-time** | 强 | 确定性 = "时"的可重现——同一事件序列 → 同一结果 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **quality-assurance** | 强 | 确定性 = 质量保障——重放测试的基础 |

### 与 EDM 其他章对位

Ch 7 状态物化（确定性是状态物化的前提）

### 与 IDDD 对位

无直接对位

## 状态

**当前状态**：Ch V4 范本升级完成（V2 → V4：补"失效模式"+"相关节点"）。
