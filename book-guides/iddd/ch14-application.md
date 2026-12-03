---
title: IDDD Ch 14 - 应用层
type: concept
layer: meta
group: iddd-book
status: draft
confidence: ★★★★
source: Implementing Domain-Driven Design Ch 14
last_updated: 2026-06-22
related:
  - /implementation/02-code/domain-service-event
  - /design/04-patterns/saga
---

# IDDD Ch 14 - 应用层

## 一句话

**应用层 = 用例编排**——它不包含业务规则，只负责把领域对象组合成可执行业务流程。

## Vernon 原话核心

> Vernon Ch 14 引言：
> "Any program is only as good as it is useful. —Linus Torvalds"

> Vernon Ch 14：
> "A domain model often lives at the heart of an application. The application may have a **user interface** that presents concepts of the domain model and allows the user to perform various actions on the model. The user interface will make use of **application-level services** that coordinate use case tasks, manage transactions, and assert necessary security authorizations."

> Vernon Ch 14：
> "Sometimes we work on models that exist to support applications. This is true of the **Identity and Access Context**."

## 核心论点

### 1. 应用层的职责

```
应用层 = 用例编排层
  - 接收用户/外部请求
  - 协调领域对象
  - 管理事务
  - 处理安全/权限
  - 不包含业务规则
```

**关键原则**：
> "**Application services are thin**. They just coordinate. **Business logic lives in the domain layer**."

### 2. 应用服务 vs 领域服务

| 维度 | 应用服务 | 领域服务 |
|---|---|---|
| **职责** | 用例编排 | 业务规则 |
| **位置** | 应用层 | 领域层 |
| **状态** | 无状态 | 无状态 |
| **依赖** | 仓储、领域服务、基础设施 | 实体、值对象 |
| **方法粒度** | 用例级别（动词性） | 业务级别（领域操作）|
| **事务边界** | 在此管理 | 不管理 |

**例**：
```python
# 应用服务：用例编排
class OrderApplicationService:
    def place_order(self, command: PlaceOrderCommand):
        # 1. 查询聚合
        order = Order.create(...)
        # 2. 业务规则（在 Order 内）
        order.place()
        # 3. 持久化
        self.order_repo.save(order)
        # 4. 发布事件
        self.event_publisher.publish(OrderPlaced(order.id))

# 领域服务：业务规则
class PricingService:
    def calculate(self, items, customer):
        # 业务规则（折扣、税费等）
        return price
```

### 3. 应用层的组成

```
应用层：
  - 应用服务（Application Services）
  - 数据传输对象（DTO）
  - 命令对象（Command）
  - 查询对象（Query）
  - 事件处理器
  - 集成端点（REST 控制器、消息监听器）
```

### 4. DTO（数据传输对象）

```
DTO = 跨层数据传输
  - 简化模型
  - 减少耦合
  - 隐藏内部结构
  
反模式：
  - 直接暴露领域实体给 UI
  - 用一个 DTO 给所有场景
```

### 5. 用例组合

Vernon 讨论**多模型组合**：

```
场景：
  - UI 需要展示订单详情
  - 订单详情 = 订单 + 客户 + 商品 + 物流
  - 这些在不同的 BC
  
方案：
  - 应用服务组合多个 BC 的数据
  - 用专门的 DTO 聚合
  - 不让 UI 直接调用多个 BC
```

### 6. 应用层的依赖

```
应用层依赖：
  - 领域层（实体、领域服务、仓储接口）
  - 基础设施层（仓储实现、消息、邮件等）
  - 不依赖其他 BC 的内部
  
反模式：
  - 应用层跨 BC 访问数据
  - 应用层直接访问数据库
```

## 业务实践

### 实战 1：应用服务模板

```python
class TransferMoneyApplicationService:
    def transfer(self, command: TransferMoneyCommand):
        # 1. 加载聚合
        from_account = self.account_repo.find_by_id(command.from_account_id)
        to_account = self.account_repo.find_by_id(command.to_account_id)
        
        # 2. 业务逻辑（领域层）
        self.transfer_service.transfer(from_account, to_account, command.amount)
        
        # 3. 持久化
        self.account_repo.save(from_account)
        self.account_repo.save(to_account)
        
        # 4. 事件发布
        self.event_publisher.publish(
            MoneyTransferred(from_account.id, to_account.id, command.amount)
        )
```

