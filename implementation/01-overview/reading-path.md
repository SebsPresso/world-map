---
title: L3 实现层 阅读路径
type: overview
layer: L3
group: overview
status: mature
confidence: ★★★★★
last_updated: 2026-06-23
related:
  - /implementation/01-overview/translation/
  - /implementation/01-overview/index/
---

# L3 实现层 阅读路径

> **L3 是"设计 → 代码"的落地层**——回答"L2 选定的架构 / 契约 / 模式如何变成可执行的代码"。
> 推荐 5 步走完本层：

## 推荐阅读顺序

### Step 1 · 先看 L3 是什么
- 文档：[L3 入口](/implementation/01-overview/)
- 核心：理解 L3 = 把 L2 设计翻译为可执行 / 可测试 / 可部署的代码

### Step 2 · 看翻译规则
- 文档：[L2↔L3↔L4 翻译表](/implementation/01-overview/translation.md)
- 核心：理解三层之间"什么东西对应什么东西"，让实现有据可循

### Step 3 · 学代码组织与规范
- 文档：[02-code/](/implementation/02-code/)（从 [包结构](/implementation/02-code/package-structure.md) 开始）
- 核心：代码如何组织、错误如何处理、命名如何规范——落地的"骨架"

### Step 4 · 学测试策略
- 文档：[03-testing/](/implementation/03-testing/)（从 [测试金字塔](/implementation/03-testing/test-pyramid.md) 开始）
- 核心：什么测、怎么测、测多少——DDD 强调"测试即设计"

### Step 5 · 学部署与可观测性
- 文档：[04-deployment/](/implementation/04-deployment/) → [05-observability/](/implementation/05-observability/) → [06-cases/](/implementation/06-cases/)
- 核心：CI/CD、数据库迁移、环境配置——到可观测性——到端到端案例

## 读者画像分流

- **应用开发者**：3 → 4 → 5（关注落地）
- **架构师 / Tech Lead**：1 → 2 → 5（先看全景，再看案例）
- **新成员**：1 → 5 → 3 → 4（看案例建立直觉，再补细节）

## 关键洞察

> L3 的核心不是"写代码"——是**"让设计意图在代码里可见"**——
> - Saga 模式 → 应该能在代码里找到 Saga Orchestrator 类
> - 聚合一致性 → 应该能在 Repository 实现里找到事务边界
> - 事件驱动 → 应该能在代码里找到 Outbox Table
> **代码即文档**——但前提是它要"诚实地"反映设计。

## 相关链接

- [L3 Index](/implementation/index.md)——本层入口
- [L3 翻译表](/implementation/01-overview/translation.md)——三层对照
- [L2 设计层](/design/)——L3 的输入
- [L4 运营层](/operation/)——L3 的下游
