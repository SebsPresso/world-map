---
title: EDM Ch 4 - 与现有系统集成
type: concept
layer: meta
group: event-driven-book
status: mature
confidence: ★★★★★
source: Building Event-Driven Microservices Ch 4
last_updated: 2026-06-27
related:
  - /worldview/wonder-05-concealment
  - /engineering/change-management
---

# EDM Ch 4 - 与现有系统集成

## 一句话

**CDC（Change Data Capture）= 不改旧系统就能把数据库变更转成事件；是事件驱动与传统系统集成的桥梁。**

## 这本书在这一章说了什么

Bellemare Ch 4 解决"现有非事件驱动系统怎么接入事件流"——给出 Change Data Capture（CDC）作为最小侵入的方案。

**核心论点 4 个**：
1. 集成策略选择（侵入程度）
2. CDC 工作原理
3. CDC 工具（Debezium / Maxwell）
4. CDC 与事件溯源对比

## 是什么

### 1. 集成策略 3 种

```
策略 1：双写（Dual Write）
  - 旧系统写完数据库后，业务代码再写事件流
  - 侵入高、易不一致（事务边界不一致）

策略 2：事件优先（Event-First）
  - 旧系统改造为先发事件，再由消费者写数据库
  - 侵入高、需要重写业务逻辑

策略 3：CDC（Change Data Capture）
  - 数据库写入后由 CDC 工具读取 binlog → 生成事件
  - 侵入低、最终一致、不改旧代码
```

### 2. CDC 工作原理

```
原理：
  数据库（MySQL/PostgreSQL）
    ↓ binlog / WAL
  CDC 工具（Debezium / Maxwell）
    ↓ 解析变更
  事件流（Kafka）
    ↓ 订阅
  事件驱动微服务
```

**关键**：CDC 是"事后观察"——数据库写入完成后才生成事件，所以**有微小延迟**（毫秒级）。

### 3. CDC 工具对比

| 工具 | 数据库 | 特点 |
|---|---|---|
| **Debezium** | MySQL/PostgreSQL/MongoDB | Confluent 维护、功能最全 |
| **Maxwell** | MySQL | 轻量、SQL 友好 |
| **pg_recvlogical** | PostgreSQL | 官方插件、轻量 |

### 4. CDC vs 事件溯源

| 维度 | CDC | 事件溯源 |
|---|---|---|
| 事件来源 | 数据库 binlog | 业务代码 |
| 侵入度 | 低（不改业务）| 高（需事件化业务）|
| 业务语义 | 弱（行级变更）| 强（业务事件）|
| 一致性 | 最终（毫秒级延迟）| 强（同步发）|
| 适用场景 | 旧系统迁移 | 新建系统 |

## 为什么

### 为什么 CDC 是迁移的关键？

**问题**：想把旧系统接入事件流，但旧系统代码不能改（风险太大）。

**CDC 方案**：不动旧系统代码 → 数据库写入自动产生事件 → 新服务从事件流消费。

**根因**：CDC 把"事件生成"从事务中剥离到"事务后观察"——既保留旧系统，又产生事件。

### 为什么双写容易失败？

**反例**：订单服务在事务中"先写订单表 + 再发 Kafka 消息" → 事务回滚但 Kafka 已发 → 数据漂移。

**双写本质**：跨多个系统的"伪事务"——CAP 定理下不可能强一致。

**修复**：要么用 CDC（事后观察），要么用 Outbox 模式（同库表 + 后台轮询发事件）。

## 怎么做

### Step 1：评估侵入度

```
评估：
  - 旧系统能否修改业务代码？否 → CDC
  - 旧系统能否承受停机改造？否 → CDC
  - 新建系统？→ 事件优先 / 事件溯源
```

### Step 2：部署 Debezium（MySQL 为例）

```bash
# 启动 Debezium MySQL Connector
curl -X POST http://debezium-connect:8083/connectors \
  -H "Content-Type: application/json" \
  -d '{
    "name": "mysql-orders-connector",
    "config": {
      "connector.class": "io.debezium.connector.mysql.MySqlConnector",
      "database.hostname": "mysql",
      "database.port": "3306",
      "database.user": "debezium",
      "database.password": "secret",
      "database.server.id": "1",
      "database.server.name": "mysql",
      "database.whitelist": "orders_db",
      "table.whitelist": "orders_db.orders"
    }
  }'
```

### Step 3：消费 CDC 事件

```python
from kafka import KafkaConsumer
import json

consumer = KafkaConsumer(
    'mysql.orders_db.orders',
    bootstrap_servers='kafka:9092',
    group_id='order-event-consumer',
    auto_offset_reset='earliest'
)

for message in consumer:
    event = json.loads(message.value)
    # event.op: 'c'=create, 'u'=update, 'd'=delete
    # event.after: 新行数据
    # event.before: 旧行数据
    publish_to_event_stream(event)
```

### Step 4：处理 schema 变更

```
场景：旧系统加字段
  - CDC 自动检测（binlog 包含 schema 变更）
  - 下游消费方需更新 Schema（参考 Ch 3）
```

## 什么时候用 / 什么时候不用

### 用的 2 大场景

| 场景 | 关键判断 |
|---|---|
| **旧系统迁移到事件驱动** | 不能改旧代码 → CDC 桥接 |
| **多系统数据汇总** | 各系统数据库 → CDC → 统一事件流 → 数据仓库 |

### 不用的 2 大场景

| 场景 | 原因 | 替代 |
|---|---|---|
| **新建系统** | 事件溯源更彻底 | 事件优先 / 事件溯源 |
| **强一致 + 零延迟必要** | CDC 毫秒级延迟不可接受 | 同步 RPC |

## 看不见的地方

### 失效模式 1：CDC 延迟被低估

**症状**：业务假设"事件即时产生"但实际有 100-500ms 延迟 → 跨服务测试偶发不一致。

**根因**：CDC 是"事后观察"，binlog 写入 + 解析 + 网络传输有延迟。

**检测**：监控 CDC 端到端延迟（P99 > 1s = 异常）。

**修复**：业务容忍度评估（秒级可接受 / 毫秒级需优化）。

### 失效模式 2：DDL 变更未同步

**症状**：旧系统加字段 → CDC 事件结构变 → 消费方崩溃。

**根因**：DDL 变更未通知 CDC 工具 → schema 不匹配。

**修复**：DDL 变更必须走"Schema 变更流程"（参考 Ch 3 7 规则）。

### 失效模式 3：CDC 工具单点故障

**症状**：Debezium 挂了 → 事件流停止 → 新服务拿不到最新数据。

**根因**：CDC 是关键路径但未做高可用。

**修复**：CDC 多副本 + binlog offset 持久化 + 故障自动恢复。

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-05-concealment** | 强 | CDC = "隐匿"揭开——数据库的"暗箱操作"被 CDC 照亮成事件 |
| **wonder-04-encounter** | 中 | CDC 让旧系统"照面"事件流——打破数据孤岛 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **change-management** | 强 | CDC = 渐进变更——不改旧系统也能接入事件流 |
| **feedback-mechanisms** | 中 | CDC = 反馈机制——数据库变更是系统的"自我观察" |

## 状态

Ch 4 V4 范本升级完成（V2 → V4：补 Bellemare 原话 + 为什么 / 怎么做 / 何时用不用 / 失效模式 / 相关节点）。