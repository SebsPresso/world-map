---
title: 适应性（Adaptation）
type: overview
layer: L5
group: adaptation
status: mature
confidence: ★★★★★
source: 控制论 Ch 18-19 + IDDD Ch 11-14 + SE@G Ch 15/16/22/25 + EDM Ch 17
last_updated: 2026-06-23
related:
  - /evolution/01-overview/
  - /evolution/02-complexity/
  - /evolution/04-organization/learning-org-connections/
  - /worldview/wonder-03-emergence-time/
---

# 适应性（Adaptation）

> **适应性 = 让系统能持续演化、应对未知的未来变化。**
> 本 group 解决 L5 第二问："系统怎么持续适应？怎么保持可演化性？怎么让组织持续学习？"

## 本 group 包含

| 文档 | 核心问题 | V2 节点 |
|---|---|---|
| [Refactor](/evolution/03-adaptation/refactor.md) | 重构的工程纪律？ | B7 演化 |
| [Evolvability](/evolution/03-adaptation/evolvability.md) | 如何度量可演化性？ | B7 演化 |
| [Learning Org](/evolution/03-adaptation/learning-org.md) | 如何建学习型组织？ | B7 演化 |
| [Self-Stabilizing & Adaptive](/evolution/03-adaptation/self-stabilizing-adaptive.md) | 自镇定与自适应的控制论？ | 控制论 Ch 18 |
| [Redundancy & Fault Tolerance](/evolution/03-adaptation/redundancy-fault-tolerance.md) | 冗余与容错的工程实现？ | 控制论 Ch 19 |
| [Cattle Not Pets](/evolution/03-adaptation/cattle-not-pets.md) | Cattle Not Pets 思想？ | SE@G Ch 25 |
| [Large-Scale Changes](/evolution/03-adaptation/large-scale-changes.md) | 大规模变更的工程模板？ | SE@G Ch 22 |
| [Dynamic Programming](/evolution/03-adaptation/dynamic-programming.md) | 动态规划在演化中的应用？ | 控制论 Ch 9 |

## 适应性的 3 个核心

```
适应性 = 3 个核心
  1. 工程活动（Refactor）—— 持续重构，让代码不变成演化的阻力
  2. 架构属性（Evolvability）—— capability（能变）> actuality（实际在变）
  3. 组织能力（Learning Org）—— 闭环学习 + 共享心智 + 系统思考
```

## 阅读顺序

```
refactor (战术工具：如何重构)
    ↓
evolvability (架构目标：什么算可演化)
    ↓
self-stabilizing-adaptive (控制论基础：自适应律)
    ↓
large-scale-changes (SE@G 模板：大规模重构工程实现)
    ↓
redundancy-fault-tolerance (容错基础：演化的物理前提)
    ↓
cattle-not-pets (工程思想：CAS 在工程的体现)
    ↓
learning-org (组织能力：演化的组织前提)
    ↓
dynamic-programming (专项：动态规划在演化路径选择)
```

## 与其他 group 的关系

- **上游**：02-complexity（涌现的现象 → 适应性机制）、L4 运营（反馈驱动适应）
- **下游**：04-organization（适应性如何组织化）
- **横向**：控制论 Ch 18-19 + IDDD Ch 11-14 + SE@G Ch 15/16/22/25 + EDM Ch 17——四源共同构成适应性

## 关键洞察

> **适应性 = 工程活动 × 架构属性 × 组织能力。**
> - 没有持续重构 = 架构僵化
> - 没有可演化性 = 应对未知变化失败
> - 没有学习型组织 = 组织变成演化的阻力
>
> **三件套缺一不可**——只重构不学习 = 团队不知道重构什么；只学习不重构 = 认知无法落地；只重构不设计可演化性 = 重构速度跟不上业务变化。
> **控制论 Ch 18-19 + IDDD Ch 11-14 + SE@G Ch 15/16/22/25 + EDM Ch 17**——四源汇成 B7 演化的工程工具集。

## 相关链接

- [L5 Index](/evolution/01-overview/)——L5 总览
- [L5 Complexity](/evolution/02-complexity/)——涌现的现象
- [L5 Organization](/evolution/04-organization/)——适应性的组织维度
- [[V3 涌现之时] · 演化](/worldview/wonder-03-emergence-time.md)——适应性的元姿态