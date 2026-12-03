---
title: EDM Ch 3 - 通信与数据契约
type: concept
layer: meta
group: event-driven-book
status: mature
confidence: ★★★★★
source: Building Event-Driven Microservices Ch 3
last_updated: 2026-06-27
related:
  - /engineering/change-management
  - /book-guides/iddd/ch08-domain-events
---

# EDM Ch 3 - 通信与数据契约

## 一句话

**Schema = 通信合约；Schema 演化 = 跨版本兼容性；契约不演化 = 系统脆性。隐式 Schema = 隐性技术债。**

## 这本书在这一章说了什么

Bellemare Ch 3 回答"事件 Producer 和 Consumer 如何对得上话"——给出 Schema 优先 + Schema Registry + 兼容性矩阵的完整方案。

**Bellemare 原话**（Ch 3 引言）：
> "Any implementation of event-based communication between a producer and consumer that lacks an explicit predefined schema will inevitably end up relying on an implicit schema. Implicit data contracts are brittle."

**核心论点 6 个**：
1. 数据契约 2 组件（Definition + Triggering Logic）
2. 显式 Schema vs 隐式 Schema
3. Schema 演化 3 类型（Forward / Backward / Full）
4. Schema 演化 7 规则
5. Schema Registry 作用
6. 代码生成器价值

## 是什么

### 1. 数据契约 2 组件

```
数据契约（Data Contract）：
  - 数据定义（Definition）：字段、类型、结构
  - 触发逻辑（Triggering Logic）：什么业务事件触发了这个事件
```

**关键**：**两个组件都会变，但触发逻辑改变比数据定义改变更危险**——它破坏事件原义（消费者理解的事件含义变了）。

**例**：OrderCreated 事件
- 数据定义：orderId, customerId, items, totalAmount
- 触发逻辑："客户提交订单后立即发送"

如果数据定义改："增加 discount 字段" → 安全（新字段）。
如果触发逻辑改："客户提交订单且支付成功后发送" → 危险（消费者假设"OrderCreated 即代表未支付"，可能错配）。

### 2. 显式 Schema vs 隐式 Schema

```
显式 Schema（推荐）：
  - 用 Avro/Protobuf/JSON Schema 定义
  - 注册到 Schema Registry
  - 代码生成器生成 Producer/Consumer 类
  - 兼容性自动检查

隐式 Schema（反模式）：
  - "tribal knowledge"（口头约定）
  - 每次消费方独立解释
  - 易出错、难演化
```

**Bellemare 原话**：
> "Any implementation of event-based communication between a producer and consumer that lacks an explicit predefined schema will inevitably end up relying on an implicit schema. Implicit data contracts are brittle."

### 3. Schema 演化 3 类型

| 类型 | 含义 | 场景 |
|---|---|---|
| **Forward Compatibility** | 新 schema 写的数据能被旧 schema 读 | Producer 先升级 |
| **Backward Compatibility** | 旧 schema 写的数据能被新 schema 读 | Consumer 先升级 |
| **Full Compatibility** | 双向兼容 | **首选** |

**原则**：可以**放松**兼容性要求（向后），但**收紧**很难（向前）。

### 4. Schema 演化 7 规则

```
安全操作（默认兼容）：
  1. 添加新字段（带默认值）       ← 增加"信息"
  2. 废弃字段（保留但不用）       ← 减少"实现"

危险操作（需检查）：
  3. 删除字段（破坏旧数据）
  4. 修改字段语义
  5. 改变字段类型
  6. 重命名字段（破坏兼容）
  7. 修改触发逻辑（破坏事件原义）
```

### 5. Schema Registry

```
作用：
  - 集中存储所有 schema
  - 版本管理
  - 兼容性检查（升级前自动验证）
  - 代码生成基础

例子：Confluent Schema Registry
```

### 6. 代码生成器

```
工作流：
  Schema 定义 → 代码生成器 → Producer 类 + Consumer 类
                              ↓
                     编译时检查类型
                              ↓
                     运行时序列化
```

**价值**：把 schema 检查从"运行时错误"提升到"编译时错误"。

## 为什么

### 为什么显式 Schema 不可省？

**反例**：生产者 JSON `{"orderId": 123}` 消费者假设 `{"order_id": 123}` → 字段读不到 → 业务失败。

**显式 Schema**：
- Producer 和 Consumer 引用同一个 `.avsc` / `.proto` 文件
- 字段名驼峰 vs 下划线由 Schema 统一
- 新字段加错位置（嵌套层级）由 Schema 检查

**根本**：分布式系统无法靠"沟通"对齐——必须靠"机器可读的契约"对齐。

### 为什么 Full Compatibility 是首选？

**反例**：只 Forward 兼容 → Consumer 必须先升级、Producer 后升级。回滚 Producer 时 → 新数据无法被旧 Consumer 读。

**Full Compatibility**：
- 任意顺序升级
- 任意顺序回滚
- 旧数据 + 新数据都能被新/旧 Consumer 读

**根本**：分布式部署不可能"原子升级"——必须兼容任意顺序。

### 为什么触发逻辑改变比数据定义改变更危险？

**数据定义改变**：增/删字段 → 编译/运行时错误 → 立即可见。
**触发逻辑改变**：事件发送时机改了 → 业务语义变 → 消费者按旧语义处理 → 静默错误。

