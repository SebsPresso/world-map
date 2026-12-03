---
title: IDDD Ch 11 - 工厂
type: concept
layer: meta
group: iddd-book
status: draft
confidence: ★★★★
source: Implementing Domain-Driven Design Ch 11
last_updated: 2026-06-22
related:
  - /modeling/03-tactical/repository-factory
---

# IDDD Ch 11 - 工厂

## 一句话

**工厂 = 把复杂对象/聚合的创建逻辑封装起来**——让客户端只传基本参数，工厂负责保证不变量的建立。

## Vernon 原话核心

> Vernon Ch 11 引言：
> "I can't abide ugliness in factories! In we go, then! —Willy Wonka"

> Vernon Ch 11 引自 Evans：
> "Shift the responsibility for creating instances of complex objects and **AGGREGATES** to a separate object, which may itself have no responsibility in the domain model but is still part of the domain design. Provide an interface that encapsulates all complex assembly and does not require the client to reference the concrete classes of the objects being instantiated. **Create entire AGGREGATES as a piece, enforcing their invariants**."

## 核心论点

### 1. 工厂的本质

```
工厂 = 复杂对象创建的责任转移
  - 封装复杂组装逻辑
  - 强制不变量
  - 让客户端只传必要参数
```

### 2. 工厂的 3 种形式

Vernon 列出 3 种工厂形式：

| 形式 | 位置 | 适用 |
|---|---|---|
| **Factory Method on Aggregate** | 聚合根的方法 | 简单场景，最常用 |
| **Factory on Domain Service** | 领域服务 | 跨聚合创建 |
| **Standalone Factory** | 独立类 | 复杂组装 |

**最常用**：Factory Method on Aggregate。

### 3. Factory Method on Aggregate

```python
# 反模式：客户端知道所有细节
order = Order()
order.id = generate_id()
order.tenant_id = tenant.id
order.customer_id = customer.id
order.created_at = now()
order.status = "NEW"
order.add_event(OrderCreated(...))  # 容易漏

# 正模式：Factory Method
order = Order.create(tenant_id, customer_id)
# 内部：id 生成、状态初始化、事件发布
```

**Vernon 强调**：
- 工厂方法在聚合根上
- 用业务语言命名（create, register, schedule）
- 内部封装所有不变量检查

### 4. Factory as Domain Service

```
跨聚合创建：
  - 一个聚合的创建需要其他聚合的数据
  - 工厂方法在领域服务上
  
例：
  TenantService.registerTenant(tenantInfo)
    → 创建 Tenant
    → 创建初始用户
    → 创建初始角色
    → 全部原子操作
```

### 5. 工厂与不变量

```
关键原则：
  - 工厂负责建立不变量
  - 创建后 = 不变量已满足
  - 客户端不需要做检查

例：
  工厂：Order.create(...)
    - 校验：客户存在
    - 校验：商品可用
    - 初始化：状态、时间戳、ID
    - 发布：OrderCreated 事件
  结果：order 一定是合法状态
```

## 业务实践

### 实战 1：判断是否需要工厂

```
问 3 个问题：
  1. 创建过程是否复杂？
     - > 3 步 → 用工厂
  2. 创建是否需要保证不变量？
     - 是 → 用工厂
  3. 是否有多个创建变体？
     - 是 → 用工厂（封装变体）
```

### 实战 2：Factory Method 模板

```python
class Order:
    @classmethod
    def create(cls, tenant_id, customer_id):
        # 1. 生成身份
        order_id = OrderId.generate()
        # 2. 校验不变量
        if not customer_id:
            raise BusinessRuleViolation("Customer required")
        # 3. 初始化状态
        order = cls(order_id, tenant_id, customer_id, "NEW", now())
        # 4. 发布事件
        order.add_event(OrderCreated(order_id, customer_id))
        return order
```

### 实战 3：避免工厂的过度使用

```
反模式：
  - 简单对象也用工厂（过度抽象）
  - 工厂只做"传话筒"（无业务逻辑）
  - 工厂依赖太多（违反 SRP）

正模式：
  - 复杂对象才用工厂
  - 工厂有明确业务逻辑
  - 工厂依赖最小化
```

## 性能指标

| 指标 | 衡量 |
|---|---|
| **工厂覆盖度** | 多少复杂对象用工厂 |
| **工厂的复杂度** | 工厂方法的平均步数 |
| **不变量的工厂覆盖率** | 多少不变量在工厂中校验 |
| **工厂的重用度** | 工厂被多少处调用 |

## 边界判断

**何时用工厂**：
- 创建过程 > 3 步
- 需要保证不变量
- 多个创建变体
- 跨聚合创建

**何时不用工厂（用构造函数）**：
- 简单对象（1-2 步）
- 无业务规则
- 单一变体

## 与现有 L 层的关系

| L 层位置 | Ch 11 关系 |
|---|---|
| modeling/03-tactical/repository-factory.md | 工厂基础 ✓ |
| **新增 factory-invariants.md** | **工厂保证不变量的模式** |

## 待升格

**Ch 11 提供的 1 个新方法论值得升格**：

### 升格：工厂保证不变量的模式
- **位置**：`modeling/03-tactical/factory-invariants.md`
- **价值**：★★★（编码模式）
- **核心**：工厂方法 = 不变量建立器

## 状态

**当前状态**：Ch 11 draft 已完成。

## 看不见的地方

### 失效模式 1：工厂只 new 一个对象

**症状：工厂方法直接 return new Entity() → 没必要用工厂。根因：模式滥用。修复：只在"创建逻辑复杂"时用工厂（如聚合根创建含子实体）。**

### 失效模式 2：工厂方法变成万能创建器

**症状：工厂方法 100 行参数 + 多种创建路径 → 难用。根因：参数膨胀。修复：拆成多个工厂方法（createFromCart / createFromSubscription），每方法职责单一。**

### 失效模式 3：工厂隐藏业务规则

**症状：业务规则在工厂里 → 实体自己反而无行为。根因：贫血实体。修复：业务规则应在实体，工厂只负责组装。**

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-02-emergence-action** | 中 | 工厂 = "涌现作为"的组装环节——把分散对象组装成业务整体 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **quality-assurance** | 中 | 工厂 = 创建质量保障——保证创建出来的不变量 |

### 与 IDDD 其他章对位

Ch 5 实体（实体自身也可能有工厂方法）

### 与 EDM 对位

Ch 11/12 框架的 Producer/Consumer 工厂

## 状态

**当前状态**：Ch V4 范本升级完成（V2 → V4：补"失效模式"+"相关节点"）。