### 实战 2：避免贫血应用层

```
反模式：应用服务做所有事
  - 业务逻辑在应用服务
  - 领域对象只存数据
  
正模式：薄应用层
  - 应用服务只编排
  - 业务逻辑在领域层
  - 领域对象丰富行为
```

### 实战 3：处理跨 BC 查询

```
场景：UI 展示订单详情（含跨 BC 数据）

方案 1：客户端组合（不推荐）
  - UI 调用多个 BC
  - 网络多次请求
  - 性能差
  
方案 2：应用层组合（推荐）
  - 一个专门的"查询应用服务"
  - 内部调用多个 BC（异步并行）
  - 聚合为 DTO 返回
  
方案 3：CQRS（高级）
  - 单独的读模型
  - 通过事件同步
  - 性能最优
```

## 性能指标

| 指标 | 衡量 |
|---|---|
| **应用服务平均行数** | 薄应用服务应该 < 30 行 |
| **业务逻辑下沉率** | 多少业务逻辑在领域层 vs 应用层 |
| **DTO 数量** | 合理的 DTO 拆分（不过度）|
| **用例组合延迟** | 跨 BC 组合查询的延迟 |

## 边界判断

**何时用应用服务**：
- 任何用户用例
- 任何外部调用入口
- 跨 BC 协调

**何时升级到 Saga**：
- 跨 BC 业务事务
- 多个 BC 协调
- 需要补偿机制

**何时升级到 CQRS**：
- 读多写少
- 复杂查询
- 性能要求极高

## 与现有 L 层的关系

| L 层位置 | Ch 14 关系 |
|---|---|
| implementation/02-code/domain-service-event.md | 领域服务基础 ✓ |
| design/04-patterns/saga.md | Saga 模式 ✓ |
| **新增 application-vs-domain-service.md** | **应用 vs 领域服务** |
| **新增 use-case-orchestration.md** | **用例编排模式** |

## 待升格

**Ch 14 提供的 2 个新方法论值得升格**：

### 升格 1：应用服务 vs 领域服务
- **位置**：`implementation/02-code/application-vs-domain-service.md`
- **价值**：★★★★（边界清晰）
- **核心**：用例编排 vs 业务规则

### 升格 2：用例编排模式
- **位置**：`implementation/02-code/use-case-orchestration.md`
- **价值**：★★★（实现模式）
- **核心**：薄应用服务 + 跨 BC 组合查询

## 状态

**当前状态**：Ch 14 draft 已完成。
**关键发现**：**Ch 14 强调的"薄应用服务 + 厚领域"是 DDD 的核心**——很多团队做反了。

## 看不见的地方

### 失效模式 1：应用层包含业务规则

**症状：业务校验、业务计算在应用服务 → 规则散落。根因：分层不清。修复：业务规则下沉到领域层，应用层只编排。**

### 失效模式 2：应用服务一个方法一个事务

**症状：每个应用方法一个 @Transactional → 事务边界混乱。根因：事务边界按方法而非业务。修复：事务边界按业务用例，一个用例一个事务。**

### 失效模式 3：应用服务变成万能 Facade

**症状：应用服务 100+ 方法 → 难维护。根因：未按业务用例拆分。修复：每个应用服务对应一个用例（或一组紧密相关用例）。**

### 失效模式 4：应用层处理用户界面逻辑

**症状：应用层处理表单验证、UI 错误信息 → UI 逻辑污染业务。根因：分层不清。修复：UI 逻辑在表现层，应用层只处理业务用例。**

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-02-emergence-action** | 强 | 应用服务 = "涌现作为"的编排者——组合领域对象完成用例 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **value-stream** | 中 | 应用服务 = 价值流的执行节点——驱动业务流前进 |

### 与 IDDD 其他章对位

Ch 7 领域服务（应用 vs 领域）

### 与 EDM 对位

Ch 13 同步 API（应用服务暴露为同步 API）

## 状态

**当前状态**：Ch V4 范本升级完成（V2 → V4：补"失效模式"+"相关节点"）。