**例**：OrderCreated 从"提交即发"改成"支付成功发" → 库存服务按"未支付"扣库存 → 实际是"已支付" → 库存超扣。

## 怎么做

### Step 1：定义 Schema（Avro / Protobuf / JSON Schema）

```protobuf
// order_created.proto
syntax = "proto3";

message OrderCreated {
  string order_id = 1;
  string customer_id = 2;
  repeated OrderItem items = 3;
  Money total_amount = 4;
  google.protobuf.Timestamp created_at = 5;
}
```

### Step 2：注册到 Schema Registry

```bash
# Confluent Schema Registry HTTP API
curl -X POST http://schema-registry:8081/subjects/order_created/versions \
  -H "Content-Type: application/vnd.schemaregistry.v1+json" \
  -d '{"schema": "..."}'
```

### Step 3：配置兼容性级别

```bash
# 设置为 BACKWARD（默认）或 FULL
curl -X PUT http://schema-registry:8081/config/order_created \
  -H "Content-Type: application/vnd.schemaregistry.v1+json" \
  -d '{"compatibility": "FULL"}'
```

### Step 4：代码生成 + 类型安全

```bash
# Java + Protobuf
protoc --java_out=./src/main/java order_created.proto

# Python + Avro
avro-tools codegen python order_created.avsc > order_created.py
```

### Step 5：CI 集成兼容性检查

```yaml
# GitHub Actions 示例
- name: Schema Compatibility Check
  run: |
    new_schema=$(cat order_created_v2.avsc)
    curl -X POST http://schema-registry:8081/subjects/order_created/versions \
      -d "{\"schema\": \"$new_schema\"}"
    # 注册成功 = 兼容；失败 = 不兼容
```

## 什么时候用 / 什么时候不用

### 用的 2 大场景

| 场景 | 关键判断 |
|---|---|
| **多团队消费同一事件流** | Producer 不能假设所有 Consumer 同步升级 → Full Compatibility 必须 |
| **事件需要持久 + 重放** | 重放历史数据时 Schema 可能已变 → 必须 Schema 演化规则 |

### 不用的 2 大场景

| 场景 | 原因 | 替代 |
|---|---|---|
| **单 Producer + 单 Consumer + 同代码库** | Schema 是内部类型，不需要跨进程合约 | 直接共享代码类 |
| **消息销毁（通知）** | 不需要重放 → 不需要演化 | Message Broker + 简单 JSON |

## 看不见的地方

### 失效模式 1：隐式 Schema 累积技术债

**症状**：Producer 改字段名没通知 → 多个 Consumer 静默读错字段 → Bug 数月后才暴露。

**根因**：无显式 Schema → "tribal knowledge" 失效。

**检测**：问"Producer 改字段时，系统能否自动检测 Consumer 兼容性？"——不能，就是隐式 Schema。

**修复**：所有跨进程事件必须 Schema Registry + 兼容性检查。

### 失效模式 2：触发逻辑被悄悄修改

**症状**：开发改"消息发送时机"但只动了 1 行代码 → 业务语义变 → 下游服务按错假设处理。

**根因**：触发逻辑不在 Schema 中（无法机器检查），只在代码中。

**修复**：触发逻辑文档化 + 重要事件加"业务测试"（不只单元测试）。

### 失效模式 3：兼容性检查被绕过

**症状**：测试环境跳过 Schema Registry 直连 → 生产环境部署失败。

**根因**：CI 没集成兼容性检查。

**修复**：CI 必须包含 Schema 兼容性测试。

### 失效模式 4：删除字段而不废弃

**症状**：Producer v2 删除字段 → 旧 Consumer 读 null → 业务逻辑 NPE。

**根因**：未做"两步删除"——先废弃（保留字段但不写）+ 后删除（等所有 Consumer 升级后）。

**修复**：删除字段分两步：v1 标记 @Deprecated（保留默认值）+ v2 真正删除（至少 N 个版本后）。

### 失效模式 5：Schema Registry 单点故障

**症状**：Schema Registry 挂了 → Producer 无法发布新版本 → 业务停滞。

**根因**：未考虑 Schema Registry 高可用。

**修复**：Schema Registry 多副本 + 缓存本地 schema 文件（无 Registry 也能编译）。

## 相关节点

### 骨架 A — 世界观

| 节点 | 关联 | 解释 |
|---|---|---|
| **wonder-02-emergence-action** | 中 | Schema = "作为"前的"先行具有"——所有 Producer/Consumer 共享的视域 |
| **wonder-05-concealment** | 中 | 隐式 Schema = "隐匿"——隐性约定看不见但致命 |

### 骨架 B — 工程实践

| 节点 | 关联 | 解释 |
|---|---|---|
| **change-management** | 强 | Schema 演化 = 变更管理的微缩——7 规则就是变更规则 |
| **quality-assurance** | 中 | Schema Registry = 质量保障基础设施——自动化兼容性检查 |
| **feedback-mechanisms** | 弱 | CI Schema 检查 = 反馈机制——演化时立即反馈 |

### 与 IDDD 对位

| IDDD | EDM |
|---|---|
| Ch 8 领域事件定义 | Ch 3 Schema 定义 |
| Ch 8 事件命名约定 | Ch 3 触发逻辑约束 |

## 状态

Ch 3 V4 范本升级完成（V2 → V4：补 Bellemare 原话 + 为什么 / 怎么做 / 何时用不用 / 失效模式 / 相关节点）。