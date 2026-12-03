---
title: EDM Ch 13 - 集成事件驱动与请求响应
type: concept
layer: meta
group: event-driven-book
status: mature
confidence: ★★★★★
source: Building Event-Driven Microservices Ch 13
last_updated: 2026-06-27
related:
  - /engineering/value-stream
  - /book-guides/iddd/ch13-integrating-bc
---

# EDM Ch 13 - 集成事件驱动与请求响应

## 一句话

**混合架构 = 异步事件流 + 同步 API Gateway = 兼顾解耦与用户体验；适用大多数生产系统的现实选择。**

## 这本书在这一章说了什么

Bellemare Ch 13 解决"纯事件驱动难用，纯 REST 又不解耦"的现实困境——给出混合架构作为平衡方案。

**核心论点 4 个**：
1. 为什么需要混合架构
2. API Gateway 作为统一入口
3. 同步 API 与异步事件协作模式
4. 同步 API 触发异步事件的模式

## 是什么

### 1. 为什么需要混合架构

```
纯事件驱动的局限：
  - 用户查询当前状态需等待事件流（不友好）
  - 部分客户端不支持长连接
  - 调试不直观

纯同步的局限：
  - 紧耦合、失败级联
  - 不能物化历史
  - 团队独立演化难

混合 = 取两者之长
```

### 2. API Gateway 作为统一入口

```
客户端 → API Gateway
           ├→ 同步 API（订单查询、状态获取）
           └→ 异步事件（订单变更、状态推送）
```

**API Gateway 责任**：
- 路由（哪个服务处理）
- 鉴权（统一认证）
- 限流（保护下游）
- 聚合（多服务组合响应）

### 3. 同步 API 与异步事件协作模式

```
模式 1：API 触发 + 事件广播
  客户端 → POST /orders → 订单服务
                     ↓ 写 DB
                     ↓ 发 OrderCreated 事件
           库存/支付服务订阅

模式 2：API 查询 + 事件物化
  客户端 → GET /orders/:id → 订单服务（本地物化视图）
                              ↑ 由 OrderCreated 事件增量更新

模式 3：API 同步 + 事件异步补偿
  客户端 → POST /orders → 同步创建订单
                     ↓ 异步发补偿事件（库存/支付）
           客户端立即收到"已下单"，后续通过事件查询
```

### 4. 同步 API 触发异步事件的模式

```
模式 A：API 内部发事件（Outbox Pattern）
  API 处理器 → 写业务表 + 写 outbox 表（同事务）
            ↓
  后台 Poller → 读 outbox → 发到 Kafka
            ↓
  删除 outbox 记录

模式 B：API 内部直发事件（双写）
  API 处理器 → 写业务表 + 发 Kafka
  风险：事务边界不一致

模式 C：CDC（参考 Ch 4）
  API 处理器 → 写业务表
            ↓
  CDC 工具 → 读 binlog → 发 Kafka
```

**Outbox 是最稳妥方案**：事务一致性 + 事件可靠投递。

## 为什么

### 为什么纯事件驱动不够？

**用户场景**：用户提交订单后想看"订单状态"——如果纯事件驱动，客户端订阅事件流 → 用户体验差 + 客户端兼容性差。

**实际**：用户提交订单 → 同步 API 立即返回"已下单" + 异步发事件给下游 → 兼顾用户体验 + 解耦。

### 为什么 API Gateway 必要？

**根因**：客户端不应知道微服务拓扑。

**反例（无 Gateway）**：客户端直连 5 个微服务 → 任一微服务迁移 IP/端口 → 客户端崩溃。

**有 Gateway**：客户端只连 Gateway → Gateway 路由 → 微服务自由迁移。

### 为什么 Outbox 优于双写？

**双写**：写 DB + 发 Kafka 在两个事务 → 一致性灾难（参考 Ch 4 失效模式）。
**Outbox**：写 DB + 写 Outbox 在同一事务 → 后台 poller 可靠发 Kafka → 一致性保证。

## 怎么做

### Step 1：设计 API Gateway 路由

```yaml
# Kong / Nginx 示例
routes:
  - path: /api/orders
    upstream: order-service:8080
    methods: [GET, POST]
  - path: /api/inventory
    upstream: inventory-service:8080
    methods: [GET, POST]
  - path: /api/payments
    upstream: payment-service:8080
    methods: [GET, POST]
```

### Step 2：实施 Outbox Pattern

```sql
-- outbox 表
CREATE TABLE outbox (
  id BIGSERIAL PRIMARY KEY,
  aggregate_id VARCHAR(255) NOT NULL,
  event_type VARCHAR(255) NOT NULL,
  payload JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  published_at TIMESTAMP NULL
);
```

