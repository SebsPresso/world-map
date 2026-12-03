---
title: IDDD Ch 7 - 领域服务
type: concept
layer: meta
group: iddd-book
status: draft
confidence: ★★★★
source: Implementing Domain-Driven Design Ch 7
last_updated: 2026-06-22
related:
  - /modeling/03-tactical/domain-service-event
  - /implementation/02-code/domain-service-event
---

# IDDD Ch 7 - 领域服务

## 一句话

**领域服务 = 跨实体的业务操作**——当操作"不属于任何实体或值对象"时，才用领域服务。

## Vernon 原话核心

> Vernon Ch 7 引言：
> "Sometimes, it just isn't a thing. —Eric Evans"

> Vernon Ch 7：
> "A Service in the domain is a **stateless operation** that fulfills a domain-specific task. Often the best indication that you should create a Service in the domain model is when the operation you need to perform **feels out of place** as a method on an Aggregate or a Value Object."

> Vernon Ch 7：
> "When using DDD, that tactic [creating a static method on Aggregate] is a **code smell** that likely indicates you need a Service instead."

## 核心论点

### 1. 何时用领域服务

```
3 个信号：
  1. 操作涉及多个实体
  2. 操作不属于任何实体的状态
  3. 操作是"业务规则"而非"数据管理"
```

**反模式**：
- 把实体行为强行做成领域服务
- 领域服务只做"传话筒"（无业务逻辑）
- 领域服务 = 应用服务（混为一谈）

### 2. Domain Service vs Application Service

Vernon 明确区分两种 Service：

| 维度 | Domain Service | Application Service |
|---|---|---|
| **职责** | 业务规则 | 用例编排 |
| **状态** | 无状态 | 无状态 |
| **依赖** | 实体、值对象 | 领域服务、基础设施 |
| **位置** | 领域层 | 应用层 |
| **示例** | 资金转账、定价计算 | 创建订单、查询用户 |

**Vernon 原话**：
> "Domain Service: A stateless operation that fulfills a domain-specific task. It speaks the Ubiquitous Language."

> "Application Service: Use case orchestration. Manages transactions, security, and other infrastructure concerns."

### 3. 领域服务的设计原则

```
原则 1：明确命名
  - 用业务语言命名
  - 例：MoneyTransferService（不是 TransferHelper）
  
原则 2：接口和实现分离
  - 接口在领域层
  - 实现在基础设施层（如需）
  
原则 3：避免过度使用
  - 能下沉到实体的行为不下沉到服务
  - 警惕"贫血实体 + 臃肿服务"
  
原则 4：慎用 Repository
  - 服务可以从 Repository 取数据
  - 但避免在 Aggregates 内部使用 Repository
```

### 4. 经典反模式

```
反模式 1：贫血实体 + 胖服务
  - 实体只有 getter/setter
  - 行为全在服务
  - 等于"面向过程"
  
反模式 2：上帝服务
  - 一个服务做 N 件事
  - 违反 SRP
  
反模式 3：服务调用服务
  - 链式调用
  - 调试困难
  
反模式 4：服务持状态
  - 服务应该是无状态的
  - 状态 = 实体的工作
```

## 业务实践

### 实战 1：判断是否需要领域服务

```
问题：业务操作 X 应该是：
  - 实体的方法？
  - 值对象的方法？
  - 领域服务？

判断：
  1. X 只涉及一个实体？
     → 实体方法
  2. X 只涉及一个值对象？
     → 值对象方法
  3. X 涉及多个实体 / 多个 BC / 复杂的业务规则？
     → 领域服务
```

### 实战 2：资金转账（经典案例）

```python
# 反模式：把钱转出做成 Account 静态方法
class Account:
    @staticmethod
    def transfer(source, target, money):
        # 业务逻辑
        pass

# 正模式：领域服务
class MoneyTransferService:
    def transfer(self, source: Account, target: Account, money: Money):
        # 业务规则
        if not self._is_valid_transfer(source, money):
            raise BusinessRuleViolation("Insufficient funds")
        source.withdraw(money)
        target.deposit(money)
```

### 实战 3：领域服务 vs 应用服务

```
领域服务：
  - 计算订单总价（涉及多个 Item + 折扣）
  - 资金转账
  - 风控规则

应用服务：
  - 创建订单（编排：调用仓储、领域服务、事件发布）
  - 用户登录（编排：调用认证、记录日志、返回结果）
```

## 性能指标

| 指标 | 衡量 |
|---|---|
| **服务粒度** | 单个服务平均多少方法（应该 1-3 个）|
| **服务/实体比** | 服务数量 vs 实体数量（应该 1:N）|
| **上帝服务** | 多少服务有 > 5 个公开方法 |
| **贫血实体率** | 多少实体只有 getter/setter |

## 边界判断

**何时用领域服务**：
- 跨实体的业务操作
- 不属于任何实体的业务规则
- 涉及多个 BC 协调

**何时不用领域服务（用实体方法）**：
- 只涉及一个实体
- 实体的自然行为

**何时升级到应用服务**：
- 需要事务管理
- 需要权限校验
- 需要基础设施协调

## 与现有 L 层的关系

| L 层位置 | Ch 7 关系 |
|---|---|
| modeling/03-tactical/domain-service-event.md | 服务基础 ✓ |
| implementation/02-code/ | 应用服务 |
| **新增 domain-vs-application-service.md** | **Domain vs Application 区分** |

## 待升格

**Ch 7 提供的 1 个新方法论值得升格**：

### 升格：Domain Service vs Application Service
- **位置**：`modeling/03-tactical/domain-vs-application-service.md`
- **价值**：★★★★（概念区分，消除混淆）
- **核心**：业务规则 vs 用例编排的清晰边界

## 状态

**当前状态**：Ch 7 draft 已完成。

## 看不见的地方

### 失效模式 1：贫血领域服务

**症状：领域服务只有 CRUD，无业务逻辑 → 和应用服务无异。根因：业务逻辑全在应用层。修复：领域服务包含跨实体的业务规则。**

### 失效模式 2：所有逻辑都塞领域服务

**症状：领域服务 5000 行包揽所有业务 → 修改影响所有功能。根因：未按业务能力拆分。修复：按业务能力拆领域服务，每个服务单一职责。**

### 失效模式 3：领域服务调用仓储

**症状：领域服务直接调仓储 → 业务规则和数据访问混杂。根因：分层不清。修复：领域服务只调仓储查数据，不直接持久化（应用层持久化）。**

### 失效模式 4：领域服务和应用服务混淆

**症状：不知道该用哪个 → 业务逻辑乱放。根因：边界不清。修复：领域服务 = 业务规则；应用服务 = 编排 + 事务 + 持久化。**

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-02-emergence-action** | 强 | 领域服务 = "涌现作为"的跨实体编排——多个实体协同作为 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **value-stream** | 中 | 领域服务 = 价值流的业务节点——承接业务流的关键环节 |

### 与 IDDD 其他章对位

Ch 5 实体（实体 vs 领域服务）/ Ch 14 应用服务（领域服务 vs 应用服务）

### 与 EDM 对位

Ch 8 Saga（领域服务作为 Saga 步骤）

## 状态

**当前状态**：Ch V4 范本升级完成（V2 → V4：补"失效模式"+"相关节点"）。
