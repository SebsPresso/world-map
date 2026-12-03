---
title: EDM Ch 14 - 支撑工具
type: concept
layer: meta
group: event-driven-book
status: draft
confidence: ★★★★
source: Building Event-Driven Microservices Ch 14
last_updated: 2026-06-22
---

# EDM Ch 14 - 支撑工具

## 一句话

**事件驱动微服务的 DevOps = 自服务工具 + 监控 + 追踪 + CI/CD**

## 核心论点

### 1. 自服务工具

```
目标：团队自主运维，无需平台团队介入

工具集：
  - 服务创建模板
  - 一键部署
  - 自助扩缩容
  - 自助监控配置
```

### 2. 监控维度

```
事件驱动特有的监控：
  - Consumer Lag（消费滞后）
  - 事件处理速率
  - DLQ 数量
  - Schema 兼容性状态
  - Changelog 大小
```

### 3. 分布式追踪

```
挑战：异步调用无堆栈

方案：
  - Correlation ID（贯穿所有事件）
  - OpenTelemetry
  - 事件元数据（trace_id）
```

### 4. CI/CD 模式

```
流水线：
  - Lint → Test → Build → Schema Check → Deploy
  - Schema 检查是事件驱动特有的步骤
  - 失败回滚（特别是 schema 破坏）
```

### 5. DevOps 文化

```
原则：
  - "You build it, you run it"
  - 团队对生产负责
  - 工具自助化
```

## 升格候选

**★★★ event-observability.md**：事件驱动下的可观测性 + 监控维度

## 与 themes/observability 对位

事件驱动是 observability 的实现路径之一。

## 状态

Ch 14 draft 完成。

## 看不见的地方

### 失效模式 1：监控指标过多无重点

**症状：Prometheus 收集 1000+ 指标 → 噪音 → 真正告警被淹没。根因：未做指标分层。修复：核心指标（RED）≤ 5 个 + 业务指标 ≤ 10 个。**

### 失效模式 2：链路追踪采样率错配

**症状：全量采样 → 存储爆炸 / 采样过低 → 故障无数据。根因：未按业务调整。修复：核心业务全采样 + 一般业务 1% 采样。**

### 失效模式 3：DevOps 工具各自为政

**症状：CI / CD / 监控 / 日志工具不连通 → 故障定位跨工具跳转。根因：未做工具集成。修复：建立统一平台（如 Grafana + Loki + Tempo）。**

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-04-encounter** | 中 | Tooling = "照面"的观测层——系统与人照面 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **feedback-mechanisms** | 强 | Tooling = 反馈机制的物理实现 |
| **metrics-improvement** | 强 | Tooling = 度量改进的基础设施 |

### 与 EDM 其他章对位

贯穿全书的运维支撑

### 与 IDDD 对位

无直接对位

## 状态

**当前状态**：Ch V4 范本升级完成（V2 → V4：补"失效模式"+"相关节点"）。
