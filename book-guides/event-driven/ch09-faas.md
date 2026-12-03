---
title: EDM Ch 9 - FaaS 微服务
type: concept
layer: meta
group: event-driven-book
status: draft
confidence: ★★★
source: Building Event-Driven Microservices Ch 9
last_updated: 2026-06-22
---

# EDM Ch 9 - FaaS 微服务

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

## 看不见的地方

### 失效模式 1：冷启动延迟被低估

**症状：FaaS 冷启动 1-5 秒 → 用户首次请求超时。根因：未测试冷启动。修复：预热 + provisioned concurrency。**

### 失效模式 2：状态强行放进 FaaS

**症状：Lambda 里放内存状态 → 实例重启状态丢。根因：FaaS 是无状态设计。修复：状态外置（Redis / DynamoDB）。**

### 失效模式 3：FaaS 滥用导致成本失控

**症状：每事件一个 Lambda → 100万次/月调用 → 账单爆炸。根因：未评估 FaaS 单位成本。修复：低频长任务用 FaaS，高频短任务用长驻服务。**

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-04-encounter** | 中 | FaaS = "照面"的瞬态版本——按需照面事件 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **value-stream** | 中 | FaaS = 价值流的弹性节点——按负载伸缩 |

### 与 EDM 其他章对位

Ch 11/12 框架对比（FaaS vs 框架）

### 与 IDDD 对位

Ch 14 应用服务（FaaS 是应用服务的一种部署形式）

## 状态

**当前状态**：Ch V4 范本升级完成（V2 → V4：补"失效模式"+"相关节点"）。
