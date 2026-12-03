---
title: IDDD Ch 12 - 仓储
type: concept
layer: meta
group: iddd-book
status: draft
confidence: ★★★★★
source: Implementing Domain-Driven Design Ch 12
last_updated: 2026-06-22
related:
  - /modeling/03-tactical/repository-factory
  - /implementation/04-deployment/db-migration
---

# IDDD Ch 12 - 仓储

## 一句话

**仓储 = 聚合的内存集合抽象**——让领域模型不直接依赖持久化机制，每个聚合类型有一个仓储。

## Vernon 原话核心

> Vernon Ch 12 引言：
> "Your eyes are the same color as my storage unit. —Overheard at a redneck bar"

> Vernon Ch 12 引自 Evans：
> "For each type of object that needs global access, create an object that can provide the **illusion of an in-memory collection** of all objects of that type. Set up access through a well-known global interface. Provide methods to add and remove objects. ... Provide methods that select objects based on some criteria and return fully instantiated objects or collections of objects whose attribute values meet the criteria. ... **Provide repositories only for aggregates**."

## 核心论点

### 1. 仓储的本质

```
仓储 = 聚合的持久化抽象
  - 看上去像内存集合
  - 实际可能是数据库/缓存/文件
  - 客户端不知道存储细节
```

**Vernon 强调**：
> "**Provide repositories only for aggregates**."
> —— 只有聚合才有仓储，不是所有实体。

### 2. 仓储的方法集

```
基本方法：
  - add(aggregate)         # 新增
  - remove(aggregate)      # 删除
  - findById(id)           # 按 ID 查
  - findAll(specification) # 按条件查
  - save(aggregate)        # 保存（新增或更新）
  
特殊方法：
  - findByXxx(...)         # 业务相关查询
  - count(specification)   # 计数
  - existsById(id)         # 存在性
```

### 3. 仓储 vs DAO

| 维度 | Repository | DAO |
|---|---|---|
| **设计意图** | 业务概念 | 技术概念 |
| **粒度** | 一个聚合类型 | 一个表/对象 |
| **接口语言** | Ubiquitous Language | 技术语言 |
| **位置** | 领域层 | 基础设施层 |
| **目的** | 业务抽象 | 数据访问 |

**Vernon 强调**：
- Repository 是 DDD 概念
- DAO 是 J2EE 模式
- 现代 DDD 项目中两者可视为同义，但要明确选择

### 4. 仓储的实现方式

Vernon 列出多种实现：

| 持久化 | 仓储实现 |
|---|---|
| **Hibernate** | JPA Repository + Criteria |
| **TopLink** | 持久化上下文 |
| **Coherence** | 内存对象 |
| **MongoDB** | 文档仓储 |
| **MyBatis** | 自定义映射 |

**关键原则**：
- 接口在领域层
- 实现在基础设施层
- 通过依赖注入解耦

### 5. 仓储的事务管理

```
仓储与事务：
  - 仓储不管理事务
  - 事务在应用服务层
  - 一个事务 = 多个仓储操作
  
  例：
  @Transactional
  public void transferMoney(AccountId from, AccountId to, Money amount) {
      Account fromAccount = accountRepository.findById(from);  // 仓储1
      Account toAccount = accountRepository.findById(to);      // 仓储1
      fromAccount.withdraw(amount);
      toAccount.deposit(amount);
      accountRepository.save(fromAccount);  // 仓储1
      accountRepository.save(toAccount);    // 仓储1
  }
```

### 6. 类型层级的仓储

Vernon 讨论了继承层级的仓储：

```
问题：
  - Product 是父类
  - Product 有子类 Book, DVD, Magazine
  - 一个 ProductRepository 怎么处理？
  
方案：
  - 方案 1：单一 Repository 包含所有子类
  - 方案 2：每个子类一个 Repository
  - 方案 3：父类 + 子类共享 Repository
  
Vernon 倾向：
  - 简单场景：一个 Repository
  - 复杂场景：按聚合边界拆
```

## 业务实践

### 实战 1：仓储的基本模式

```python
# 领域层：接口
class OrderRepository:
    def find_by_id(self, order_id: OrderId) -> Order:
        pass
    def save(self, order: Order) -> None:
        pass

# 基础设施层：实现
class SqlOrderRepository(OrderRepository):
    def __init__(self, session):
        self.session = session
    
    def find_by_id(self, order_id):
        return self.session.query(Order).filter_by(id=order_id).first()
    
    def save(self, order):
        self.session.add(order)
        self.session.commit()
```

