---
title: Ch 1 - Why Event-Driven Microservices
type: concept
layer: meta-source
group: event-driven
status: draft
confidence: ★★★★
source: Building Event-Driven Microservices Ch 1
last_updated: 2026-06-22
---

# Ch 1 - 为什么事件驱动微服务

## 一句话

**事件驱动微服务 = 异步 + 持久化事件 + 单写者 = 真正解耦的微服务架构**

## Bellemare 核心论点

### 1. McLuhan 媒介论

> "The medium is the message."

| 媒介 | 对架构的影响 |
|---|---|
| 数据库 | 单点真理 → 紧耦合 |
| 网络 | 分布式通信 → 解耦可能 |
| 事件流 | 异步 + 持久 → **真正解耦** |

### 2. 事件驱动微服务 = 4 特征

```
特征 1：异步消费/生产（非同步调用）
特征 2：事件持久化（消费后不销毁）
特征 3：小而专（一个 BC 一个服务）
特征 4：自治（独立部署/演化）
```

### 3. Conway 定律与通信结构

**业务通信结构** = 组织结构（团队如何沟通）
**实现通信结构** = 微服务如何通信
**数据通信结构** = 数据如何流动

**关键论断**：BC 应基于**业务需求**对齐，而非技术层（否则形成 cross-cutting 依赖）。

### 4. 异步 vs 同步微服务

| 维度 | 异步（事件驱动）| 同步（REST 调用）|
|---|---|---|
| 耦合 | 松 | 紧 |
| 失败传播 | 局部 | 级联 |
| 性能 | 高（可并行）| 受限（链路）|
| 调试 | 难（无堆栈）| 易（堆栈跟踪）|

## 与 IDDD 的对位

- BC = IDDD Ch 2 限界上下文
- 异步事件 = IDDD Ch 8 领域事件
- 业务对齐 = IDDD Ch 2 子域分类

## 待升格价值

**候选**：**异步 vs 同步微服务决策树**（★★★）

## 状态

Ch 1 draft 完成。
