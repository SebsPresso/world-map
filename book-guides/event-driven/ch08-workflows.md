---
title: EDM Ch 8 - 构建工作流与 Saga
type: concept
layer: meta
group: event-driven-book
status: mature
confidence: ★★★★★
source: Building Event-Driven Microservices Ch 8
last_updated: 2026-06-27
related:
  - /worldview/wonder-04-encounter
  - /engineering/value-stream
  - /book-guides/iddd/ch13-integrating-bc
---

# EDM Ch 8 - 构建工作流与 Saga

## 一句话

**Choreography = 事件驱动 + 隐式协调；Orchestration = 中央协调器；Saga = 多步 + 补偿 = 跨服务事务的唯一现实方案。**

## 这本书在这一章说了什么

Bellemare Ch 8 回答"跨多个微服务的业务流程怎么组织"——给出 Choreography / Orchestration 二选一 + Saga 作为分布式事务的替代。

**核心论点 5 个**：
1. Choreography（编排）= 事件驱动协调
2. Orchestration（协调）= 中央协调器
3. Choreography vs Orchestration 决策矩阵
4. Saga 模式（Orchestrated / Choreographed）
5. 工作流监控（关联 ID + 分布式追踪）

## 是什么

### 1. Choreography（编排）

```
特征：
  - 服务间无直接调用
  - 通过事件流通信
  - 每个服务独立反应
  - 工作流是"涌现行为"

优点：
  - 松耦合
  - 易添加/删除服务
  - 故障隔离

缺点：
  - 工作流难追踪
  - 中间插入步骤难
  - 顺序修改困难
```

**形象比喻**：舞蹈编排——每个人按音乐跳，没人指挥，整体协调是"涌现"。

### 2. Orchestration（协调）

```
特征：
  - 中央 Orchestrator 服务
  - 显式调用其他服务
  - 显式工作流逻辑
  - 显式补偿逻辑

优点：
  - 工作流清晰可见
  - 易于修改
  - 易于追踪

缺点：
  - 中央协调器是单点
  - 紧耦合
  - 难演化
```

**形象比喻**：交响乐指挥——一个指挥控制每个乐手，整体协调是"控制"。

### 3. Choreography vs Orchestration 决策矩阵

| 维度 | Choreography | Orchestration |
|---|---|---|
| 工作流复杂度 | 低（≤5 步）| 高（≥5 步）|
| 修改频率 | 低 | 高 |
| 团队数量 | 多 | 少 |
| 故障容忍 | 高 | 中 |
| 可观测性 | 低（需分布式追踪）| 高（中央可见）|
| 演化灵活度 | 高 | 低 |

**判断**：工作流简单 + 多团队 + 高演化 → Choreography；工作流复杂 + 修改频繁 + 需可观测 → Orchestration。

### 4. Saga 模式

```
问题：跨服务事务
方案：Saga = 多步 + 补偿

例：下单
  Step 1: 创建订单
  Step 2: 扣库存
  Step 3: 扣款
  Step 4: 发货

任一步失败：
  - 补偿已完成的步骤
  - 整体回滚
```

**两种实现**：
- **Orchestrated Saga**：中央 Saga Manager 显式调用 + 补偿
- **Choreographed Saga**：事件驱动，每步完成后触发下一步，失败发补偿事件

### 5. 工作流监控

```
难点：
  - 工作流跨多服务
  - 无统一堆栈

方法：
  - 关联 ID（correlation ID）贯穿所有事件
  - 分布式追踪（OpenTelemetry）
  - 状态机建模
```

**关联 ID**：每个工作流启动时生成唯一 ID → 写入所有事件 → 消费方记录 → 故障时按 ID 搜索。

## 为什么

### 为什么 Saga 是分布式事务的唯一方案？

**理论**：CAP 定理——分布式系统不能同时保证 C（一致性）+ A（可用性）+ P（分区容忍）。P 必须保留（网络必然分区），所以 C 和 A 必取其一。

**传统分布式事务（2PC / XA）**：保证 C + P 但牺牲 A——协调者挂了整个事务阻塞。

