---
title: EDM Ch 11 - 重量级框架
type: concept
layer: meta
group: event-driven-book
status: draft
confidence: ★★★★
source: Building Event-Driven Microservices Ch 11
last_updated: 2026-06-22
---

# EDM Ch 11 - 重量级框架

## 一句话

**重量级框架（Kafka Streams/Flink/Spark）= 完整流处理引擎；处理复杂流逻辑**

## 核心论点

### 1. 重量级框架特征

```
特征：
  - 自带资源管理（cluster）
  - 状态管理内置
  - 容错/恢复内置
  - 复杂算子（窗口/聚合/join）
  
例子：
  - Kafka Streams（轻量但仍属此范畴）
  - Apache Flink
  - Apache Spark Streaming
  - Google Dataflow（Beam）
```

### 2. 内部结构

```
框架组成：
  - Job Manager：调度
  - Task Manager：执行
  - State Store：状态
  - Changelog：状态备份
```

### 3. 优势

```
- 强大算子（窗口/join/聚合）
- 状态管理自动化
- 容错自动化
- 性能优化（内存/磁盘）
```

### 4. 局限

```
- 资源开销大
- 部署复杂
- 学习曲线陡
- 调试困难
- 与 broker 紧耦合
```

### 5. 适用场景

```
适合：
  - 复杂流处理（多 join/窗口）
  - 大规模数据（GB/TB 级）
  - 低延迟要求（毫秒级）
  - 复杂业务规则
  
不适合：
  - 简单 ETL
  - 小规模服务
  - 快速迭代
```

## 升格候选

**★★★ heavyweight-vs-lightweight.md**：与 Ch 12 轻量级对比的决策矩阵

## 状态

Ch 11 draft 完成。

## 看不见的地方

### 失效模式 1：Kafka Streams 状态丢失

**症状：Streams 应用重启 → 内部状态丢失 → 业务错。根因：未配置 changelog topic。修复：必须配置 changelog topic 持久化状态。**

### 失效模式 2：Flink 状态后端选错

**症状：状态超内存 → RocksDB 配置错误 → 性能灾难。根因：未理解状态后端选型。修复：根据状态大小选（内存 / RocksDB / Filesystem）。**

### 失效模式 3：框架绑定过深

**症状：业务代码与 Kafka Streams API 深度耦合 → 换框架重写。根因：业务逻辑渗透到框架代码。修复：业务逻辑与框架分离（业务层用 POJO，框架做适配）。**

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-02-emergence-action** | 中 | 重量级框架 = "涌现作为"的集中化处理——框架统一管理状态/计算 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **value-stream** | 强 | 重量级框架 = 价值流的高吞吐处理 |

### 与 EDM 其他章对位

Ch 12 轻量级框架对比

### 与 IDDD 对位

无直接对位

## 状态

**当前状态**：Ch V4 范本升级完成（V2 → V4：补"失效模式"+"相关节点"）。
