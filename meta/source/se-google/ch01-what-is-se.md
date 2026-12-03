---
title: Ch 1 - 什么是软件工程
type: concept
layer: meta-source
group: se-google
status: draft
confidence: ★★★★★
source: Software Engineering at Google Ch 1
last_updated: 2026-06-22
---

# Ch 1 - 什么是软件工程

## 一句话

**Software Engineering = Programming integrated over time**——时间维度上的工程化。

## 核心论点

### 1. 编程 vs 软件工程

> "Software engineering is programming integrated over time."

**3 个核心差异**：
- **时间**：代码会演化、依赖会变、需求会改
- **规模**：代码库大 + 团队大 = 单个工程师无法掌握全貌
- **权衡**：复杂决策 + 高风险后果 + 不精确估计

### 2. 代码生命周期

```
代码寿命范围：几分钟到几十年（差 100,000 倍）

短寿命代码：
  - 一次性脚本
  - 实验代码
  - 不需要适配新环境

长寿命代码：
  - 核心服务
  - 库
  - API
  - 需要适配：库版本、OS、硬件、语言
```

### 3. Hyrum's Law

> "With a sufficient number of users of an API, it does not matter what you promise in the contract: all observable behaviors of your system will be depended on by somebody."

**意义**：
- API 的"实际行为"包含所有可观察行为
- 文档说的 ≠ 实际依赖的
- 改变 API = 破坏依赖者
- 弃用是必须的（不是选项）

**对位**：cybernetics Ch 4 §4.6 不变量边界——Hyrum 定律就是"实际不变量"的发现。

### 4. 软件工程的可持续性

```
可持续性 = 长期可维护性 + 长期可演化性

关键决策：
  - 短期优化 vs 长期可读性
  - 临时方案 vs 通用方案
  - 个人偏好 vs 团队规范
```

## 升格候选

**★★★★★ hyrums-law.md**：Hyrum 定律 + API 设计与弃用原则

## 状态

Ch 1 draft 完成。
