---
title: Ch 19 - Critique 批评
type: concept
layer: meta-source
group: se-google
status: draft
confidence: ★★★
source: Software Engineering at Google Ch 19
last_updated: 2026-06-22
---

# Ch 19 - Critique 批评

## 一句话

**没有工具是完美的**——Google 反思自己的 CR 工具 Critique 的局限性。

## 核心论点

### 1. Critique 的局限

```
- UI 复杂（功能多但不易用）
- 性能瓶颈（PB 级代码搜索慢）
- 锁定（无法用其他工具）
- 内部实现（不开源）
```

### 2. CR 工具的核心需求

```
- Diff 视图（清晰）
- 评论（行级）
- 通知（实时）
- 集成（CI、搜索、IDE）
- 状态（LGTM / WIP）
```

### 3. 对外部 CR 工具的影响

```
Gerrit / GitHub / GitLab：
  - 各自取舍
  - 没有银弹
  - 关键是流程，不是工具
```

## 升格候选

**价值低**：工具反思，无强烈方法论输出。

## 状态

Ch 19 draft 完成。
