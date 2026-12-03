---
title: Ch 9 - FaaS 微服务
type: concept
layer: meta-source
group: event-driven
status: draft
confidence: ★★★
source: Building Event-Driven Microservices Ch 9
last_updated: 2026-06-22
---

# Ch 9 - FaaS 微服务

## 一句话

**FaaS（Function-as-a-Service）= Serverless；事件驱动是其天然场景；边界严格遵守 BC**

## 核心论点

### 1. FaaS 特征

```
特征：
  - 按调用计费（无 idle 成本）
  - 自动扩缩容
  - 无服务器管理
  - 短生命周期（秒级）
  
限制：
  - 启动延迟（冷启动）
  - 资源限制（CPU/内存/时间）
  - 状态管理困难
```

### 2. FaaS 设计原则

```
1. 严格 BC 边界
   - 每个 FaaS 函数对应一个 BC
   - 数据存储私有
   
2. 处理完才提交 offset
   - 失败可重试
   - 不提交 = 不算成功
   
3. 函数越小越好
   - 单一职责
   - 易测试
```

### 3. 何时用 FaaS

```
适合：
  - 突发流量（自动扩缩）
  - 简单业务逻辑（CRUD）
  - 事件处理（短任务）
  - 定时任务
  
不适合：
  - 长时任务（>15 分钟）
  - 大状态（>几 GB）
  - 复杂业务逻辑
```

### 4. 状态管理

```
问题：FaaS 无状态
方案：
  - 用外部状态存储（Redis/RDB）
  - 物化状态从事件流
  - 短任务（无状态需求）
```

## 升格候选

**★★★ faas-event-pattern.md**：FaaS 适用场景 + 边界原则 + 状态管理

## 状态

Ch 9 draft 完成。
