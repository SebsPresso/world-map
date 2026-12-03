---
title: IDDD Ch 6 - 值对象
type: concept
layer: meta
group: iddd-book
status: draft
confidence: ★★★★★
source: Implementing Domain-Driven Design Ch 6
last_updated: 2026-06-22
related:
  - /modeling/03-tactical/entity-vo
---

# IDDD Ch 6 - 值对象

## 一句话

**值对象 = 不可变 + 无身份 + 可替换**——能用值对象就用值对象，它是最容易设计、测试、优化的领域对象。

## Vernon 原话核心

> Vernon Ch 6 引言：
> "Price is what you pay. Value is what you get. —Warren Buffett"

> Vernon Ch 6（Know the Value Advantages）：
> "We should **strive to model using Value Objects instead of Entities wherever possible**. Even when a domain concept must be modeled as an Entity, the Entity's design should be biased toward serving as a Value container rather than a child Entity container."

> Vernon Ch 6：
> "When designed correctly, a Value instance can be created, handed off, and **forgotten about**. We don't have to worry that the consumer has somehow modified it incorrectly, or even modified it at all."

> Vernon Ch 6：
> "Value types that **measure, quantify, or describe things** are easier to create, test, use, optimize, and maintain."

## 核心论点

### 1. 值对象的本质

```
值对象的 4 个特征：
  1. 描述、量化、衡量（measures, quantifies, describes）
  2. 不可变（immutable）
  3. 无身份（no identity）
  4. 可替换（replaceable）
```

**关键判断**：如果两个值对象的属性相等，它们**就是同一个对象**——这就是"可替换"。

### 2. 何时用值对象

| 业务概念 | 用值对象 | 理由 |
|---|---|---|
| 金额（Money）| ✓ | 只需描述"100 元"，不关心"哪 100 元"|
| 日期范围 | ✓ | 描述一段时间 |
| 地址 | ✓ | 同地址 = 同对象 |
| 颜色 | ✓ | 描述属性 |
| 邮箱 | ✓ | 描述联系方式 |
| 订单 | ✗（用实体）| 需要区分不同订单 |
| 用户 | ✗（用实体）| 需要区分不同用户 |

### 3. 值对象的设计原则

```
原则 1：不可变
  - 创建后不能修改
  - 修改 = 创建新对象 + 替换
  
原则 2：自描述
  - 包含必要的业务规则
  - 例：Money 包含 currency，不能只存数字
  
原则 3：可比较
  - 基于属性值比较（不是身份）
  - 重写 equals/hashCode
  
原则 4：无副作用
  - 操作返回新值对象
  - 不修改自己，也不修改参数
```

### 4. Standard Types（标准类型）

Vernon 强调"用通用语言定义标准类型"：

```
Standard Types 的例子：
  - Money（金额 + 币种）
  - DateRange（起止日期）
  - Address（地址 + 国家 + 邮编）
  - Email（邮箱 + 校验）
  - PhoneNumber（电话 + 区号）

为什么重要：
  - 通用语言直接表达
  - 业务规则集中在值对象内部
  - 跨 BC 共享（如果不需要 ID）
```

### 5. 最小集成（Minimal Integration）

值对象最大的优势：**跨 BC 通信时无耦合**。

```
跨 BC 通信：
  - Entity ID 传递 = 紧耦合（需要解析为对方模型）
  - Value Object 传递 = 松耦合（值是通用的）
  
例：
  - 传递 UserId = 对方需要查用户表
  - 传递 { name, email } = 对方直接使用
```

**Vernon 强调**：跨 BC 通信时优先用值对象。

## 业务实践

### 实战 1：识别值对象

```
业务对象 X 应该是值对象吗？

检查：
  1. "X1 和 X2 属性相同 = 同一个？"
     业务 yes → 值对象
  2. "X 需要持久身份？"
     不需要 → 值对象
  3. "X 可变吗？"
     不可变 → 值对象
```

### 实战 2：Money 模式

```python
# 反模式：用浮点数存金额
amount = 100.50  # ❌ 浮点精度问题

# 正模式：值对象
class Money:
    def __init__(self, amount: Decimal, currency: str):
        self.amount = amount
        self.currency = currency
    
    def add(self, other: 'Money') -> 'Money':
        if self.currency != other.currency:
            raise ValueError("Currency mismatch")
        return Money(self.amount + other.amount, self.currency)
```

### 实战 3：避免值对象过度

```
不是所有都该是值对象：
  - 需要审计跟踪 → 实体
  - 需要版本控制 → 实体
  - 业务有"实例"概念（如"这辆车") → 实体
```

## 性能指标

| 指标 | 衡量 |
|---|---|
| **值对象使用率** | 多少领域对象是值对象 |
| **不可变性违反** | 多少值对象被修改（应该 = 0）|
| **跨 BC 耦合度** | 跨 BC 通信是值对象还是实体 ID |
| **Money 模式覆盖率** | 业务中金额是否用 Money 而非 float |

## 边界判断

**何时用值对象**：
- 描述/量化/衡量
- 无身份需求
- 可替换
- 不可变

**何时不用值对象（用实体）**：
- 需要区分实例
- 需要生命周期
- 需要审计

**何时升级值对象为实体**：
- 业务开始关心"哪个"
- 出现"这个 X 和那个 X 不一样"的需求

## 与现有 L 层的关系

| L 层位置 | Ch 6 关系 |
|---|---|
| modeling/03-tactical/entity-vo.md | 值对象基础 ✓ |
| **新增 value-object-minimal-integration.md** | 最小集成原则 |

## 待升格

**Ch 6 提供的 1 个新方法论值得升格**：

### 升格：值对象的最小集成优势
- **位置**：`modeling/03-tactical/value-object-minimal-integration.md`
- **价值**：★★★★（跨 BC 通信的实用原则）
- **核心**：跨 BC 优先传值对象而非实体 ID

## 状态

**当前状态**：Ch 6 draft 已完成。

## 看不见的地方

### 失效模式 1：值对象加了 setter 变实体

**症状：值对象用 setter 修改 → 不可变破坏 → 业务规则崩溃。根因：开发者习惯 setter。修复：值对象用构造函数 + with 方法返回新对象。**

### 失效模式 2：值对象引用实体

**症状：Money 值对象包含 User 实体 → 值对象庞大 + 强耦合。根因：边界模糊。修复：值对象只包含值，不引用实体。**

### 失效模式 3：值对象作为 ORM 实体持久化

**症状：值对象有独立表 + 主键 → 持久化复杂。根因：用 ORM 思维建模。修复：值对象作为嵌入字段（Embeddable），与所属实体同表。**

### 失效模式 4：过度用值对象

**症状：所有东西都当值对象（甚至订单 ID）→ 类型膨胀。根因：理论洁癖。修复：判断标准——业务关心实例区分吗？不关心才用值对象。**

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-02-emergence-action** | 中 | 值对象 = "涌现作为"的不可变单元——一次性描述，无历史 |
| **wonder-03-emergence-time** | 中 | 值对象 = "时"的瞬间切片——无时间维度 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **change-management** | 弱 | 值对象不可变 → 变更 = 新对象（无 in-place 修改） |

### 与 IDDD 其他章对位

Ch 5 实体（对照）/ Ch 10 聚合（值对象作为聚合的一部分）

### 与 EDM 对位

Ch 2 事件 Value（事件 Value = 值对象思想）

## 状态

**当前状态**：Ch V4 范本升级完成（V2 → V4：补"失效模式"+"相关节点"）。
