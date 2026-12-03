---
title: Ch 12 - 轻量级框架微服务
type: concept
layer: meta-source
group: event-driven
status: draft
confidence: ★★★★
source: Building Event-Driven Microservices Ch 12
last_updated: 2026-06-22
---

# Ch 12 - 轻量级框架微服务

## 一句话

**轻量级框架 = 把状态管理交给 broker + CMS；无独立 cluster**

## 核心论点

### 1. 轻量级特征

```
特征：
  - 无独立 cluster
  - 状态管理靠 broker（changelog）
  - 扩缩容靠 CMS（K8s）
  - 框架只负责业务逻辑
  
例子：
  - BPC（Ch 10）
  - 简单流处理库
```

### 2. 与重量级对比

| 维度 | 重量级 | 轻量级 |
|---|---|---|
| Cluster | 独立 | 无 |
| 状态 | 框架内置 | broker |
| 扩缩容 | 框架 | CMS |
| 复杂度 | 高 | 低 |
| 算子能力 | 强 | 中 |

### 3. 优势

```
- 简单（少一个组件）
- 与 K8s 集成好
- 调试容易（普通应用）
- 启动快
```

### 4. 局限

```
- 算子能力受限
- 状态管理需自己实现 changelog
- 性能可能不如重量级
```

### 5. 决策矩阵

```
简单转换 + 无状态 → 轻量级
复杂聚合 + 状态 → 重量级
两者都可 → 团队熟悉度 + 运维成本
```

## 升格候选

**★★★ heavyweight-vs-lightweight.md**：与 Ch 11 合并升格

## 状态

Ch 12 draft 完成。
