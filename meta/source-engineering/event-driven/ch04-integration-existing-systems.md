---
title: Ch 4 - 与现有系统集成
type: concept
layer: meta-source
group: event-driven
status: draft
confidence: ★★★★
source: Building Event-Driven Microservices Ch 4
last_updated: 2026-06-22
---

# Ch 4 - 与现有系统集成

## 一句话

**数据解放（Data Liberation）= 把遗留数据库的事件提取出来；CDC = 最干净的解放方式**

## 核心论点

### 1. Data Liberation（数据解放）

```
问题：遗留数据库里的事实如何成为事件流？

方案：
  - Query（批量查询）→ 简单但易错
  - CDC（变更数据捕获）→ 实时但需 DB 支持
  - Dual Write（双写）→ 反模式
```

### 2. CDC 模式

```
Change Data Capture（CDC）：
  - 监听数据库事务日志（binlog/WAL）
  - 把 INSERT/UPDATE/DELETE 转换为事件
  - 发布到事件流
  
工具：
  - Debezium（开源）
  - AWS DMS
  - Oracle GoldenGate
```

**优点**：
- 实时（无延迟）
- 不影响遗留系统（只读）
- 完整捕获（无遗漏）

**缺点**：
- 需要 DB 支持 binlog
- 需要 schema 同步

### 3. Query 模式（4 种）

| 模式 | 适用 | 局限 |
|---|---|---|
| **Bulk Loading** | 一次性迁移 | 不增量 |
| **Incremental Timestamp** | 有时间戳字段 | 依赖时钟 |
| **Autoincrementing ID** | 有自增 ID | 不支持删除 |
| **Custom Querying** | 复杂场景 | 工作量大 |

### 4. 双写反模式

```
反模式：应用同时写 DB + 发事件

问题：
  - 网络分区时不一致
  - 事务边界模糊
  - 难以测试
  
正模式：
  - DB 单写（DB 是 SSOT）
  - CDC 监听 DB → 发事件
  - 应用只关心业务，不关心事件
```

## 升格候选

**★★★ cdc-pattern.md**：CDC 模式 + 与事件流的集成 + 工具对比

## 与现有 L 层对位

- CDC = [聚合 4 规则](/l1-modeling/03-tactical/aggregate-rules-of-thumb.md)：单写者原则
- CDC = [事件分发与一致性](/l3-implementation/02-code/discrete-control.md)：事件来源
- 数据解放 = [架构演进](/themes/architecture-evolution.md)：从单体迁移到事件驱动

## 状态

Ch 4 draft 完成。
