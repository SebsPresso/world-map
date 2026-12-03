---
title: Ch 5 - 事件处理基础
type: concept
layer: meta-source
group: event-driven
status: draft
confidence: ★★★★
source: Building Event-Driven Microservices Ch 5
last_updated: 2026-06-22
---

# Ch 5 - 事件处理基础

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
