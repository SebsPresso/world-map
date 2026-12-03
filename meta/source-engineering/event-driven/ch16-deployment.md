---
title: Ch 16 - 部署
type: concept
layer: meta-source
group: event-driven
status: draft
confidence: ★★★
source: Building Event-Driven Microservices Ch 16
last_updated: 2026-06-22
---

# Ch 16 - 部署事件驱动微服务

## 一句话

**部署挑战 = 多服务 + 异步 + 状态；解决方案 = 容器 + 编排 + 渐进发布**

## 核心论点

### 1. 部署挑战

```
- 服务数量多（几十到几千）
- 独立部署节奏
- 异步通信（无统一部署边界）
- 状态管理（升级不能丢数据）
```

### 2. 容器 + 编排

```
基础：
  - Docker 容器化
  - K8s 编排
  - Helm Chart 标准化
```

### 3. 渐进发布

```
策略：
  - Canary（金丝雀）：小流量验证
  - Blue/Green：双版本切换
  - Rolling：滚动替换
```

### 4. Schema 兼容性部署

```
关键：先升级消费者，再升级生产者（或反向）

因为有兼容性保证：
  - 新消费者用新 schema
  - 旧生产者用旧 schema
  - 双向兼容 = 任意顺序
```

### 5. 回滚策略

```
挑战：事件已发出

方法：
  - 补偿事件
  - Schema 版本管理
  - 流量切换
```

## 升格候选

**价值低**：标准 K8s + CI/CD，工程控制论 L4 已覆盖类似方法。

## 状态

Ch 16 draft 完成。
