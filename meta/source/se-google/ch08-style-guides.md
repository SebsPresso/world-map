---
title: Ch 8 - 风格指南与规则
type: concept
layer: meta-source
group: se-google
status: draft
confidence: ★★★
source: Software Engineering at Google Ch 8
last_updated: 2026-06-22
---

# Ch 8 - 风格指南与规则

## 一句话

**风格 = 共享规范**——减少决策成本，让代码可被他人理解。

## 核心论点

### 1. 为什么需要风格

```
- 阅读代码 > 写代码
- 风格不一致 = 认知负担
- 共享规范 = 团队语言
```

### 2. 风格 vs 规则

```
风格（Style）：
  - 偏向（preference）："优先用 X"
  - 例：命名规范、注释格式
  
规则（Rule）：
  - 必须（must）："必须用 X"
  - 例：禁止 unsafe、必须写测试
  
工具支持：
  - 风格：lint
  - 规则：CI 检查
```

### 3. 规则的演化

```
规则创建流程：
  1. 提议（RFC）
  2. 讨论
  3. 实验（小范围）
  4. 采纳（写进指南）
  5. 强制（CI）
```

### 4. 例外管理

```
每个规则都有例外：
  - 例外有明确理由
  - 例外可追溯
  - 例外评估是否需要修改规则
```

## 与 L 层对位

- [整洁架构](/l2-design/02-architecture/clean-hexagonal.md)
- [工程规约与命名](/l3-implementation/02-code/convention.md)

## 状态

Ch 8 draft 完成。