### 实战 2：避免仓储的常见错误

```
错误 1：仓储返回实体而非聚合
  - 仓储应该按聚合根返回
  - 客户端不应访问内部实体

错误 2：仓储有业务逻辑
  - 仓储只做存取
  - 业务逻辑在领域层

错误 3：仓储变成万能服务
  - 仓储只做持久化
  - 不做缓存/消息/计算
```

### 实战 3：仓储的测试

```python
# 用内存实现做测试
class InMemoryOrderRepository(OrderRepository):
    def __init__(self):
        self.orders = {}
    
    def find_by_id(self, order_id):
        return self.orders.get(order_id)
    
    def save(self, order):
        self.orders[order.id] = order

# 单元测试
def test_order_confirm():
    repo = InMemoryOrderRepository()
    order = Order.create(...)
    order.confirm()
    repo.save(order)
    loaded = repo.find_by_id(order.id)
    assert loaded.status == "CONFIRMED"
```

## 性能指标

| 指标 | 衡量 |
|---|---|
| **仓储数量** | 仓储数 ≈ 聚合类型数（应该 1:1）|
| **查询性能** | findById 时间、findAll 时间 |
| **仓储职责** | 仓储方法平均复杂度（应该低）|
| **N+1 问题** | 多少查询有 N+1 问题 |

## 边界判断

**何时用仓储**：
- 有聚合根
- 需要持久化
- 多个聚合类型

**何时不用仓储**：
- 简单的 CRUD（用 DAO）
- 单一聚合类型（直接用 ORM）
- 读多写少的报表（用专门的查询服务）

**何时拆仓储**：
- 聚合类型差异大
- 性能要求不同
- 持久化机制不同

## 与现有 L 层的关系

| L 层位置 | Ch 12 关系 |
|---|---|
| modeling/03-tactical/repository-factory.md | 仓储基础 ✓ |
| implementation/04-deployment/db-migration.md | 数据库迁移 |
| **新增 repository-vs-dao.md** | **Repository vs DAO 区分** |
| **新增 repository-implementation-patterns.md** | **多种实现模式** |

## 待升格

**Ch 12 提供的 2 个新方法论值得升格**：

### 升格 1：Repository vs DAO
- **位置**：`modeling/03-tactical/repository-vs-dao.md`
- **价值**：★★★（概念区分）
- **核心**：业务概念 vs 技术概念的清晰边界

### 升格 2：仓储实现模式
- **位置**：`modeling/03-tactical/repository-implementation-patterns.md`
- **价值**：★★★（实现参考）
- **核心**：不同 ORM/数据库的仓储模式

## 状态

**当前状态**：Ch 12 draft 已完成。

## 看不见的地方

### 失效模式 1：仓储返回实体暴露持久化细节

**症状：仓储返回 Entity 但 Entity 含 ORM 注解 → 业务层被 ORM 污染。根因：分层不清。修复：实体 POJO 化，ORM 注解放 Entity ↔ DO 转换层。**

### 失效模式 2：仓储变成万能 DAO

**症状：仓储方法 findByXxx 有几十种 → 性能差。根因：把所有查询塞仓储。修复：仓储只提供聚合根的标准 CRUD，复杂查询走专门的 Query Service。**

### 失效模式 3：跨聚合查询通过仓储

**症状：订单仓储 join 用户表 → 强耦合。根因：未识别聚合边界。修复：跨聚合用 ID 引用 + 单独查询服务，不在仓储 JOIN。**

### 失效模式 4：仓储缓存策略混乱

**症状：缓存一致性破坏，脏数据。根因：缓存策略和业务变更不同步。修复：识别缓存边界（聚合根粒度），失效模式用事件驱动。**

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-04-encounter** | 强 | 仓储 = 业务与存储 "照面"的接口——隔离业务与持久化 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **change-management** | 中 | 仓储 = 持久化变更边界——换 ORM 不影响业务 |

### 与 IDDD 其他章对位

Ch 10 聚合（仓储按聚合根组织）

### 与 EDM 对位

Ch 7 状态物化（仓储 = 事件投影到存储）

## 状态

**当前状态**：Ch V4 范本升级完成（V2 → V4：补"失效模式"+"相关节点"）。
