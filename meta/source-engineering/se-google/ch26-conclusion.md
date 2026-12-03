---
title: 总结 - SE@G 完整蒸馏
type: overview
layer: meta-source
group: se-google
status: draft
confidence: ★★★★★
source: Software Engineering at Google Ch 26 (总结)
last_updated: 2026-06-22
---

# 总结 - SE@G 完整蒸馏

## 一句话

**SE@G = 大型软件组织工程化的完整方法论**——它把"编程"上升为"工程"。

## 5 部分核心

```
Part I  Thesis（论题）：
  - SE ≠ Programming
  - 时间 + 规模 + 权衡 = 工程

Part II Culture（文化）：
  - 团队是基础
  - 知识共享是核心
  - 领导是服务
  - 衡量是为了改进

Part III Processes（流程）：
  - 风格 + 规则
  - Code Review = 教学
  - 测试 = 设计
  - 弃用 = 长期主义

Part IV Tools（工具）：
  - 版本控制（monorepo + trunk）
  - 构建系统（Bazel）
  - 静态分析（Tricorder）
  - 大规模变更（渐进）

Part V Conclusion（结论）：
  - 持续集成 + 持续部署
  - CaaS（cattle not pets）
```

## 8 个核心论点

### 1. Hyrum's Law（Ch 1）

```
所有可观察行为都会被依赖
→ API 设计必须考虑"实际行为"
→ 弃用必须有完整周期
```

### 2. Code Review = Knowledge Sharing（Ch 9）

```
CR 不是 QA
CR 是教学 + 心智模型同步
最大价值是知识共享，最小价值是抓 bug
```

### 3. 测试是设计工具（Ch 11-12）

```
先写测试 = 先想清楚 API
测试是文档
测试是回归保护
测试是抓 bug（最少价值）
```

### 4. Deprecation Cycle（Ch 15）

```
标记 → 迁移 → 监控 → 关闭
4 阶段，每个都有明确标准
弃用比删除更困难但必要
```

### 5. Monorepo + Trunk（Ch 16）

```
单仓库 + 单 trunk = 知识共享 + 原子变更
feature flags 替代长分支
适合大型组织
```

### 6. Build System（Ch 18）

```
Fast + Correct
确定性 + 增量 + 远程缓存
Bazel 是 Google 的核心基础设施
```

### 7. Large-Scale Changes（Ch 22）

```
放弃原子性 = 拥抱渐进性
工具支持重构
Library Author 责任
```

### 8. Cattle, not Pets（Ch 25）

```
无状态 + 快速启动 + 可观测
CaaS = 资源调度自动化
对应用提出新约束
```

## 升格候选清单

### 高价值（★★★+）

| 文档 | 来源 | L 层位置 | 价值 |
|---|---|---|---|
| hyrums-law.md | Ch 1 | L2 边界 | ★★★★★ |
| knowledge-sharing-layers.md | Ch 3 | L5 组织 | ★★★★ |
| code-review-purpose.md | Ch 9 | L3 流程 | ★★★★ |
| testing-as-design.md | Ch 11-12 | L3 测试 | ★★★★★ |
| test-doubles-strategy.md | Ch 13 | L3 测试 | ★★★ |
| deprecation-cycle.md | Ch 15 | L2 边界 | ★★★★ |
| monorepo-tradeoff.md | Ch 16 | L5 演化 | ★★★ |
| build-system-philosophy.md | Ch 18 | L3 工具 | ★★★★ |
| large-scale-changes.md | Ch 22 | L5 演化 | ★★★★ |
| cattle-not-pets.md | Ch 25 | L5 演化 | ★★★ |

**预升格**：约 8-10 篇到 L 层。

## 与现有源典的对位

| SE@G | cybernetics | IDDD | Event-Driven |
|---|---|---|---|
| Hyrum 定律 | Ch 4 §4.6 | Ch 13 集成 | Ch 3 Schema 演化 |
| Code Review | Ch 21 多级 | Ch 2 通用语言 | — |
| 测试是设计 | Ch 4 §4.6 | — | Ch 6 确定性 |
| Monorepo | Ch 21 协调 | — | Ch 8 Choreography |
| CaaS | Ch 21 多级 | — | Ch 7 Stateful |
| 大规模变更 | Ch 18 自适应 | — | — |

## 状态

**25 章 draft 全部完成**（部分章节合并）。准备进入一次性升格阶段。
