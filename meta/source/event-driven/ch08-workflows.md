---
title: Ch 8 - 构建工作流
type: concept
layer: meta-source
group: event-driven
status: draft
confidence: ★★★★★
source: Building Event-Driven Microservices Ch 8
last_updated: 2026-06-22
---

# Ch 8 - 构建工作流

## 一句话

**Choreography = 事件驱动 + 隐式协调；Orchestration = 中央协调器；选择取决于工作流复杂度**

## 核心论点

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

### 3. Choreography vs Orchestration 决策

| 维度 | Choreography | Orchestration |
|---|---|---|
| 工作流复杂度 | 低 | 高 |
| 修改频率 | 低 | 高 |
| 团队数量 | 多 | 少 |
| 故障容忍 | 高 | 中 |
| 可观测性 | 低 | 高 |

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

**类型**：
- Orchestrated Saga：中央协调
- Choreographed Saga：事件驱动协调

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

## 升格候选

**★★★★ event-driven-workflow.md**：Choreography vs Orchestration 决策 + Saga 模式

## 与 cybernetics 对位

- Choreography = Ch 21 多级分散协调（无中心）
- Orchestration = Ch 4 §4.6 反馈控制（有中心）
- Saga = Ch 6 §6.7 耦合利用（耦合用于补偿）

## 与 IDDD 对位

- Saga = IDDD Ch 13 集成模式 + IDDD Ch 14 应用服务
- 关联 ID = IDDD Ch 10 聚合根 ID（业务标识）

## 状态

Ch 8 draft 完成。
