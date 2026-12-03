---
title: EDM Ch 5 - 事件处理基础
type: concept
layer: meta
group: event-driven-book
status: draft
confidence: ★★★★
source: Building Event-Driven Microservices Ch 5
last_updated: 2026-06-22
---

# EDM Ch 5 - 事件处理基础

## 一句话

**BPC（Basic Producer/Consumer）= Consume → Process → Produce 三步；流处理 = 在 BPC 上加转换/分支/合并**

## 核心论点

### 1. BPC 3 步

```
输入流 → Consume → Process → Produce → 输出流
```

**关键**：
- Consume：从事件流读
- Process：业务逻辑
- Produce：写到输出流
- 失败：状态保存到 offset，重试或跳过

### 2. 无状态拓扑

```
转换（Transformations）：
  - Stateless：每个事件独立处理
  - 输出 0 个或 1 个事件
  - 不依赖之前的事件

适合：
  - 数据清洗
  - 字段映射
  - 简单计算
```

### 3. 流分支与合并

```
分支（Branch）：
  - 一个流拆为多个
  - 每个下游独立处理

合并（Merge）：
  - 多个流合为一个
  - 用于跨流关联
```

### 4. 重分区（Repartitioning）

```
何时需要：
  - 改变分区数
  - 改变 key
  - 改变 partitioner

原因：
  - 让相同 key 的事件到同一分区
  - 便于后续聚合
```

### 5. 共分区（Copartitioning）

```
原则：
  - 关联的两个流必须共分区
  - 同一 key 在同一分区
  - 才能正确 join
```

**例子**：Order 流 + OrderItem 流都用 orderId 做 key。

## 升格候选

**价值较低**：基础操作，BPC 模式在 IDDD Ch 8 已覆盖。

## 状态

Ch 5 draft 完成。

## 看不见的地方

### 失效模式 1：误用同步处理代替流处理

**症状：用循环处理 Kafka 消息 → 阻塞 → 消费慢 → 积压。根因：未理解流处理 = 异步 + 持续。修复：流处理 = 启动 → 持续消费 → 不退出。**

### 失效模式 2：每事件独立查询 DB

**症状：每事件处理都查数据库 → 数据库成为瓶颈。根因：未物化状态。修复：本地状态物化（参考 Ch 7）。**

### 失效模式 3：单事件 vs 多事件决策错

**症状：用单事件处理需要"上下文"的事件（如 3 笔订单合计）→ 永远只处理一笔。根因：未识别业务需要。修复：上下文需求 → 多事件处理（窗口 / 状态）。**

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-02-emergence-action** | 中 | 流处理 = "涌现作为"的持续版本——不停歇的业务流 |
| **wonder-03-emergence-time** | 中 | 事件 = "时"的离散切片 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **value-stream** | 强 | 流处理 = 价值流的连续处理——不停歇处理每条价值 |

### 与 EDM 其他章对位

Ch 6 确定性流 / Ch 7 状态化流

### 与 IDDD 对位

Ch 8 领域事件 / Ch 14 应用服务

## 状态

**当前状态**：Ch V4 范本升级完成（V2 → V4：补"失效模式"+"相关节点"）。
