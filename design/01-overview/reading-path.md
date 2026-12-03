---
title: L2 设计层 阅读路径
type: overview
layer: L2
group: overview
status: mature
confidence: ★★★★★
last_updated: 2026-06-23
related:
  - /design/01-overview/translation/
  - /design/01-overview/index/
---

# L2 设计层 阅读路径

> **L2 是"模型 → 代码"的桥梁**——回答"BC / Aggregate 怎么变成可构建的代码结构"。
> 推荐 5 步走完本层：

## 推荐阅读顺序

### Step 1 · 先看 L2 是什么
- 文档：[L2 入口](/design/01-overview/)
- 核心：理解 L2 = 把 L1 模型翻译为架构与契约的"工程化层"

### Step 2 · 看翻译规则
- 文档：[L1↔L2↔L3 翻译表](/design/01-overview/translation.md)
- 核心：理解三层之间"什么东西对应什么东西"，避免设计无源 / 实现无据

### Step 3 · 选架构风格
- 文档：[02-architecture/](/design/02-architecture/)（按 [风险驱动架构](/design/02-architecture/risk-driven-architecture.md) 选）
- 核心：每个架构风格缓解一种风险，没有"最好"，只有"最匹配"

### Step 4 · 定义边界与契约
- 文档：[03-boundaries/](/design/03-boundaries/)（从 [耦合权衡](/design/03-boundaries/coupling-tradeoff.md) 开始）
- 核心：模块 / 服务之间"怎么说话"——同步 RPC、异步事件、共享内核

### Step 5 · 套用模式 + 看案例
- 文档：[04-patterns/](/design/04-patterns/) → [05-quality/](/design/05-quality/) → [06-cases/](/design/06-cases/)
- 核心：典型场景（CQRS、Saga、Outbox）的成熟解 → 质量属性取舍 → 端到端案例

## 读者画像分流

- **架构师**：3 → 4 → 5（关注选型与权衡）
- **资深开发**：1 → 5 → 4（先看案例，再补理论）
- **新成员**：1 → 2 → 3（理解"为什么这样设计"，再学"怎么设计"）

## 关键洞察

> L2 的核心不是"画架构图"——是**做选型与权衡**——
> 每个决策都对应一个"如果不这样做会怎样"的反面。
> 阅读时重点关注"为什么选 A 不选 B"，不是"A 怎么用"。

## 相关链接

- [L2 Index](/design/index.md)——本层入口
- [L2 翻译表](/design/01-overview/translation.md)——三层对照
- [L1 模型层](/modeling/)——L2 的输入
- [L3 实现层](/implementation/)——L2 的下游
