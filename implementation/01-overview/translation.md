---
title: L2↔L3↔L4 翻译表
type: overview
layer: L3
group: overview
status: mature
confidence: ★★★★★
source: 自建（基于 4 本原书 + V2 节点映射）
last_updated: 2026-06-23
related:
  - /design/01-overview/translation/
  - /operation/01-overview/translation/
---

# L2↔L3↔L4 翻译表

> **L2 给结构，L3 给代码，L4 给运营**。本表把 L2 的设计产物翻译为 L3 的实现产物，再翻译为 L4 的运营产物。

## L2 设计产物 → L3 实现产物 → L4 运营产物

| L2 设计 | L3 实现 | L4 运营 |
|---|---|---|
| **架构风格（微服务）** | 独立代码库 + 独立部署 | 独立服务监控 + SLO |
| **接口契约** | API 客户端 + Schema 文件 | 契约兼容性监控 |
| **Saga 模式** | Saga Orchestrator + Outbox Table | Saga 失败率 + 超时率 |
| **CQRS** | 写模型 + 读模型 + 投影器 | 读写延迟差 + 投影滞后 |
| **事件驱动** | Event Bus + Topic | 事件吞吐 + DLQ 监控 |
| **ACL** | Adapter 类 + Translation Layer | ACL 转换错误率 |
| **可观测性设计** | Tracing + Logging + Metrics | SLO 仪表盘 |
| **可维护性度量** | 测试覆盖 + 静态分析 | 变更前置时间 + 故障率 |

## 反向翻译（L4 → L3 → L2）

| L4 运营 | L3 实现体现 | L2 设计意图 |
|---|---|---|
| SLO 违反告警 | Service Level Indicator 代码 | 质量属性选型 |
| 故障率上升 | Bug 数 + Hotfix 频率 | 可维护性 |
| 部署前置时间 | CI/CD 流水线耗时 | 架构独立部署能力 |
| 反馈环时长 | 数据采集 → 决策延迟 | 控制论反馈环 |

## 关键洞察

> 翻译不是"1:1"——**L3 实现可能让 L2 设计意图失效**——
> - L2 选了"独立部署" → L3 用了共享数据库 → 独立部署失效
> - L2 选了"事件最终一致" → L3 用了同步 RPC → 最终一致失效
> L4 运营指标是**L2 设计意图有没有真正落地的检验**。

## 相关链接

- [L2 翻译表](/design/01-overview/translation.md)——上游翻译
- [L3 入口](/implementation/01-overview/)——L3 是什么
- [L4 入口](/operation/01-overview/)——L4 是什么
- [V3 世界观骨架](/worldview/)——五节点共用的元模型