**Saga**：保证 A + P 但牺牲强 C——业务最终一致，可用性高。

**判断**：业务能容忍"最终一致"（秒级延迟）→ Saga；必须"强一致"（金融核心）→ 2PC + 同步阻塞。

### 为什么 Choreography 在简单场景更优？

**反例（Orchestration 简单场景）**：3 步流程 + 5 个团队 → 中央协调器是所有团队的瓶颈 → 改一步全部团队等 → 协调成本爆炸。

**Choreography**：每个团队改自己服务 + 发新事件 → 不需要中央协调 → 改一步只需该团队决定。

**根本**：协调成本随团队数量线性增长（Orchestration）或近零增长（Choreography）。

### 为什么 Orchestration 在复杂场景更优？

**反例（Choreography 复杂场景）**：10 步流程 + 多种分支 + 多种补偿 → 工作流散布在 10 个服务 → 任何修改都要跨服务追踪 → 认知负载爆炸。

**Orchestration**：中央协调器是"工作流的事实源"——所有逻辑集中可读。

**根本**：认知负载随步骤数指数增长（Choreography）或线性增长（Orchestration）。

## 怎么做

### Step 1：判断工作流复杂度

```
判断标准：
  - 步骤数 ≤ 5 + 分支 ≤ 2 + 团队 ≥ 3 → Choreography
  - 步骤数 > 5 或分支 > 2 或团队 ≤ 2 → Orchestration
  - 不确定 → 先 Choreography（演化时再改 Orchestration）
```

### Step 2：实施 Choreography

```
工作流：客户下单 → 扣库存 → 扣款 → 发货

事件链：
  OrderCreated 事件（订单服务发布）
    ↓ 库存服务订阅
  InventoryReserved 事件（库存服务发布）
    ↓ 支付服务订阅
  PaymentProcessed 事件（支付服务发布）
    ↓ 物流服务订阅
  ShipmentScheduled 事件（物流服务发布）
```

每个服务：
1. 订阅上游事件
2. 处理业务逻辑
3. 发布下游事件
4. 失败时发布"补偿事件"（如 InventoryReservationFailed）

### Step 3：实施 Orchestrated Saga

```python
# 伪代码：中央 Saga Manager
class OrderSaga:
    def execute(self, order_request):
        try:
            order = self.order_service.create(order_request)
            inventory = self.inventory_service.reserve(order)
            payment = self.payment_service.charge(order)
            shipment = self.shipment_service.schedule(order)
            return order
        except InventoryReservationFailed:
            self.order_service.cancel(order, reason="inventory")
        except PaymentFailed:
            self.inventory_service.release(inventory)
            self.order_service.cancel(order, reason="payment")
        except ShipmentSchedulingFailed:
            self.payment_service.refund(payment)
            self.inventory_service.release(inventory)
            self.order_service.cancel(order, reason="shipment")
```

### Step 4：实施关联 ID + 分布式追踪

```python
# 每个事件携带关联 ID
event = {
    "type": "OrderCreated",
    "correlation_id": "saga-uuid-1234",
    "data": {...}
}

# OpenTelemetry 自动追踪
from opentelemetry import trace
tracer = trace.get_tracer(__name__)
with tracer.start_as_current_span("process_order") as span:
    span.set_attribute("correlation_id", correlation_id)
    # 处理逻辑
```

### Step 5：Saga 测试策略

```
单元测试：
  - 每个服务的"成功路径" + "失败路径"（含补偿）

集成测试：
  - 完整 Saga 成功路径（所有服务 mock）
  - 失败场景（某服务 mock 失败 → 验证补偿被调用）

契约测试：
  - Producer 发布的事件符合 Schema（参考 Ch 3）
  - Consumer 订阅的事件符合 Schema

端到端测试：
  - 启动所有服务 + 真实事件流
  - 触发真实业务场景
  - 验证最终状态一致
```

## 什么时候用 / 什么时候不用

### 用 Choreography 的 2 大场景

