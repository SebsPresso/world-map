---
title: IDDD Ch 3 - Context Map 的 9 种关系
type: concept
layer: meta
group: iddd-book
status: draft
confidence: ★★★★★
source: Implementing Domain-Driven Design Ch 3
last_updated: 2026-06-22
related:
  - /modeling/04-cross-context/anti-corruption-layer
  - /modeling/04-cross-context/shared-kernel
  - /modeling/04-cross-context/customer-publisher
  - /book-guides/iddd/ch02-domains-subdomains-bc
---

# IDDD Ch 3 - Context Map 的 9 种关系

## 一句话

**Context Map = BC 之间关系的图谱**——Vernon 列出 9 种关系，每种代表不同的协作模式和耦合度。

## Vernon 原话核心

> Vernon Ch 3 引言：
> "The Context Map of a project can be expressed in two ways. The easier way is to draw a simple diagram that shows the mappings between two or more existing Bounded Contexts."

> Vernon Ch 3：
> "**Upstream models have influences on downstream models**, as activities on a river that occur upstream tend to have impacts on populations downstream."

> Vernon Ch 3：
> "Your Map is drawn primarily to give your team the **solution space perspective** it needs to succeed."

## 核心论点

### 1. 上下游关系（U/D）

```
U (Upstream) = 提供方，影响下游
D (Downstream) = 消费方，被影响

关键原则：
  - 上游变化 = 下游必须跟随
  - 下游对上游的影响有限
  - 上游有"权利"，下游需要"应对"
```

### 2. 9 种 Context Map 关系

Vernon 在 Ch 3 列出 9 种关系，按"协作紧密程度"排序：

| # | 关系 | 上游 | 下游 | 协作紧密 | 耦合度 |
|---|---|---|---|---|---|
| 1 | **Partnership** | 共同演化 | 共同演化 | 最高 | 紧耦合 |
| 2 | **Shared Kernel** | 共享部分模型 | 共享部分模型 | 高 | 紧耦合 |
| 3 | **Customer-Supplier** | 供应商（占优）| 客户（依赖）| 中 | 中耦合 |
| 4 | **Conformist** | 强势上游 | 跟随 | 低 | 中耦合 |
| 5 | **Anticorruption Layer** | 强势上游 | 翻译防御 | 中 | 松耦合 |
| 6 | **Open Host Service** | 提供服务 | 多客户 | 高 | 松耦合 |
| 7 | **Published Language** | 通用语言 | 跨 BC 翻译 | 高 | 松耦合 |
| 8 | **Separate Ways** | 无关联 | 无关联 | 无 | 无耦合 |
| 9 | **Big Ball of Mud** | 混乱遗留 | 强依赖 | 低 | 混乱耦合 |

### 3. 各种关系详解

#### 3.1 Partnership（伙伴关系）

```
两个 BC 共同演化：
  - 团队紧密协作
  - 同步计划开发
  - 共同管理集成
  - 互相妥协
  
适用：
  - 两个 BC 都要成功或失败
  - 团队愿意紧密合作
  
反模式：
  - 团队分散在不同部门
  - 没有共同目标
```

**控制论对位**：**强耦合** + **协调控制** — 共同设计、共同演化。

#### 3.2 Shared Kernel（共享内核）

```
两个 BC 共享部分模型：
  - 共享代码（如共同的基础类型）
  - 必须协商修改
  - 任何修改需要对方同意
  
适用：
  - 共同基础（如共同的用户类型）
  - 改造成本大于收益
  
反模式：
  - 共享过多（耦合失控）
  - 没有变更管理
```

**控制论对位**：**紧耦合** — 共享部分 = 不可分割。

#### 3.3 Customer-Supplier（客户-供应商）

```
上游 = 供应商（影响大）
下游 = 客户（影响小）

供应商有动力服务客户：
  - 客户有"议价权"
  - 供应商主动规划
  
适用：
  - 内部团队，但上下游清晰
  - 供应商愿意配合
```

