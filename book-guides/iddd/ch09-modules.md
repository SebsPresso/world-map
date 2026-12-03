---
title: IDDD Ch 9 - 模块
type: concept
layer: meta
group: iddd-book
status: draft
confidence: ★★★★
source: Implementing Domain-Driven Design Ch 9
last_updated: 2026-06-22
related:
  - /implementation/02-code/package-structure
  - /design/02-architecture/views-and-decisions
---

# IDDD Ch 9 - 模块

## 一句话

**模块 = 命名容器（高内聚低耦合）**——用 Ubiquitous Language 命名，是 DDD 模型的一等公民。

## Vernon 原话核心

> Vernon Ch 9 引言：
> "The secret of all victory lies in the organization of the non-obvious. —Marcus Aurelius"

> Vernon Ch 9：
> "Modules in your model serve as **named containers for domain object classes that are highly cohesive** with one another. The goal should be low coupling between the classes that are in different Modules."

> Vernon Ch 9 引自 Evans：
> "Give Modules names that become part of the **Ubiquitous Language**. Modules and their names should reflect insight into the domain."

## 核心论点

### 1. 模块的 4 条设计规则

Vernon 直接引用 Evans 列出 4 条规则：

```
规则 1：Modules are first-class citizens of the model
  - 模块是模型的一等公民
  - 命名应认真对待
  - 必要时重命名（不将就旧名）
  
规则 2：Strive for low coupling between modules
  - 不同模块的类应松耦合
  - 通过接口交互
  
规则 3：Strive for high cohesion within modules
  - 模块内的类应高内聚
  - 同一概念的不同方面
  
规则 4：Module names reflect insight into the domain
  - 用 Ubiquitous Language 命名
  - 不是技术性命名（"services", "utils"）
```

### 2. 传统模块 vs 部署模块

Vernon 区分两种模块：

| 类型 | 含义 | 例子 |
|---|---|---|
| **传统模块** | 代码层命名空间 | Java package / C# namespace |
| **部署模块** | 独立部署单元 | 微服务、jar、dll |

**关系**：
- 传统模块是"代码内"组织
- 部署模块是"运行时"组织
- 一个部署模块 = 多个传统模块
- 一个 BC = 一个部署模块

### 3. 何时用 Module vs Bounded Context

```
用 Module（不升级到 BC）：
  - 内部代码组织
  - 团队 < 5 人
  - 模型简单
  
用 Bounded Context（升级到独立 BC）：
  - 业务独立演化
  - 团队独立
  - 部署独立
  - 跨团队协作
```

### 4. 反对"机械式模块"

Vernon 警告：

```
反模式：按技术层分模块
  - entities/ values/ services/ events/  ❌
  - 这种分法没有业务意义
  
正确：按业务能力分模块
  - orders/ shipping/ billing/  ✓
  - 每个模块是业务的某个方面
```

**Vernon 原话**：
> "Designing Modules **mechanically** actually **stifles modeling creativity**."

## 业务实践

### 实战 1：模块命名

```
步骤：
  1. 列出业务的子域
  2. 每个子域 = 一个模块
  3. 用 Ubiquitous Language 命名
  4. 必要时重命名（不将就）

例：
  ✓ ordermanagement
  ✓ shippinglogistics
  ✓ billinginvoicing
  
  ✗ entities（无业务感）
  ✗ services（太通用）
  ✗ utils（废物堆）
```

### 实战 2：判断模块的拆分

```
拆分信号：
  - 模块内类之间耦合松散
  - 模块名改了仍然讲得通
  - 团队多人同时改同一模块

合并信号：
  - 模块间频繁调用
  - 几乎不独立演化
```

### 实战 3：部署模块化

```
演进路径：
  Phase 1：单部署，模块化代码
  Phase 2：单部署，模块化 jar/war
  Phase 3：多部署，微服务

判断：
  - 业务独立 → 微服务
  - 性能要求 → 单部署
  - 团队规模 → 决定部署粒度
```

## 性能指标

| 指标 | 衡量 |
|---|---|
| **模块命名业务化** | 模块名是否反映业务（不是技术）|
| **模块耦合度** | 模块间依赖数 vs 模块大小 |
| **模块内聚度** | 模块内类的相关性 |
| **机械式模块** | 是否还有 entities/services 这样的目录 |

## 边界判断

**何时用 Module**：
- 内部代码组织
- 业务内聚的概念集合

**何时升级到 Bounded Context**：
- 业务独立演化
- 团队独立
- 部署独立

**何时合并 Module**：
- 频繁跨模块调用
- 几乎不独立演化

## 与现有 L 层的关系

| L 层位置 | Ch 9 关系 |
|---|---|
| implementation/02-code/package-structure.md | 包结构基础 ✓ |
| **新增 module-vs-bounded-context.md** | **Module vs BC 区分** |
| **新增 deployment-modularity.md** | 部署模块化路径 |

## 待升格

**Ch 9 提供的 2 个新方法论值得升格**：

### 升格 1：Module vs Bounded Context
- **位置**：`modeling/01-overview/module-vs-bounded-context.md`
- **价值**：★★★★（决策框架）
- **核心**：何时用 Module，何时升级到 BC

### 升格 2：部署模块化路径
- **位置**：`implementation/02-code/deployment-modularity.md`
- **价值**：★★★（演进路径）
- **核心**：从单部署到多部署的演进

## 状态

**当前状态**：Ch 9 draft 已完成。

## 看不见的地方

### 失效模式 1：包结构按技术层

**症状：controller/service/repository 按层分 → 跨业务修改要跳多个包。根因：技术思维。修复：包结构按业务能力分（订单/用户/产品），每包内自包含层。**

### 失效模式 2：模块间循环依赖

**症状：A 包调 B，B 包调 A → 重构困难。根因：边界模糊。修复：包间依赖单向（依赖抽象不依赖具体），违反时强制重构。**

### 失效模式 3：过度嵌套包

**症状：包路径 7 层深（com.company.product.order.aggregate.entity）→ 维护困难。根因：理论洁癖。修复：包路径 ≤ 4 层，命名清晰即可。**

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-04-encounter** | 中 | 模块 = "照面"的物理边界——模块间通过接口照面 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **change-management** | 中 | 模块 = 变更隔离边界——一模块修改不波及其他 |

### 与 IDDD 其他章对位

Ch 4 架构（模块是架构的代码组织）

### 与 EDM 对位

Ch 1 团队结构 → 模块（Conway 定律）

## 状态

**当前状态**：Ch V4 范本升级完成（V2 → V4：补"失效模式"+"相关节点"）。
