---
title: IDDD Ch 10 - 聚合（核心章）
type: concept
layer: meta-source
group: iddd
status: draft
confidence: ★★★★★
source: Implementing Domain-Driven Design Ch 10
last_updated: 2026-06-22
related:
  - /l1-modeling/03-tactical/aggregate
  - /l2-design/04-patterns/saga
  - /themes/data-consistency
---

# IDDD Ch 10 - 聚合（核心章）

## 一句话

**聚合 = 一致性边界 + 业务不变量的守护者**——它划定"在一次事务中必须保持一致"的范围，是 DDD 战术设计中最难也最重要的模式。

## Vernon 原话核心

> Vernon Ch 10 引言：
> "The universe is built up into an **aggregate of permanent objects** connected by causal relations that are independent of the subject and are placed in objective space and time. —Jean Piaget"

> Vernon Ch 10：
> "Clustering Entities and Value Objects into an Aggregate with a **carefully crafted consistency boundary** may at first seem like quick work, but among all DDD tactical guidance, this pattern is one of the **least well understood**."

> Vernon Ch 10：
> "It is the answer to this last question [of invariants and consistency boundary] that greatly influences the answers to the others."

> Vernon Ch 10：
> "There are various ways to model Aggregates incorrectly. We could fall into the trap of designing for **compositional convenience and make them too large**. At the other end of the spectrum we could **strip all Aggregates bare** and as a result **fail to protect true invariants**. As we'll see, it's imperative that we avoid both extremes and instead pay attention to the business rules."

## 核心论点

### 1. 聚合的本质

```
聚合 = 一组必须保持一致的对象
  - 有一个根实体（Aggregate Root）
  - 根是唯一外部访问点
  - 内部对象通过根访问
  - 一致性边界 = 事务边界
  - 不变量（Invariant）= 必须保持的业务规则
```

**关键问题**：
> "在一次事务中，哪些对象必须一起保持一致？"
> —— 答案决定聚合边界

### 2. 聚合的 3 个核心原则

#### 原则 1：聚合小而专

```
原则：
  - 优先设计**小聚合**
  - 只包含真正需要一起保持一致的对象
  - 不需要的对象放外面
  
原因：
  - 大聚合 = 大事务 = 性能差
  - 大聚合 = 锁竞争严重
  - 大聚合 = 难以演化
```

**Vernon 原话**：
> "Consider the advantages of designing **small Aggregates**."

#### 原则 2：跨聚合用 ID 引用，不用对象引用

```
原则：
  - 聚合 A 引用聚合 B 时，**只引用 B 的 ID**
  - 不持有 B 的对象引用
  - 不通过 A 修改 B
  
原因：
  - 避免大聚合蔓延
  - 跨聚合用最终一致性
  - 减少耦合
```

**反模式**：
```python
# ❌ 跨聚合对象引用
class Order:
    def __init__(self, customer: Customer):  # 对象引用
        self.customer = customer

# ✓ 跨聚合 ID 引用
class Order:
    def __init__(self, customer_id: CustomerId):  # ID 引用
        self.customer_id = customer_id
```

#### 原则 3：聚合外用最终一致性

```
原则：
  - 聚合内 = 强一致（ACID 事务）
  - 聚合间 = 最终一致（事件 + 异步）
  
原因：
  - 分布式事务性能差
  - 业务可接受短暂不一致
  - 隔离故障
```

### 3. 聚合根（Aggregate Root）

```
聚合根 = 聚合的"门卫"
  - 外部只通过根访问聚合
  - 根封装业务规则
  - 根有全局唯一 ID
  - 根负责事务边界
```

**Vernon 强调**：
> "External objects are allowed to hold references to **the Root**, but not to any of the other objects inside."

### 4. Tell-Don't-Ask & Law of Demeter

Vernon 给出聚合的具体编码原则：

#### Tell-Don't-Ask

```python
# ❌ Ask: 外部查询内部状态再决策
if order.getItems().size() > 0 and order.getStatus() == "NEW":
    order.setStatus("CONFIRMED")

# ✓ Tell: 让 order 自己处理
order.confirm()  # 内部判断 + 修改
```

#### Law of Demeter（迪米特法则）

```
原则：只和直接朋友说话
  - 聚合根的方法
  - 根的参数
  - 根自己创建的对象
  - 根的全局变量
  
不要：
  - order.getCustomer().getAddress().getCity()  # ❌ 链式访问
```

**反例**：
```python
# ❌ 链式访问
customer_name = order.getCustomer().getName()

# ✓ 通过聚合根
customer_name = order.getCustomerName()  # 内部封装
```

### 5. 不变量（Invariant）

```
不变量 = 任何时刻都必须为真的业务规则
  - "订单总金额 = 各商品金额之和"
  - "已支付订单不能修改"
  - "库存不能为负"
  
聚合 = 不变量的守护者
  - 聚合内：保证不变量
  - 聚合间：业务可接受违背一段时间
```