```python
# 业务事务
def create_order(order_request):
    with db.transaction():
        # 写业务表
        order_id = db.execute(
            "INSERT INTO orders (...) VALUES (...)", order_request
        )
        # 写 outbox（同事务）
        db.execute(
            "INSERT INTO outbox (aggregate_id, event_type, payload) VALUES (%s, %s, %s)",
            (order_id, "OrderCreated", json.dumps(order_request))
        )

# 后台 Poller
def publish_outbox():
    while True:
        events = db.query(
            "SELECT * FROM outbox WHERE published_at IS NULL LIMIT 100"
        )
        for event in events:
            kafka.send(event.event_type, event.payload)
            db.execute(
                "UPDATE outbox SET published_at = NOW() WHERE id = %s",
                event.id
            )
        time.sleep(1)
```

### Step 3：API 同步 + 异步响应

```python
# 同步 API：立即返回 + 异步处理
@app.post("/api/orders")
def create_order(order_request):
    order_id = order_service.create(order_request)  # 同步写 DB + Outbox
    # 立即返回（不等下游处理）
    return {"order_id": order_id, "status": "PROCESSING"}, 202

# 异步事件：下游服务消费
# 库存服务订阅 OrderCreated → 扣库存 → 发 InventoryReserved
# 支付服务订阅 OrderCreated → 异步扣款 → 发 PaymentProcessed

# 客户端查询状态
@app.get("/api/orders/:id")
def get_order(order_id):
    # 读本地物化视图（含事件增量更新结果）
    return order_service.get_materialized(order_id)
```

### Step 4：API Gateway 限流

```yaml
# Kong 限流插件
plugins:
  - name: rate-limiting
    config:
      minute: 100
      policy: local
```

## 什么时候用 / 什么时候不用

### 用混合架构的 2 大场景

| 场景 | 关键判断 |
|---|---|
| **需要兼顾用户体验 + 系统解耦** | 同步 API 友好 + 异步事件解耦 |
| **生产系统的现实选择** | 纯事件驱动太激进 + 纯同步太耦合 |

### 不用混合架构的 2 大场景

| 场景 | 原因 | 替代 |
|---|---|---|
| **纯内部系统 + 异步优先** | API Gateway 是开销 | 纯事件驱动 |
| **用户量大 + 极简单 CRUD** | API Gateway 是瓶颈 | 纯 REST + CDN |

## 看不见的地方

### 失效模式 1：API Gateway 单点故障

**症状**：Gateway 挂了 → 所有请求失败 → 业务停滞。

**根因**：Gateway 是流量入口 → 单点故障 = 全局故障。

**修复**：Gateway 多副本 + 健康检查 + 故障转移 + 熔断。

### 失效模式 2：Outbox 表膨胀

**症状**：outbox 表无限增长 → 数据库性能下降 → 业务写入变慢。

**根因**：poller 发布后未删除 + 无 TTL 清理。

**修复**：定期清理已发布事件（保留审计期） + 分区表 + 异步归档。

### 失效模式 3：同步 API 返回异步未完成状态

**症状**：用户调用 POST /orders 立即收到"已下单" → 实际上库存未扣 → 用户困惑。

**根因**：API 返回成功但实际业务未完成。

**修复**：明确状态机（PROCESSING / CONFIRMED / FAILED）+ 客户端订阅事件 + WebSocket 推送。

### 失效模式 4：API Gateway 与微服务版本不一致

**症状**：Gateway 路由到 v2 服务但客户端期望 v1 响应 → 解析失败。

**根因**：Gateway 路由规则与服务版本不同步。

**修复**：Gateway + 服务版本统一管理（Service Mesh / 配置中心）。

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-02-emergence-action** | 中 | 混合架构 = "涌现作为"的现实版本——同步 API + 异步事件双轨 |
| **wonder-04-encounter** | 中 | API Gateway = "照面"基础设施——客户端照面服务的统一入口 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **value-stream** | 强 | 混合架构 = 价值流双通道——API 同步通道 + 事件异步通道 |
| **feedback-mechanisms** | 中 | Outbox poller = 反馈机制——后台定期反馈到事件流 |

### 与 IDDD 对位

| IDDD | EDM |
|---|---|
| Ch 14 应用服务 | Ch 13 同步 API |
| Ch 8 领域事件 | Ch 13 Outbox + 异步事件 |

## 状态

Ch 13 V4 范本升级完成（V2 → V4：补 Bellemare 原话 + 为什么 / 怎么做 / 何时用不用 / 失效模式 / 相关节点）。