**控制论对位**：**非对称耦合** — 权力不对等。

#### 3.4 Conformist（跟随者）

```
下游 = Conformist
  - 接受上游的任何变化
  - 不抵抗
  - 不翻译
  
适用：
  - 上游强势（不可改变）
  - 改造下游比跟随便宜
  
反模式：
  - 实际上可以谈判但放弃谈判
  - 积累技术债
```

**控制论对位**：**单边依赖** — 下游完全被动。

#### 3.5 Anticorruption Layer（防腐层）

```
下游 = 翻译层
  - 把上游模型翻译为本地下游模型
  - 隔离上游变化
  - 保护本地下游的纯洁性
  
适用：
  - 上游不能/不会改变
  - 本地下游有清晰的核心模型
  - 不能 Conformist（要保护）
  
实现：
  - 翻译层 = 适配器
  - 上游变化 → 翻译层改 → 下游不动
```

**控制论对位**：**解耦控制** — 翻译层 = 隔离层。这是钱学森 Ch 6 §6.3 的工程实现。

#### 3.6 Open Host Service（开放主机服务）

```
上游 = 公开协议
  - 提供稳定的 API
  - 多客户可接入
  - 协议随业务演化
  
适用：
  - 多个下游依赖同一个上游
  - 上游有能力维护稳定 API
```

**控制论对位**：**标准化接口** — 协议 = 接口标准。

#### 3.7 Published Language（发布语言）

```
通用语言 = 跨 BC 通信标准
  - XML/JSON Schema
  - 行业标准格式（如 SWIFT、HL7）
  - 上游下游都遵守
  
适用：
  - 跨组织、跨行业集成
  - 需要标准化的领域对象
```

**控制论对位**：**通信协议** — 标准化让多对多集成成为可能。

#### 3.8 Separate Ways（各行其道）

```
两个 BC 完全无关联
  - 集成成本 > 收益
  - 切割更便宜
  
原则：
  - "Be ruthless"
  - 不强求集成
```

**控制论对位**：**完全解耦** — 接受重复实现。

#### 3.9 Big Ball of Mud（混乱大泥球）

```
遗留系统的现状
  - 没有清晰的 BC
  - 边界模糊
  - 集成混乱
  
应对：
  - 不试图重写（成本太高）
  - 加 ACL 隔离
  - 逐步拆分（新功能在 DDD 上下文）
```

**控制论对位**：**系统未建模** — 需逐步改造。

### 4. 选择策略

```
高协作 + 高耦合 = Partnership / Shared Kernel
  适用：内部团队、共同命运
  
中协作 + 中耦合 = Customer-Supplier / Conformist / ACL
  适用：内部团队 + 强势/弱势上游
  
低协作 + 低耦合 = OHS / Published Language
  适用：跨组织、行业标准
  
无关联 = Separate Ways
  适用：集成不划算
```

### 5. 上游/下游权力图

```
强 + 善 = Customer-Supplier（合作）
强 + 恶 = Conformist（必须跟随）
强 + 中 = ACL（翻译保护）
弱 + 善 = Partnership
弱 + 恶 = Separate Ways
```

## 业务实践

### 实战 1：画你的第一个 Context Map

```
步骤：
  1. 列出所有 BC
  2. 标出每个 BC 的上下游关系
  3. 标出每个关系的类型（用 Vernon 的 9 种）
  4. 识别问题关系（Conformist 太多？ACL 太少？）
  5. 规划改进路径
```

### 实战 2：避免大泥球蔓延

```
策略：
  - 新功能放在新的 DDD BC
  - 旧功能不主动改造（成本太高）
  - 边界用 ACL 隔离
  - 逐步从大泥球拆出干净的 BC
```

### 实战 3：识别 Partnership 的可行性

