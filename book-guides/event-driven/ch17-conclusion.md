---
title: EDM Ch 17 - 总结
type: concept
layer: meta
group: event-driven-book
status: draft
confidence: ★★★★
source: Building Event-Driven Microservices Ch 17
last_updated: 2026-06-22
---

# EDM Ch 17 - 总结

## 一句话

**事件驱动微服务 = 业务通信结构 + 实现通信结构 + 数据通信结构 的统一**

## 核心论点

### 1. 三层通信结构回顾

```
业务通信结构 = 组织如何沟通（团队 → 边界）
实现通信结构 = 服务如何通信（API + 事件）
数据通信结构 = 数据如何流动（事件流 = SSOT）
```

### 2. 核心模式

```
- 异步 + 持久事件
- Single Writer
- Schema 演化
- 状态物化 + Changelog
- Choreography + Orchestration
- Saga
- 混合架构
```

### 3. 实施建议

```
1. 从小开始：先 1-2 个 BC
2. 业务对齐：BC 按业务而非技术
3. Schema First：先定义再实现
4. 单写者：明确所有权
5. 监控先行：consumer lag + 追踪
6. 自动化：CI/CD + 自服务工具
```

### 4. 与 world-map 的关系

**Bellemare 的核心贡献**：
- 把 IDDD 的"事件"概念落实到"事件流 + Broker + 状态物化"的工程基础设施
- 提供 Schema 演化、确定性流、Choreography 等可执行模式
- 与 cybernetics Ch 4-21 的"信息流"理论有强对位

**在 L 层的位置**：
- 主要升格到 L3（实现层）和 L4（运营层）
- 少量到 L1（事件结构）和 L2（工作流）

## 最终升格候选清单

基于 17 章精读，确认升格候选：

| 优先级 | 文档 | 来源 | L 层位置 |
|---|---|---|---|
| ★★★★★ | event-structure-types.md | Ch 2 | L1/L3 |
| ★★★★★ | single-writer-principle.md | Ch 2 | L1 |
| ★★★★ | schema-evolution-rules.md | Ch 3 | L3 |
| ★★★★ | cdc-pattern.md | Ch 4 | L3 |
| ★★★★ | deterministic-streaming.md | Ch 6 | L3 |
| ★★★★ | state-materialization.md | Ch 7 | L3 |
| ★★★★ | event-driven-workflow.md | Ch 8 | L2 |
| ★★★ | heavyweight-vs-lightweight.md | Ch 11+12 | L3 |
| ★★★ | event-request-response-hybrid.md | Ch 13 | L2 |
| ★★★ | event-observability.md | Ch 14 | L4 |
| ★★★ | event-testing-strategy.md | Ch 15 | L4 |

**预升格**：约 8-10 篇到 L 层。

## 状态

17 章 draft 全部完成。准备进入一次性升格阶段。

## 看不见的地方

### 失效模式 1：把事件驱动当万能解

**症状：所有系统都改事件驱动 → 复杂度爆炸。根因：未判断适用场景。修复：参考 Ch 1 何时用/不用 + Ch 2 微服务税评估。**

### 失效模式 2：忽略事件驱动的心智负担

**症状：团队难以 debug 异步 → 生产力下降。根因：分布式调试未培训。修复：投资可观测性 + 培训 + 工具链。**

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-01-emergence-vision** | 强 | 事件驱动架构 = "涌现视域"的工程实现——事件流是涌现的整体 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **value-stream** | 强 | 事件驱动 = 价值流的自然形式 |
| **change-management** | 中 | 事件驱动架构是变更管理的一种范式 |

### 与 EDM 其他章对位

整本书的总结

### 与 IDDD 对位

贯穿 IDDD 全书（DDD 提供内容，事件驱动提供形式）

## 状态

**当前状态**：Ch V4 范本升级完成（V2 → V4：补"失效模式"+"相关节点"）。
