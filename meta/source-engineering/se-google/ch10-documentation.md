---
title: Ch 10 - 文档
type: concept
layer: meta-source
group: se-google
status: draft
confidence: ★★★★
source: Software Engineering at Google Ch 10
last_updated: 2026-06-22
---

# Ch 10 - 文档

## 一句话

**文档 = 知识的"缓存"**——避免每次都从源代码推理。

## 核心论点

### 1. 文档的层次

```
L1：Reference（参考）
  - API 文档
  - 函数签名
  - 自动生成
  
L2：Tutorial（教程）
  - how-to
  - step-by-step
  - 入门
  
L3：Design（设计）
  - 为什么这么做
  - 架构决策
  - 权衡分析
  
L4：Conceptual（概念）
  - 领域模型
  - 通用语言
  - 抽象理解
```

### 2. 文档的生命周期

```
- 写文档时 = 强迫思考（价值 1）
- 读文档时 = 节省时间（价值 2）
- 更新文档 = 维护（成本）
```

### 3. 好文档的特征

```
- 单一职责（一篇讲一件事）
- 有明确受众（开发者/PM/用户）
- 包含示例
- 解释 why（不是 what）
- 与代码同步（过期文档 = 误导）
```

### 4. Design Docs

```
Google 的设计文档：
  - 提议重要决策
  - 早期反馈
  - 避免后期修改
  - 知识共享

模板：
  - Context（背景）
  - Goals/Non-Goals（目标/非目标）
  - Design（设计）
  - Trade-offs（权衡）
  - Alternatives Considered（替代方案）
```

## 升格候选

**★★★ documentation-strategy.md**：文档层次 + Design Docs 模板

## 状态

Ch 10 draft 完成。
