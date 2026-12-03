---
title: 协调偏差 = 内部给定量自整定
type: concept
layer: meta-source
group: cybernetics
status: mature
confidence: ★★★★☆
source: 工程控制论（上册）Ch 6 §6.7
last_updated: 2026-06-22
related: /l4-operation/01-overview/
---

# 协调偏差 = 内部给定量自整定

## 一句话

**SLO 控制器 / 自适应限流 / 自协调的微服务 = 钱学森 §6.7 协调偏差控制在软件工程的形式化。**
核心是：**给定量不是外部固定的，而是根据协调关系与系统实际状态自整定的**。

## 来源（钱学森原文）

> 钱学森 §6.7：
> "在多变量协调控制系统中，给定的不是个别受控量的给定值，
> 而是**各受控量之间的协调关系**。
> 因此，为了保持各受控量之间的协调关系，减少系统实际运行状态对指定协调状态的偏离，
> 需要按'协调偏差'进行反馈闭环控制。
> **'内部'给定量（yi*）是根据给定的协调关系与系统的实际运行状态，
> 考虑稳态与动态品质要求，由系统内部自行整定的，而不是由系统外部给定的。**"

## 核心思想

### 控制论侧

传统反馈控制：

```
外部给定量 X ──→ 偏差 = X - Y ──→ 控制器 C ──→ 执行
                              ↑
                          实际值 Y
```

协调偏差控制：

```
协调关系 f(y1,y2,...,yn) = c
        ↓
内部给定量 yi* = fi(y1,y2,...,yn)   ← 自整定
        ↓
协调偏差 εi = yi* - yi
        ↓
控制器 C ──→ 执行
        ↑
实际值 yi
```

**关键差异**：给定量 yi* 不是外部固定值，而是**根据协调关系 + 系统实际状态自整定**。

### 软件工程侧

传统限流：

```
固定配额 Q ──→ 服务 A 用 Q 个，服务 B 用 Q 个
（外部固定的给定量）
```

自适应限流 / SLO 控制器：

```
协调关系: 整体 SLA = 99.9%
        ↓
内部给定量: 各服务的配额 Q_i* = f_i(整体负载, 各服务状态)   ← 自整定
        ↓
协调偏差: ε_i = Q_i* - Q_i(实际使用)
        ↓
限流控制器 C ──→ 调整各服务配额
        ↑
各服务实际使用
```

**关键差异**：各服务的配额不是外部固定值，而是**根据整体 SLA 和各服务状态自整定**。

## 同构对照

| 控制论 | 软件工程 | 同构 |
|---|---|---|
| 协调关系 f(y1..yn)=c | 整体 SLA / 业务不变式 | 系统稳态约束 |
| 内部给定量 yi* 自整定 | **各服务的自适应配额** | **动态给定量** |
| 协调偏差 εi | 实际状态对不变式的偏离 | 反馈信号 |
| 按协调偏差反馈 | **SLO 控制器** | 自动恢复偏离 SLO 的指标 |
| 协调关系对扰动的不变性 | SLA 对流量波动的鲁棒性 | 抗扰动目标 |

## 软件工程实例

### 实例 1：自适应限流（Adaptive Concurrency Limits）

**传统方案**（固定给定量）：
```python
# 每个服务的固定配额
ORDER_SERVICE_QPS = 1000
PAYMENT_SERVICE_QPS = 500
INVENTORY_SERVICE_QPS = 800
```

**自适应方案**（内部给定量自整定）：
```python
# 整体 SLA 约束
TARGET_LATENCY_P99 = 200  # ms
TARGET_SUCCESS_RATE = 0.999

# 内部给定量自整定
def compute_quota(service, current_load, current_latency):
    if current_latency > TARGET_LATENCY_P99:
        # 整体 SLA 受威胁，降低所有服务配额
        return compute_global_quota(current_load) / len(services)
    else:
        # 整体 SLA 健康，按需分配
        return compute_proportional_quota(service, current_load)
```

**对应钱学森的协调控制**：
- 协调关系：`latency_p99 ≤ 200ms AND success_rate ≥ 99.9%`
- 内部给定量：`quota_i = f_i(整体负载, 各服务状态)`
- 协调偏差：`ε_i = quota_i* - quota_i(实际)`

### 实例 2：Kubernetes HPA（Horizontal Pod Autoscaler）

**传统方案**：固定副本数
**自适应方案**：根据 CPU/Memory/QPS 自整定副本数

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
spec:
  scaleTargetRef: ...
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70  # ← 内部给定量自整定的目标
```

**对应钱学森的协调控制**：
- 协调关系：`CPU 利用率 ≈ 70%`
- 内部给定量：副本数 N* = f(CPU 利用率, 当前负载)
- 协调偏差：`ε = 70% - 实际 CPU%`
- 控制器：增减副本

### 实例 3：数据库连接池自适应

**传统方案**：固定最大连接数
**自适应方案**：根据数据库负载自整定

```python
# 自整定连接池大小
def adjust_pool_size(db_load, current_pool_utilization):
    # 协调关系: 数据库 QPS 不超过阈值
    # 内部给定量: pool_size* = f(db_load, 延迟)
    # 协调偏差: ε = pool_size* - pool_size(当前)
    ...
