---
title: Ch 16 - 版本控制与分支管理
type: concept
layer: meta-source
group: se-google
status: draft
confidence: ★★★★
source: Software Engineering at Google Ch 16
last_updated: 2026-06-22
---

# Ch 16 - 版本控制与分支管理

## 一句话

**Trunk-Based Development** = 单 trunk + 短分支 + 持续集成 = 可扩展的开发模式。

## 核心论点

### 1. Monorepo vs Multi-repo

| 维度 | Monorepo | Multi-repo |
|---|---|---|
| 工具链 | 统一（Bazel）| 各自 |
| 跨项目变更 | 原子性 | 困难 |
| 知识共享 | 容易 | 难 |
| 仓库大小 | PB 级 | 各 GB 级 |
| 适合 | 大型组织 | 小型团队 |
| 例子 | Google, Meta | 多数开源 |

### 2. Source of Truth

```
Monorepo = 唯一的真相源
  - 代码不会"散落"在多个仓库
  - 搜索 = 一次查询全部
  - 重构 = 一次提交完成
```

### 3. Trunk-Based Development

```
原则：
  - 单一主干（trunk）
  - 短分支（< 1 天）
  - 提交前测试
  - 持续集成

vs Git Flow：
  - 多分支（develop / feature / release）
  - 合并冲突多
  - 集成延迟
```

### 4. Feature Flags

```
不用分支隔离未完成功能
  - 代码合并到 trunk
  - 用 flag 控制可见性
  - 测试 = 在测试环境开启
  - 灰度 = 部分生产开启
  
优势：
  - 避免合并地狱
  - 长期分支不复用
  - 持续集成
```

### 5. 大规模 monorepo 挑战

```
- 仓库大小（PB 级历史）
- 工具链必须自研（Bazel）
- 团队自治与全局治理的平衡
- 性能（IDE、搜索、build）
```

## 升格候选

**★★★ monorepo-tradeoff.md**：Monorepo vs Multi-repo 决策

## 状态

Ch 16 draft 完成。