```
判断标准：
  □ 两个团队的命运绑定？
  □ 两个团队都能投入资源？
  □ 有共同的 OKR？
  □ 团队愿意紧密协作？
  
如果 ≥ 3 个 ✓ → Partnership
否则 → Customer-Supplier / Conformist / ACL
```

## 性能指标

| 指标 | 衡量 |
|---|---|
| **Context Map 完整度** | 多少 BC 关系被识别 |
| **ACL 覆盖率** | 多少混乱集成被翻译保护 |
| **跨 BC 协调时间** | 跨 BC 变更的平均时间 |
| **关系类型分布** | 各种关系类型的占比 |

## 边界判断

**何时用 Partnership**：
- 团队紧密协作 + 共同命运

**何时用 Customer-Supplier**：
- 上下游清晰 + 上游有动力

**何时用 Conformist**：
- 上游不可改变 + 接受依赖

**何时用 ACL**：
- 上游不可改变 + 下游有核心模型要保护

**何时用 OHS/PL**：
- 多下游 + 标准化需求

**何时用 Separate Ways**：
- 集成成本 > 收益

**何时承认 Big Ball of Mud**：
- 遗留系统 + 无力重写

## 与现有 L 层的关系

| L 层位置 | Ch 3 关系 |
|---|---|
| modeling/04-cross-context/ | 部分关系已有（ACL/Shared Kernel）|
| **新增 context-map-relations.md** | 9 种关系总览（决策表）|
| themes/architecture-evolution.md | 关系选择 = 架构演进策略 |

## 待升格（关键）

**Ch 3 提供的 1 个新方法论值得升格到 L 层**：

### 升格：Context Map 9 种关系总览
- **位置**：`modeling/04-cross-context/context-map-relations.md`
- **价值**：★★★★★（**直接填补 L 层空缺**）
- **核心**：9 种关系的决策表 + 上下游权力图

## 状态

**当前状态**：Ch 3 draft 已完成。
**关键发现**：**9 种关系**是 IDDD 战略层的核心方法论，**目前 L 层只有 3 种**（ACL/Shared Kernel/Customer-Publisher）。
**下一步**：评估升格 + Ch 4-14 精读。

**注意**：本稿是 AI 工作台（meta/source-engineering/iddd/），不入 wiki 展示。

## 看不见的地方

### 失效模式 1：DDD 团队孤岛

**症状：每个 BC 团队只关注自己 → BC 间不一致 → 集成灾难。根因：未做上下文映射。修复：强制所有 BC 团队对齐上下文映射图，明确关系。**

### 失效模式 2：错误的合作关系

**症状：把"客户-供应商"关系当"平等合作" → 期望对方同步响应。根因：未识别 BC 间的不对称权力。修复：根据权力关系选模式（供应商要 SLA，平等合作要协商）。**

### 失效模式 3：缺少 ACL 导致 BC 间强耦合

**症状：订单 BC 直接读用户表 → 用户表改了订单 BC 崩溃。根因：未做防腐层。修复：永远 ACL 包一层，翻译对方模型。**

### 失效模式 4：上下文映射只画不维护

**症状：画了上下文映射图但从不更新 → 实际架构与图不一致。根因：映射图是"一次性工作"。修复：映射图随架构演进而更新，每次架构变更必更新映射图。**

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-04-encounter** | 强 | 上下文映射 = BC 间 "照面"方式——合作/客户-供应商/ACL 等都是照面模式 |
| **wonder-05-concealment** | 中 | ACL = "揭开隐匿"——保护自己 BC 不被对方模型污染 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **change-management** | 中 | 上下文映射 = BC 间变更影响图——变更前先看映射 |

### 与 IDDD 其他章对位

Ch 2 BC 边界（关系是什么） / Ch 13 集成 BC（关系怎么实现）

### 与 EDM 对位

Ch 4 CDC / Ch 8 Saga / Ch 13 API Gateway

## 状态

**当前状态**：Ch V4 范本升级完成（V2 → V4：补"失效模式"+"相关节点"）。
