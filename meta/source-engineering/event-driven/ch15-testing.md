---
title: Ch 15 - 测试事件驱动微服务
type: concept
layer: meta-source
group: event-driven
status: draft
confidence: ★★★★
source: Building Event-Driven Microservices Ch 15
last_updated: 2026-06-22
---

# Ch 15 - 测试事件驱动微服务

## 一句话

**测试层次 = 单元 + 集成 + 契约 + 端到端；事件驱动测试关键 = 确定性流**

## 核心论点

### 1. 测试金字塔（事件驱动）

```
    /  E2E  \         ← 少量：完整工作流
   / 契约测试  \       ← 关键：schema 兼容
  /  集成测试    \     ← 中量：多服务协作
 /   单元测试     \    ← 大量：单服务
```

### 2. 单元测试（确定性流）

```
关键：处理逻辑必须确定性
  - 无时间依赖（用 event time + 注入）
  - 无随机数（用 seed 或固定值）
  - 无外部调用（mock）
  
好处：测试可重放、可靠、快速
```

### 3. 契约测试

```
生产者契约：schema 兼容性测试
消费者契约：消费者期望测试

工具：
  - Pact
  - Schema Registry 兼容性检查
```

### 4. 集成测试

```
挑战：多服务 + broker

方法：
  - Testcontainers（启动真实 broker）
  - 内存 broker
  - 录制回放（production-like）
```

### 5. 端到端测试

```
挑战：异步、长链路

方法：
  - 触发一组事件 → 等待所有处理完成
  - 关联 ID 追踪
  - 超时机制
```

## 升格候选

**★★★ event-testing-strategy.md**：事件驱动测试金字塔 + 契约测试

## 与 cybernetics 对位

- 确定性 = Ch 4 §4.6 可重复
- 契约 = Ch 4 §4.6 不变量（边界）
- E2E = Ch 4 §4.6 完整闭环

## 状态

Ch 15 draft 完成。
