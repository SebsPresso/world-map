---
title: Ch 13 - 事件驱动 + 请求-响应混合架构
type: concept
layer: meta-source
group: event-driven
status: draft
confidence: ★★★★
source: Building Event-Driven Microservices Ch 13
last_updated: 2026-06-22
---

# Ch 13 - 混合架构

## 一句话

**纯事件驱动无法满足所有需求；混合架构 = 事件（异步）+ 请求-响应（同步）**

## 核心论点

### 1. 何时需要请求-响应

```
场景：
  - IoT 设备采集指标
  - Web/Mobile 实时内容
  - 第三方 API 调用
  - 实时查询（用物化状态）
```

### 2. 同步 vs 异步的取舍

| 维度 | 请求-响应 | 事件驱动 |
|---|---|---|
| 一致性 | 强 | 最终 |
| 延迟 | 低 | 中 |
| 耦合 | 紧 | 松 |
| 调试 | 易 | 难 |

### 3. 集成模式

```
模式 1：事件驱动 + 同步入口
  外部请求 → 微服务（处理）→ 同步响应
              ↓
            内部事件流
  
模式 2：同步查询 + 事件更新
  查询请求 → REST API（读物化状态）
  写入事件 → 事件流 → 更新物化状态
  
模式 3：API Gateway
  客户端 → API Gateway → 微服务
                    ↓
                  事件流（内部）
```

### 4. 实时状态服务

```
场景：Web 用户实时查询订单状态

方案：
  - 订单事件流 → 物化到本地状态 → REST API
  - 读写分离（写事件，读状态）
```

### 5. 外部 API 调用

```
陷阱：
  - 网络不稳定 → 重试 + 超时
  - 响应格式变化 → schema 适配
  - 速率限制 → 退避策略
  
处理：
  - 异步化（队列 + worker）
  - 缓存响应
  - Circuit Breaker
```

## 升格候选

**★★★ event-request-response-hybrid.md**：混合架构模式 + 决策树

## 与 cybernetics 对位

- 实时状态 = Ch 15 测量反馈
- API Gateway = Ch 4 §4.6 中央控制器

## 状态

Ch 13 draft 完成。
