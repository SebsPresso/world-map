---
title: Ch 3 - Communication and Data Contracts
type: concept
layer: meta-source
group: event-driven
status: draft
confidence: ★★★★★
source: Building Event-Driven Microservices Ch 3
last_updated: 2026-06-22
---

# Ch 3 - 通信与数据契约

## 一句话

**Schema = 通信合约；Schema 演化 = 跨版本兼容性；契约不演化 = 系统脆性**

## 核心论点

### 1. 数据契约 2 组件

```
数据契约（Data Contract）：
  - 数据定义（Definition）：字段、类型、结构
  - 触发逻辑（Triggering Logic）：什么业务事件触发了这个事件
```

**关键**：两个组件都会变，但**触发逻辑改变比数据定义改变更危险**（破坏事件原义）。

### 2. 显式 Schema vs 隐式 Schema

```
显式 Schema（推荐）：
  - 用 Avro/Protobuf/JSON Schema 定义
  - 注册到 Schema Registry
  - 代码生成器生成 Producer/Consumer 类
  - 兼容性自动检查

隐式 Schema（反模式）：
  - "tribal knowledge"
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

### 4. Schema 演化规则（具体）

```
安全操作（默认兼容）：
  - 添加新字段（带默认值）
  - 废弃字段（保留但不用）
  
危险操作（需检查）：
  - 删除字段（破坏旧数据）
  - 修改字段语义
  - 改变字段类型
  - 重命名字段（破坏兼容）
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

## 升格候选

**★★★★ schema-evolution-rules.md**：Schema 演化 7 规则 + 决策矩阵

## 与 cybernetics 对位

- Schema 演化 = Ch 4 §4.6 不变量（schema 改变 = 不变量重新定义）
- 兼容性 = Ch 6 §6.3 解耦（解耦演化）
- Schema Registry = Ch 15 测量统一性（标准化测量点）

## 状态

Ch 3 draft 完成。