**关键问题**：
> "什么不变量必须在一次事务中保持？"
> —— 决定聚合边界

### 6. 实际案例：BacklogItem 与 Task 的拆分

Vernon 描述 SaaSOvation 的真实演进：

```
初始（错误）：
  BacklogItem 聚合 = BacklogItem + Task + Activity
  
问题：
  - 聚合太大
  - 频繁冲突（多人改 Task）
  - 性能差
  
改进（正确）：
  BacklogItem 聚合 = BacklogItem 本身
  Task 聚合 = Task 本身
  Task 通过 taskId 引用 BacklogItem
  
收益：
  - 聚合小
  - 冲突少
  - 性能好
  - 跨聚合最终一致
```

## 业务实践

### 实战 1：识别聚合边界

```
步骤：
  1. 列出业务不变量
  2. 哪些不变量必须在一次事务中保持？
     → 这些对象在同一个聚合
  3. 哪些不变量可异步处理？
     → 这些对象在不同聚合
  
例：
  "订单创建时，订单项必须在场" → 订单 + 订单项 = 同一聚合
  "支付成功后，订单状态更新" → 订单和支付 = 不同聚合（最终一致）
```

### 实战 2：避免大聚合

```
反模式信号：
  - 一个聚合有 10+ 实体
  - 修改聚合要加载大量对象
  - 多人经常改同一聚合
  - 锁等待严重

修复：
  - 拆聚合
  - 用 ID 引用
  - 跨聚合用事件
```

### 实战 3：实现 Tell-Don't-Ask

```python
# 反例
class Order:
    def __init__(self):
        self.items = []
        self.status = "NEW"
    
    # 业务逻辑在外面
def confirm(order):
    if len(order.items) > 0 and order.status == "NEW":
        order.status = "CONFIRMED"

# 正例
class Order:
    def __init__(self):
        self.items = []
        self.status = "NEW"
    
    def confirm(self):
        # 业务规则在内部
        if len(self.items) == 0:
            raise BusinessRuleViolation("Cannot confirm empty order")
        if self.status != "NEW":
            raise BusinessRuleViolation("Only NEW orders can be confirmed")
        self.status = "CONFIRMED"
        # 发布领域事件
        self.add_event(OrderConfirmed(self.id))
```

## 性能指标

| 指标 | 衡量 |
|---|---|
| **平均聚合大小** | 聚合平均包含几个对象（应该 < 5）|
| **跨聚合修改比例** | 多少修改跨聚合（应该高）|
| **聚合冲突率** | 同时改同一聚合的频率（应该低）|
| **不变量覆盖率** | 多少业务规则有不变量守护 |

## 边界判断

**何时用大聚合**：
- 业务有"必须一起改"的强规则
- 性能不是问题
- 冲突少

**何时用小聚合**（绝大多数）：
- 性能要求高
- 多人协作
- 业务可接受最终一致

**何时跨聚合用同步**：
- 业务绝对不允许不一致（如金融）
- 用 Saga 模式

**何时跨聚合用异步**：
- 业务可接受短暂不一致
- 性能要求高
- 故障隔离重要

## 与现有 L 层的关系

| L 层位置 | Ch 10 关系 |
|---|---|
| l1-modeling/03-tactical/aggregate.md | 聚合基础 ✓ |
| l2-design/04-patterns/saga.md | 跨聚合事务 ✓ |
| themes/data-consistency.md | 一致性主题 ✓ |
| **新增 aggregate-rules-of-thumb.md** | **4 条规则** |
| **新增 tell-dont-ask-demeter.md** | TDA + LoD 原则 |
| **新增 aggregate-size-decision.md** | **聚合大小的决策框架** |

## 待升格（重点）

**Ch 10 提供的 3 个新方法论值得升格**：

### 升格 1：聚合 4 条规则
- **位置**：`l1-modeling/03-tactical/aggregate-rules-of-thumb.md`
- **价值**：★★★★★（Vernon 强调的核心规则）
- **核心**：小聚合 + ID 引用 + 最终一致 + 跨聚合事件

### 升格 2：Tell-Don't-Ask & Law of Demeter
- **位置**：`l1-modeling/03-tactical/tell-dont-ask-demeter.md`
- **价值**：★★★★（具体编码原则）
- **核心**：行为下沉 + 不暴露内部结构

### 升格 3：聚合大小的决策框架
- **位置**：`l1-modeling/03-tactical/aggregate-size-decision.md`
- **价值**：★★★★（决策参考）
- **核心**：基于不变量决定聚合边界

## 状态

**当前状态**：Ch 10 draft 已完成（核心章）。
**关键发现**：**Ch 10 是 IDDD 战术设计最难也最重要的章**，提供的规则和原则具有普遍工程价值。
