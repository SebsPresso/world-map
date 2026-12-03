---
title: Ch 14 - 支撑工具
type: concept
layer: meta-source
group: event-driven
status: draft
confidence: ★★★★
source: Building Event-Driven Microservices Ch 14
last_updated: 2026-06-22
---

# Ch 14 - 支撑工具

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