```

## 软件工程落地（怎么做）

### 第一步：辨识协调关系

问：**这个系统的"业务不变式 / 整体 SLA"是什么？**

**示例**：
- 电商：订单成功率 ≥ 99.9%
- 金融：交易延迟 P99 ≤ 100ms
- 视频：首屏加载 ≤ 1s

### 第二步：辨识受控量

问：**哪些子系统的状态需要被协调？**

**示例**：
- 电商：订单服务、库存服务、支付服务的 QPS / 延迟
- 金融：交易服务、风控服务、清算服务的 TPS / 延迟

### 第三步：设计内部给定量函数

```python
def compute_internal_setpoint(service_state, global_sla):
    """
    自整定给定量
    """
    if global_sla is at risk:
        # SLA 受威胁，降低配额
        return reduce_proportionally(service_state, risk_level)
    elif global_sla is healthy:
        # SLA 健康，按需扩容
        return expand_proportionally(service_state, headroom)
    else:
        # 维持当前
        return service_state.current
```

### 第四步：实现协调偏差反馈

```python
def feedback_controller(setpoint, actual, error_history):
    """
    协调偏差控制
    """
    error = setpoint - actual
    # PID 控制 / 强化学习 / 简单阈值
    adjustment = compute_adjustment(error, error_history)
    return adjustment
```

## 何时此方法论不适用

- **SLA 简单且固定**：协调关系不变，自整定意义不大（直接用固定配额）
- **子系统极少**：1-2 个子系统，自整定开销大于收益
- **实时性极端要求**：自整定有计算延迟（毫秒级以下不适用）
- **状态不可观测**：无法测量当前负载，自整定无从谈起

## 与 Ch 6 §6.3 / §6.7 方法 2 / §6.7 方法 3 的关系

| 方法 | 来源 | 软件工程对位 | 区别 |
|---|---|---|---|
| 互不影响 | §6.3 | 限界上下文 | **完全消除耦合** |
| 保留有益耦合 | §6.7 方法 2 | Context Map 分类 | **保留部分耦合** |
| **协调偏差** | **§6.7 方法 1** | **自适应限流 / SLO 控制器** | **自整定给定量** |
| 外扰补偿 | §6.7 方法 3 | 预判式容错 | 补偿外扰 |

这三种方法是**互补**的，一个复杂的协调控制系统可以同时使用。

## 引用

> 钱学森 §6.7：
> "为了保持各受控量之间的协调关系，减少系统实际运行状态对指定协调状态的偏离，
> 需要按'协调偏差'进行反馈闭环控制。
> **'内部'给定量（yi*）是根据给定的协调关系与系统的实际运行状态，
> 考虑稳态与动态品质要求，由系统内部自行整定的，而不是由系统外部给定的。**"

> 钱学森 §6.7：
> "由于内部给定量（yi*）是各受控量（y1,y2,...,yn）的函数，
> 所以，任何一个受控量的变化，都将使系统重新整定相应的内部给定量，
> 从而，引起协调偏差的重新分配，使其他受控量都向有利于协调的方向变化。
> **因此，各受控量的控制过程不是独立自主的；而是相互影响、相互配合的，
> 这将有助于加快协调过程，提高协调准确度。**"

## 控制论 vs DDD 对位

| 控制论概念 | 软件工程 | 关系 |
|---|---|---|
| 协调关系 f(y)=c | 业务不变式 / SLA | 系统稳态 |
| 内部给定量自整定 | 自适应限流 / HPA / SLO 控制器 | 动态给定量 |
| 协调偏差 εi | 实际状态对 SLA 的偏离 | 反馈信号 |
| 协调偏差反馈 | 自协调控制回路 | 自动恢复 |
| 协调关系对外扰的不变性 | SLA 对流量波动的鲁棒性 | 抗扰动目标 |

**核心洞察**：钱学森的协调偏差控制不是"消除耦合"或"保留耦合"，
而是**让耦合关系本身成为反馈的一部分**——
给定量根据系统实际状态自整定，使系统具备自我协调能力。
这是现代云原生系统（Kubernetes / Service Mesh）的核心理念的数学原型。

## 哲学依据

> **本方法论的哲学根基**：思维模式 3：反馈 + 思维模式 4：优化
>
> 详见 世界观 —— 工程控制论的元哲学。
>
> **工程控制论是技术科学，不是工程技术**（钱学森 §1.1），
> 所有方法论都必须遵循三条核心原则：
> - 原则 1：模型是工具不是现实
> - 原则 2：性能有内在限制（不可能性定理）
> - 原则 3：反馈是控制的核心机制
>
> 以及三种指导：
> - 指导 1：方法论必须可证伪
> - 指导 2：方法论必须有边界
> - 指导 3：方法论必须可组合
