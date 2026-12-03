---
title: Ch 11 - 重量级框架
type: concept
layer: meta-source
group: event-driven
status: draft
confidence: ★★★★
source: Building Event-Driven Microservices Ch 11
last_updated: 2026-06-22
---

# Ch 11 - 重量级框架微服务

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
