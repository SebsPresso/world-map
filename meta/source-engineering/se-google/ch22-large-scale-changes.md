---
title: Ch 22 - Large-Scale Changes
type: concept
layer: meta-source
group: se-google
status: draft
confidence: ★★★★
source: Software Engineering at Google Ch 22
last_updated: 2026-06-22
---

# Ch 22 - Large-Scale Changes

## 一句话

**大规模变更 = 放弃原子性，拥抱渐进性**——百万行代码无法一次提交。

## 核心论点

### 1. 原子性变更的局限

```
"我能可靠地一次提交多少文件？"

随着代码库增长：
  - 数字反而下降（不是上升）
  - 测试太慢
  - Review 太难
  - 合并冲突多
```

### 2. 渐进式重构（不是原子性）

```
原则：
  - 每次提交小而可合并
  - 持续演进
  - 不破坏现有功能
  
工具：
  - Refactoring scanner（自动找改动点）
  - Mass-rename tool（批量重命名）
  - Compat shim（兼容性垫片）
```

### 3. Library Author 的责任

```
拥有 API = 负责演进
  - 不破坏用户
  - 提供迁移路径
  - 弃用周期
  
工具：
  - Auto-generated migration guide
  - Compile-time warnings
  - Refactoring hints in IDE
```

### 4. 4 类大规模变更

```
1. 语言级（如 C++11 → C++17）
2. API 重命名
3. 库升级（如 Guava 版本）
4. 架构迁移（如新 RPC 框架）
```

## 升格候选

**★★★★ large-scale-changes.md**：渐进式重构 + Library Author 责任

## 状态

Ch 22 draft 完成。
