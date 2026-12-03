---
title: IDDD Ch 1 - DDD 入门与价值评估
type: concept
layer: meta
group: iddd-book
status: draft
confidence: ★★★★
source: Implementing Domain-Driven Design Ch 1
last_updated: 2026-06-22
related: /distillation/源典精读/海德格尔/worldview
---

# IDDD Ch 1 - DDD 入门与价值评估

## 一句话

**DDD 不是流程，是思维方式**——它把"业务语言"放在代码的核心，让软件模型与业务模型同构。

## Vernon 原话核心

> Vernon Ch 1 引言：
> "Design is not just what it looks like and feels like. Design is how it works. —Steve Jobs"

> Vernon Ch 1：
> "Delivering software with few defects is obviously good. Still, we can reach higher for a well-designed software model that **explicitly reflects the intended business objective**."

> Vernon Ch 1：
> "DDD gives you both the **strategic and tactical modeling tools** necessary to design high-quality software that meets core business objectives."

## 核心论点

### 1. DDD 适用条件

**Can I DDD?** Vernon 列了 6 个前提：

| 前提 | 含义 |
|---|---|
| **Passion** | 对创造优秀软件有热情 |
| **Eagerness to learn** | 渴望学习，承认需要改善 |
| **Aptitude for patterns** | 能理解并正确应用软件模式 |
| **Skill with agile** | 用敏捷方法探索设计替代方案 |
| **Courage** | 挑战传统智慧 |
| **Tenacity** | 坚持达成目标 |

**控制论对位**：这些是"人的传递函数"——DDD 项目的成功高度依赖人的能力。**反模式**：把 DDD 强加给不愿意学习的人。

### 2. 战略 vs 战术

Vernon 明确区分：

```
战略设计（Strategic Design）：
  - 限界上下文、上下文映射
  - 子域分类
  - 关注点：业务边界
  
战术设计（Tactical Design）：
  - 实体、值对象、聚合、领域服务、领域事件
  - 关注点：代码模式
```

**控制论对位**：
- 战略 = 系统分解（哪几个被控对象、如何耦合）
- 战术 = 每个被控对象的内部建模（控制律的具体形式）

### 3. 贫血模型（Anemic Domain Model）

Fowler 提出的反模式，Vernon 强调要避免：

```
贫血模型症状：
  - 实体只有 getter/setter
  - 业务逻辑在 Service 层
  - 实体像"数据结构"而非"对象"

正确做法：
  - 业务行为放在实体/值对象上
  - Service 只编排跨实体的操作
  - Tell-Don't-Ask（Ch 10 会深入）
```

**控制论对位**：贫血模型 = 把"控制律"和"被控对象"分离，导致控制律无法适应被控对象的变化。

### 4. 通用语言（Ubiquitous Language）

Vernon 强调的"贯穿全队的语言"：

```
通用语言的要求：
  - 开发者 + 业务专家共同维护
  - 用在：代码、文档、对话
  - 每个 BC 有自己的通用语言
```

**控制论对位**：通用语言 = "被控对象 + 控制律"的**共同语义**。如果开发者用 A 词，业务专家用 B 词，控制律就和被控对象对不上。

### 5. DDD 价值评估（Score your project）

Vernon 给出 4 个问题评估项目是否值得 DDD：

| 问题 | 是 → DDD 价值高 |
|---|---|
| 业务模型复杂吗？| ✓ |
| 团队能持续学习吗？| ✓ |
| 业务有清晰的子域划分吗？| ✓ |
| 系统需要长期演化吗？| ✓ |

**反信号**（不一定要 DDD）：
- CRUD 应用
- 一次性项目
- 团队小（< 5 人）+ 业务简单

## 业务实践

### 实战 1：识别 DDD 适用场景

```
问题：接到新项目，要不要用 DDD？

评估：
  1. 业务复杂度？
     高（涉及多子域、多角色）→ 倾向 DDD
     低（单一流程）→ 倾向简单设计
  2. 团队能力？
     有学习意愿 → 倾向 DDD
     抗拒新概念 → 谨慎
  3. 项目周期？
     长期（> 1 年）→ 倾向 DDD
     短期（< 3 月）→ 谨慎
  4. 业务稳定性？
     业务在演化 → 倾向 DDD
     业务固定 → 简单设计
```

