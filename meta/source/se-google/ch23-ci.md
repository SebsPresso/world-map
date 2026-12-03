---
title: Ch 23 - 持续集成
type: concept
layer: meta-source
group: se-google
status: draft
confidence: ★★★★
source: Software Engineering at Google Ch 23
last_updated: 2026-06-22
---

# Ch 23 - 持续集成

## 一句话

**CI = 持续反馈**——快速发现集成问题，避免"集成地狱"。

## 核心论点

### 1. 持续集成的核心

```
原则：
  - 频繁集成（每天多次）
  - 自动化测试
  - 快速反馈（< 10 分钟）
  - 失败立即修复（不掩盖）
  
vs 后期集成：
  - "集成阶段" = 灾难
  - 合并冲突多
  - 难调试
  - 团队冲突
```

### 2. CI 流水线

```
阶段 1：Presubmit（提交前）
  - 静态分析
  - 单元测试
  - 小集成测试
  
阶段 2：Postsubmit（提交后）
  - 中集成测试
  - 大集成测试
  - 性能测试
  
阶段 3：夜间/周
  - 端到端测试
  - 安全扫描
```

### 3. 提交门禁

```
原则：
  - 失败 PR 不能合并
  - 失败主干立即修复（停止新提交）
  - 自动回滚（可疑情况下）
```

### 4. CI vs Build System

```
CI 是"何时运行"，Build System 是"如何运行"
  - CI 决定节奏
  - Build System 决定能力
  - 二者必须配合
```

## 升格候选

**★★★ ci-cd-pipeline.md**：CI 3 阶段流水线 + 提交门禁

## 状态

Ch 23 draft 完成。
