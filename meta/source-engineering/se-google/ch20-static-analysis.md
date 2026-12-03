---
title: Ch 20 - 静态分析
type: concept
layer: meta-source
group: se-google
status: draft
confidence: ★★★
source: Software Engineering at Google Ch 20
last_updated: 2026-06-22
---

# Ch 20 - 静态分析

## 一句话

**静态分析 = 自动化的规则**——把人工 review 标准化、规模化。

## 核心论点

### 1. 静态分析的层次

```
L1：Lint（语法 + 风格）
  - 风格违规
  - 明显错误
  - 工具：ESLint, Pylint
  
L2：类型检查（Type Check）
  - 类型错误
  - 接口违规
  - 工具：TypeScript, mypy
  
L3：Bug 模式检测
  - 常见 bug 模式
  - 性能问题
  - 安全漏洞
  - 工具：Error Prone, SpotBugs
  
L4：架构检查
  - 模块依赖
  - 循环引用
  - 接口一致
  - 自研工具
```

### 2. Tricorder（Google 的静态分析平台）

```
功能：
  - 自动运行所有静态分析
  - 提交前 + 提交后
  - 自动修复（auto-fix）
  - 结果汇总到 review 工具
  
效果：
  - 减少 review 工作量
  - 强制执行规则
  - 知识共享（发现的问题 → 共享给所有人）
```

### 3. 规则的生命周期

```
1. 提议（提议分析规则）
2. 实验（小范围）
3. 警告（warn 而非 error）
4. 强制（error）
5. 删除（不再需要时）
```

## 升格候选

**★★★ static-analysis-strategy.md**：静态分析 4 层 + Tricorder 模式

## 状态

Ch 20 draft 完成。