### 实战 2：避免贫血模型

```
症状检查：
  □ 实体只有 getter/setter？
  □ 业务逻辑在 Service 层？
  □ 单元测试只测 getter/setter？

修复：
  1. 把行为从 Service 移到实体
  2. 实体 = 行为 + 状态
  3. Service 只做跨实体的编排
```

## 性能指标

| 指标 | 衡量 |
|---|---|
| **业务语言覆盖率** | 多少代码命名直接用业务术语 |
| **跨团队对话一致性** | 开发者 + 业务专家用同一套词 |
| **新成员上手时间** | 多久能理解业务模型 |
| **业务变更响应时间** | 业务变化到代码实现的周期 |

## 边界判断

**何时用 DDD**：
- 业务复杂（多子域、多角色）
- 长期演化项目
- 团队愿意学习

**何时不用 DDD**：
- 简单 CRUD
- 一次性脚本
- 团队抗拒学习
- 业务完全固定

**关键判断**：DDD 是**必要条件**而非**充分条件**——用 DDD 不一定成功，不用 DDD 不一定失败。

## 与现有 L 层的关系

| L 层位置 | 关系 |
|---|---|
| modeling/01-overview/ | Ch 1 是 L1 概览的扩展 |
| modeling/05-tools/event-storming.md | Ubiquitous Language 工具 |
| themes/architecture-evolution.md | DDD 是架构演进的一种方式 |

## 待升格

**Ch 1 本身没有强升格需求**（讲 DDD 整体价值）。但 Ch 1 的几个论点是**其他章的背景**：
- 战略 vs 战术 → L1 概览可补
- 贫血模型 → modeling/03-tactical/anti-pattern-anemic-model.md（新增）
- DDD 适用评估 → modeling/01-overview/when-to-use-ddd.md（新增）

## 状态

**当前状态**：Ch 1 draft 已完成。
**下一步**：Ch 2 + Ch 3 精读。

**注意**：本稿是 AI 工作台（meta/source-engineering/iddd/），不入 wiki 展示。

## 看不见的地方

### 失效模式 1：把 DDD 等同于"技术框架"

**症状：引入 Axon / EventStorming 就以为在做 DDD。根因：忽略 DDD 是"协作方法论"非"技术栈"。修复：DDD 的核心是"业务 + 技术团队对话"，技术框架只是辅助。**

### 失效模式 2：跳过战略设计直接做战术

**症状：上来就设计实体、值对象、聚合 → BC 边界错误 → 后期重构。根因：未做"域、子域、限界上下文"战略划分。修复：先战略后战术，先 BC 边界后实体设计。**

### 失效模式 3：业务专家缺席

**症状：开发闭门造车设计领域模型 → 模型脱离业务。根因：业务专家被当作"需求提供方"而非"建模合作方"。修复：业务专家全程参与 EventStorming / 建模工作坊。**

### 失效模式 4：过度建模

**症状：CRUD 业务也用聚合根 + 领域事件 → 复杂度爆炸。根因：DDD 不是"处处适用"，核心域才需要 DDD。修复：判断子域类型（核心/支撑/通用），只在核心域用 DDD 全套。**

### 失效模式 5：团队不学习通用语言

**症状：代码命名（OrderVO）与业务语言（订单）不一致 → 沟通鸿沟。根因：通用语言停留在文档，未在代码中强制。修复：代码命名严格用业务术语，CR 时审查命名。**

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-01-emergence-vision** | 强 | DDD 战略设计 = "涌现视域"——业务空间是涌现的整体 |
| **wonder-02-emergence-action** | 中 | DDD 战术设计 = "涌现作为"——实体/值对象/服务是作为单位 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **value-stream** | 中 | 通用语言 = 价值流语言——团队对齐语言 = 减少沟通成本 |

### 与 IDDD 其他章对位

Ch 2-3 战略设计 / Ch 4-14 战术设计

### 与 EDM 对位

无直接对位（DDD 是事件的内容来源，EDM 是事件的基础设施）

## 状态

**当前状态**：Ch V4 范本升级完成（V2 → V4：补"失效模式"+"相关节点"）。