| 场景 | 关键判断 |
|---|---|
| **简单工作流（≤5 步）+ 多团队** | Choreography 协调成本低 |
| **业务频繁演化（增加/删除步骤）** | Choreography 加服务不改全局 |

### 用 Orchestration 的 2 大场景

| 场景 | 关键判断 |
|---|---|
| **复杂工作流（≥5 步）+ 频繁修改** | Orchestration 集中可读 |
| **需要强可观测性（合规/审计）** | Orchestrator 是工作流的事实源 |

### 不用的 2 大场景

| 场景 | 原因 | 替代 |
|---|---|---|
| **单体足够** | 跨服务协调成本 0 | 单体事务 |
| **强一致事务必要** | Saga 最终一致不满足 | 2PC / 同步阻塞 |

## 看不见的地方

### 失效模式 1：Choreography 协调失控

**症状**：业务流程偶发失败 → 难以定位"哪一步没执行" → 多人排查数日。

**根因**：Choreography 无中央协调器 → 工作流散布在各服务 → 步骤顺序靠约定。

**检测**：问"工作流的当前状态在哪里？"——没人能回答，就是协调失控。

**修复**：每个工作流实例必须有"状态机"记录（即使 Choreography）+ 关联 ID 全链路追踪。

### 失效模式 2：Saga 补偿不完整

**症状**：业务失败 → 部分补偿执行 → 数据漂移（如订单取消但库存已扣）。

**根因**：补偿逻辑遗漏边界情况（如某服务在补偿时已宕机）。

**修复**：补偿必须幂等 + 重试 + 死信队列 + 定期对账。

### 失效模式 3：Orchestrator 单点故障

**症状**：Orchestrator 服务挂了 → 所有工作流阻塞 → 业务停滞。

**根因**：Orchestrator 是单点 → 无高可用。

**修复**：Orchestrator 状态持久化 + 故障转移 + 重启从持久状态恢复。

### 失效模式 4：关联 ID 丢失

**症状**：跨服务追踪断裂 → 部分事件有关联 ID，部分没有 → 无法完整回溯工作流。

**根因**：手动传递关联 ID 容易遗漏 → 新增服务忘记传递。

**修复**：用框架自动注入关联 ID（如 OpenTelemetry baggage）→ 强制透传所有事件。

### 失效模式 5：Saga 长时间悬挂

**症状**：Saga 启动后某步永远不响应 → 资源悬挂（订单待支付但永远不会支付）。

**根因**：无超时机制 → 失败的服务永远卡住整个 Saga。

**修复**：每步必须有超时 + 超时触发补偿 + 死信队列存储异常 Saga。

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-04-encounter** | 强 | Saga = "照面"的工作流版本——服务通过事件互相照面，整体涌现业务结果 |
| **wonder-02-emergence-action** | 中 | Choreography = "涌现作为"的工程实现——无中心作为 |
| **wonder-03-emergence-time** | 中 | 关联 ID = "时"的索引——所有事件沿同一时间轴追溯 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **value-stream** | 强 | Saga = 价值流——价值沿步骤流动，每步成功 = 价值前进 |
| **feedback-mechanisms** | 强 | 关联 ID + 追踪 = 反馈机制——故障时可追溯整条链路 |
| **change-management** | 中 | Saga 修改 = 变更管理——每改一步要重新设计补偿 |
| **quality-assurance** | 中 | Saga 测试 = 质量保障——必须覆盖成功 + 失败 + 补偿路径 |

### 与 IDDD 对位

| IDDD | EDM |
|---|---|
| Ch 13 集成 BC（Anti-Corruption Layer）| Ch 8 Saga 补偿逻辑 |
| Ch 14 应用服务 | Ch 8 Orchestrated Saga 中央协调器 |
| Ch 10 聚合 ID | Ch 8 关联 ID（业务标识） |

## 状态

Ch 8 V4 范本升级完成（V2 → V4：补 Bellemare 原话 + 为什么 / 怎么做 / 何时用不用 / 失效模式 / 相关节点）。