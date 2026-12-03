---
title: Ch 18 - 构建系统
type: concept
layer: meta-source
group: se-google
status: draft
confidence: ★★★★★
source: Software Engineering at Google Ch 18
last_updated: 2026-06-22
---

# Ch 18 - 构建系统

## 一句话

**构建系统 = 工程的命脉**——它决定开发速度、可靠性和协作模式。

## 核心论点

### 1. 构建系统的 2 个核心属性

```
Fast（快）：
  - 一键构建
  - 增量构建（只重建改动）
  - 远程 cache
  - 远程执行
  
Correct（正确）：
  - 确定性（同一输入 = 同一输出）
  - 沙箱化（无外部依赖）
  - 完整依赖图
```

### 2. Bazel 核心理念

```
任务图（Task Graph）：
  - 自动生成（从 BUILD 文件）
  - 增量构建（只重做改动）
  - 缓存（远程 + 本地）
  - 并行执行

规则（Rules）：
  - 声明式（不是命令式）
  - 可扩展（自定义规则）
  - 语言无关
```

### 3. 远程构建

```
本地构建瓶颈：
  - CPU 限制
  - 网络限制
  - 缓存限制
  
远程构建：
  - 远程 cache（团队共享）
  - 远程执行（大规模并行）
  - 类似 Google 的 Borg
```

### 4. 依赖管理（与 build system 整合）

```
- 依赖图是 build system 的输入
- 锁定文件（lockfile）保证确定性
- 自动检测循环依赖
```

### 5. Build as a Service

```
- 开发者不安装工具链
- CI 服务运行 build
- 远程缓存自动共享
```

## 升格候选

**★★★★ build-system-philosophy.md**：Bazel 的核心理念 + 远程构建

## 状态

Ch 18 draft 完成。
