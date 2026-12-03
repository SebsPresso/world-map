---
title: Ch 17 - 代码搜索
type: concept
layer: meta-source
group: se-google
status: draft
confidence: ★★★
source: Software Engineering at Google Ch 17
last_updated: 2026-06-22
---

# Ch 17 - 代码搜索

## 一句话

**代码搜索 = 知识的访问**——在 monorepo 中找代码比读文档更快。

## 核心论点

### 1. 为什么代码搜索

```
Monorepo + 数十万工程师 = 必须有强大的搜索

读代码的需求：
  - 看 API 用法
  - 找相似实现
  - 跨项目追踪
  - 重构影响分析
```

### 2. Google 的代码搜索（Cider/CodeSearch）

```
特性：
  - 全仓库搜索（数秒）
  - 支持正则
  - 跨语言
  - 显示 git blame
  - 显示定义跳转
  - 模糊匹配（typo tolerance）
```

### 3. 搜索作为知识传播

```
- 看"如何用 API" → 找 caller
- 看"为什么这么做" → 找 git blame
- 看"何时引入" → 找 commit
- 看"谁维护" → 找 owner
```

### 4. 与文档的关系

```
文档 ≠ 真理源（会过期）
代码 = 真理源（实时）

代码搜索 = 比文档更可靠的"答案来源"
```

## 升格候选

**价值低**：工具/基础设施层面，方法论内容少。

## 状态

Ch 17 draft 完成。
