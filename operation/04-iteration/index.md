---
title: 迭代（Iteration）
type: overview
layer: L4
group: iteration
status: mature
confidence: ★★★★☆
source: 持续交付经典 + DDD Refactoring + 技术债管理
last_updated: 2026-06-23
related:
  - /operation/03-feedback/
  - /evolution/03-adaptation/
  - /implementation/04-deployment/
---

# 迭代（Iteration）

> **迭代 = 把反馈变成代码 + 部署 + 验证的周期**。本 group 解决 L4 第三问："改的优先级 + 节奏 + 风险怎么管？"

## 本 group 包含

| 文档 | 核心问题 | V2 节点 |
|---|---|---|
| [Data-Driven](/operation/04-iteration/data-driven.md) | 如何数据驱动决策？ | B6 权衡 |
| [Release](/operation/04-iteration/release.md) | 发布节奏如何设计？ | V2 B5 演化 |
| [Tech Debt](/operation/04-iteration/tech-debt.md) | 技术债如何管理？ | 控制论 §1 + V2 B5 |

## 迭代的 3 个核心

```
迭代 = 3 个核心
  1. 节奏（多快发布？）  — Release Train / 金丝雀 / 灰度
  2. 决策（先做什么？）  — 数据 / 反馈 / 战略对齐
  3. 风险（怎么不烂？）  — 蓝绿 / 回滚 / 监控
```

## 阅读顺序

```
data-driven (数据驱动决策)
    ↓
release (发布节奏)
    ↓
tech-debt (技术债管理)
```

## 与其他 group 的关系

- **上游**：03-feedback（反馈 → 决策）
- **下游**：L5-evolution（迭代 → 演化）

## 关键洞察

> 迭代的核心不是"快"——是**"可逆 + 可学习"**——
> - 每次发布可回滚 → 团队敢尝试
> - 每次发布有数据 → 团队敢决策
> - 每次发布有学习 → 团队敢试新方向
> **迭代速度 = 决策质量 × 回滚能力**。

## 相关链接

- [L4 Feedback](/operation/03-feedback/)——迭代的输入
- [L3 Deployment](/implementation/04-deployment/)——迭代的工程面
- [L5 Evolution](/evolution/)——演化的更高层视角
- [[V3 涌现之时] · 演化](/worldview/wonder-02-emergence-action.md)——迭代是演化的单元
