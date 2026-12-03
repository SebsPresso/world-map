---
title: Ch 7 - 状态流处理
type: concept
layer: meta-source
group: event-driven
status: draft
confidence: ★★★★★
source: Building Event-Driven Microservices Ch 7
last_updated: 2026-06-22
---

# Ch 7 - 状态流处理

## 一句话

**状态 = 物化事件流；状态存储 = 本地 RocksDB vs 外部 DB；Changelog = 状态重建**

## 核心论点

### 1. 关键区分

```
Materialized State（物化状态）：
  - 事件流的投影
  - 派生数据
  
State Store（状态存储）：
  - 微服务的可变状态
  - 业务逻辑依赖
```

**类比**：Materialized State 是"报表"，State Store 是"工作台"。

### 2. 内部 vs 外部状态存储

| 维度 | Internal | External |
|---|---|---|
| 位置 | 同一容器 | 独立服务 |
| 性能 | 高（本地）| 中（网络）|
| 共享 | 不可 | 可 |
| 重启 | 重建 | 直接读 |
| 例子 | RocksDB | PostgreSQL |

### 3. Changelog（变更日志）

```
作用：
  - 状态变更的不可变日志
  - 持久化到 broker
  - 服务重启时从 changelog 重建状态
  - 避免重放整个输入流
  
存储优化：changelog 可压缩（只保留最新 key/value）
```

### 4. Global State（全局状态）

```
特点：
  - 每个实例都有完整副本
  - 适合小、常用、少变的数据
  - 不适合驱动业务逻辑（会产生重复输出）
  - 用于维度表（dimension table）
```

### 5. 状态重建（Rebuild）

```
场景：服务失败/分区再平衡

步骤：
  1. 新实例启动
  2. 从 broker 读 changelog
  3. 重建 state store
  4. 从最近 offset 继续消费输入流
```

## 升格候选

**★★★★ state-materialization.md**：状态物化 + 内部/外部决策 + Changelog 模式

## 与 cybernetics 对位

- 物化状态 = Ch 7 §7.5 非线性系统状态
- Changelog = Ch 15 测量历史
- 状态重建 = Ch 4 §4.6 重置到稳定状态

## 状态

Ch 7 draft 完成。
