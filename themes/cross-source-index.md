---
title: 四源对位索引 = cybernetics × IDDD × Event-Driven × SE@G
type: overview
layer: cross-layer
group: cross-source
status: mature
confidence: ★★★★★
last_updated: 2026-06-22
related:
  - /themes/
  - /themes/architecture-evolution
  - /themes/data-consistency
---

# 四源对位索引 = cybernetics × IDDD × Event-Driven × SE@G

> 解决什么问题：**L 层 70+ 篇方法论背后是什么源典**——
> 这篇索引建立"每个方法论都来自哪里"的完整谱系。

## 四源定位

### 源典 1：工程控制论（cybernetics, 1954/1980）

| 维度 | 详情 |
|---|---|
| **作者** | 钱学森、宋健 |
| **地位** | **基石**（所有工程学的控制论基础）|
| **世界范围** | 工科学子必读（不限于软件）|
| **覆盖范围** | 数学（建模 + 设计 + 实现 + 运营 + 演化）|
| **L 层贡献** | **49 篇**（覆盖面最广）|
| **业务主题贡献** | **9 篇主题全部对位**（稳定性/演进/可观测/性能/一致性/应急/成本/安全/AI） |

**核心论点**："工程控制论是一门技术科学，不是工程技术"——它是数学原型的工程化形式。

### 源典 2：Implementing Domain-Driven Design（IDDD, 2013）

| 维度 | 详情 |
|---|---|
| **作者** | Vaughn Vernon |
| **地位** | **业务方向延伸**（DDD 战略 + 战术 + 集成）|
| **世界范围** | 软件工程业务建模 |
| **覆盖范围** | 业务边界 + 架构 + 代码 + 集成 |
| **L 层贡献** | **25 篇**（业务 + 战术细节）|

**核心论点**："业务领域是软件的核心"——把业务语言翻译为软件模型。

### 源典 3：Building Event-Driven Microservices（Event-Driven, 2020）

| 维度 | 详情 |
|---|---|
| **作者** | Adam Bellemare |
| **地位** | **基础设施延伸**（事件驱动架构深化）|
| **世界范围** | 微服务架构基础设施 |
| **覆盖范围** | 事件流 + 状态物化 + 工作流 + 集成 |
| **L 层贡献** | **13 篇**（基础设施 + 运维）|
| **业务主题贡献** | **2 主题**：数据一致性（复合+解耦+协调）+ AI 工程化（高延迟分布式组件）|

**核心论点**："事件流是单一事实源"——把 IDDD 的"事件"落实到基础设施。

### 源典 4：Software Engineering at Google（SE@G, 2020）

| 维度 | 详情 |
|---|---|
| **作者** | Titus Winters、Tom Manshreck、Hyrum Wright |
| **地位** | **组织 + 流程 + 工具延伸**（大型软件组织工程化）|
| **世界范围** | 大型软件组织（不限于 Google）|
| **覆盖范围** | 文化 + 团队 + 流程 + 工具 + 演化 |
| **L 层贡献** | **13 篇**（流程 + 组织 + 工具）|
| **业务主题贡献** | **3 主题**：故障应急（5 阶段流程）+ 成本优化（流程文化）+ 安全合规（DevSecOps 流程）|

**核心论点**："Software engineering is programming integrated over time"——时间维度上的工程化。


## L 层 76 篇文档的四源对位

### 业务主题 × 四源对位（9 个主题，2026-06-22 新增）

| 主题 | 主要源典 | 辅助源典 | 控制论对位 | 调用 L 层方法论 |
|---|---|---|---|---|
| [系统稳定性](/themes/system-stability.md) | cybernetics | SE@G（流程）| Ch 3-21（反馈+协调+自适应+冗余）| alert + feedback-loop + bounded-context + redundancy + extremum-seeking |
| [架构演进](/themes/architecture-evolution.md) | cybernetics | IDDD（业务边界）| Ch 21（多级分散）+ Ch 6（解耦）| bounded-context + coupling-tradeoff + large-scale-system + team-topology + conway |
| [可观测性建设](/themes/observability.md) | cybernetics | Event-Driven（关联ID）| Ch 4 §4.6（反馈）+ Ch 15（测量）+ Ch 20（信息论）| information-theory + log-metric-trace + spectral-analysis + wiener-filter + event-observability |
| [性能调优](/themes/performance-tuning.md) | cybernetics | — | Ch 9 §9.4（最优）+ Ch 18（自适应）+ Ch 7 §7.5（非线性）| trilemma + optimal-control + spectral-analysis + wiener-filter + extremum-seeking |
| [数据一致性](/themes/data-consistency.md) | cybernetics | Event-Driven | Ch 6 §6.3（解耦）+ Ch 6 §6.7（耦合利用）+ Ch 21（协调）| coordination-deviation + saga + cqrs-es + coupling-tradeoff + schema-evolution-rules |
| [**故障应急**](/themes/incident-response.md) | cybernetics | SE@G | Ch 4 §4.6（反馈）+ Ch 18（自适应）+ Ch 5 §5.3（复合）| alert + feedback-loop + closed-loop + testing-as-design + chaos-engineering |
| [**成本优化**](/themes/cost-optimization.md) | cybernetics | SE@G（流程）| Ch 9 §9.4（最优）+ Ch 4 §4.8（三难）+ Ch 7 §7.5（非线性）| optimal-control + trilemma + right-sizing + auto-scaling + finops-culture |
| [**安全合规**](/themes/security-compliance.md) | cybernetics | IDDD（集成）+ SE@G（工具）| Ch 6 §6.3（解耦）+ Ch 4 §4.6（不变量边界）+ Ch 21（多级分散）| bounded-context + acl + api-design + zero-trust + static-analysis-strategy |
| [**AI 工程化**](/themes/ai-engineering.md) | cybernetics | Event-Driven（流处理）| Ch 4 §4.6（反馈）+ Ch 7 §7.5（非线性）+ Ch 20（信息论）| closed-loop + schema-evolution-rules + framework-comparison + deterministic-streaming + testing-as-design |

### 业务主题的源典分布规律

```
cybernetics：9/9 主题（全部主题都引用，作为基底）
IDDD：3 主题（架构演进 + 数据一致性 + 安全合规）
Event-Driven：3 主题（可观测性 + 数据一致性 + AI 工程化）
SE@G：3 主题（系统稳定性 + 故障应急 + 成本优化 + 安全合规）
```

**洞察**：
- cybernetics 是**全主题基底**（任何业务主题都必须调用控制论基底）
- IDDD 偏业务边界（架构/集成/安全）
- Event-Driven 偏流式处理（数据/可观测/AI）
- SE@G 偏流程与组织（故障/成本/安全）

### 主题与 L 层方法的"调用图"

```mermaid
graph TB
    subgraph 业务主题
      SS[系统稳定性]
      AE[架构演进]
      OBS[可观测性]
      PT[性能调优]
      DC[数据一致性]
      IR[故障应急]
      CO[成本优化]
      SC[安全合规]
      AI[AI 工程化]
    end

    subgraph L 层方法
      FB[feedback-loop]
      BC[bounded-context]
      CT[closed-loop]
      AS[alert]
      TR[trilemma]
      OC[optimal-control]
      AC[acl]
      IT[information-theory]
    end

    SS --> FB
    SS --> BC
    SS --> AS
    SS --> CT
    AE --> BC
    OBS --> IT
    PT --> OC
    PT --> TR
    DC --> AC
    IR --> CT
    IR --> AS
    CO --> OC
    CO --> TR
    SC --> BC
    SC --> AC
    AI --> IT
    AI --> FB
```

### L1 建模层（17 篇）

| 文档 | 主要来源 | 辅助来源 | 控制论对位 |
|---|---|---|---|
| [模型与现实的差距](/modeling/01-overview/model-vs-reality.md) | cybernetics | — | Ch 1 §1.1 |
| [线性近似的边界](/modeling/01-overview/linear-boundary.md) | cybernetics | — | Ch 1 §1.2 |
| [能控性](/modeling/01-overview/controllability-check.md) | cybernetics | iddd | Ch 1 §1.3 |
| [问题空间 vs 解决方案空间](/modeling/01-overview/problem-vs-solution.md) | iddd | cybernetics | Ch 2 §2.1 |
| [Module vs Bounded Context](/modeling/01-overview/module-vs-bounded-context.md) | iddd | cybernetics | Ch 6 §6.3 |
| [**单写者原则**](/modeling/01-overview/single-writer-principle.md) | event-driven | iddd | Ch 6 §6.3 |
| [**事件结构 3 类型**](/modeling/01-overview/event-structure-types.md) | event-driven | iddd | Ch 15 |
| [子域分类](/modeling/02-strategic/subdomain.md) | iddd | — | Ch 21 |
| [**限界上下文**](/modeling/02-strategic/bounded-context.md) | cybernetics | iddd | Ch 21 |
| [聚合](/modeling/03-tactical/aggregate.md) | cybernetics | iddd | Ch 4 §4.6 |
| [实体与值对象](/modeling/03-tactical/entity-vo.md) | cybernetics | iddd | Ch 6 |
| [**聚合 4 规则**](/modeling/03-tactical/aggregate-rules-of-thumb.md) | iddd | cybernetics | Ch 6 §6.7 |
| [Tell-Don't-Ask + LoD](/modeling/03-tactical/tell-dont-ask-demeter.md) | cybernetics | iddd | Ch 4 §4.6 + Ch 6 §6.3 |
| [工厂方法 = 不变量建立器](/modeling/03-tactical/factory-invariants.md) | iddd | cybernetics | Ch 4 §4.6 |
| [Repository vs DAO](/modeling/03-tactical/repository-vs-dao.md) | iddd | cybernetics | Ch 6 §6.3 |
| [9 种 BC 关系](/modeling/04-cross-context/context-map-relations.md) | iddd | — | Ch 6 §6.3 |
| [防腐层（ACL）](/modeling/04-cross-context/anti-corruption-layer.md) | cybernetics | iddd | Ch 6 §6.3 |
| [开环控制（结构）](/modeling/00-structures/open-loop.md) | cybernetics | — | Ch 2 §2.4 |

### L2 设计层（15 篇）

| 文档 | 主要来源 | 辅助来源 | 控制论对位 |
|---|---|---|---|
| [复合控制（结构）](/design/00-structures/compound.md) | cybernetics | — | Ch 5 §5.3 |
| [解耦控制（结构）](/design/00-structures/decoupling.md) | cybernetics | — | Ch 6 §6.3 |
| [最优控制（结构）](/design/00-structures/optimal.md) | cybernetics | — | Ch 9 §9.4 |
| [性能指标驱动设计](/design/02-architecture/optimal-control.md) | cybernetics | — | Ch 9 §9.4 |
| [整洁架构 / 六边形 / DDD 分层](/design/02-architecture/clean-hexagonal.md) | iddd | cybernetics | Ch 4 §4.6 |
| [微服务还是单体](/design/02-architecture/microservice-or-monolith.md) | cybernetics | iddd | Ch 4 §4.8 |
| [风险驱动架构](/design/02-architecture/risk-driven-architecture.md) | cybernetics | iddd | Ch 4 §4.8 + Ch 9 §9.4 |
| [耦合取舍](/design/03-boundaries/coupling-tradeoff.md) | cybernetics | — | Ch 6 §6.3 |
| [API 设计](/design/03-boundaries/api-design.md) | cybernetics | iddd | Ch 4 §4.6 |
| [集成成熟度模型](/design/03-boundaries/integration-maturity-model.md) | iddd | event-driven | Ch 21 §21.3 |
| [**Hyrum 定律**](/design/03-boundaries/hyrums-law.md) | se-google | cybernetics | Ch 4 §4.6 |
| [**弃用 4 阶段**](/design/03-boundaries/deprecation-cycle.md) | se-google | cybernetics | Ch 18 |
| [复合控制（模式）](/design/04-patterns/compound-control.md) | cybernetics | — | Ch 5 §5.3 |
| [Saga 与补偿](/design/04-patterns/saga.md) | cybernetics | iddd | Ch 6 §6.7 |
| [**事件驱动工作流**](/design/04-patterns/event-driven-workflow.md) | event-driven | iddd | Ch 21 |
| [**事件+请求-响应混合架构**](/design/04-patterns/event-request-response-hybrid.md) | event-driven | iddd | Ch 4 §4.6 |
| [三难困境](/design/05-quality/trilemma.md) | cybernetics | — | Ch 4 §4.8 |

### L3 实现层（22 篇）

| 文档 | 主要来源 | 辅助来源 | 控制论对位 |
|---|---|---|---|
| [离散控制（采样与差分）](/implementation/02-code/discrete-control.md) | cybernetics | — | Ch 10 |
| [时滞（网络延迟）](/implementation/02-code/time-delay.md) | cybernetics | — | Ch 7 §7.5 |
| [有限自动机（状态机）](/implementation/02-code/finite-automata.md) | cybernetics | — | Ch 7 |
| [应用服务 vs 领域服务](/implementation/02-code/application-vs-domain-service.md) | iddd | cybernetics | Ch 9 §9.4 |
| [用例编排（4 步标准模式）](/implementation/02-code/use-case-orchestration.md) | iddd | cybernetics | Ch 4 + Ch 15 + Ch 9 + Ch 20 |
| [信息论（通信与编码）](/implementation/05-observability/communication-information-theory.md) | cybernetics | — | Ch 20 |
| [振动线性化（心跳机制）](/implementation/05-observability/vibration-linearization.md) | cybernetics | — | Ch 7 §7.5 |
| [维纳滤波（信号去噪）](/implementation/05-observability/wiener-filter.md) | cybernetics | — | Ch 4 §4.6 |
| [**Schema 演化 7 规则**](/implementation/03-events/schema-evolution-rules.md) | event-driven | cybernetics | Ch 20 |
| [**CDC 模式**](/implementation/03-events/cdc-pattern.md) | event-driven | cybernetics | Ch 15 |
| [**确定性流处理**](/implementation/03-events/deterministic-streaming.md) | event-driven | cybernetics | Ch 4 §4.6 |
| [**状态物化**](/implementation/03-events/state-materialization.md) | event-driven | cybernetics | Ch 7 §7.5 |
| [**流处理框架对比**](/implementation/03-events/framework-comparison.md) | event-driven | — | Ch 4 §4.6 |
| [**测试作为设计工具**](/implementation/03-testing/testing-as-design.md) | se-google | cybernetics | Ch 4 §4.6 |
| [**Test Doubles 5 种**](/implementation/03-testing/test-doubles-strategy.md) | se-google | cybernetics | Ch 6 §6.3 |
| [**静态分析策略**](/implementation/03-testing/static-analysis-strategy.md) | se-google | cybernetics | Ch 4 §4.6 |
| [**构建系统哲学**](/implementation/04-deployment/build-system-philosophy.md) | se-google | cybernetics | Ch 4 §4.6 |
| [**依赖管理 3 原则**](/implementation/04-deployment/dependency-management.md) | se-google | hyrum | Ch 4 §4.6 |
| [**Code Review = 知识共享**](/implementation/04-deployment/code-review-purpose.md) | se-google | cybernetics | Ch 21 |

### L4 运营层（11 篇）

| 文档 | 主要来源 | 辅助来源 | 控制论对位 |
|---|---|---|---|
| [闭环反馈（结构）](/operation/00-structures/closed-loop.md) | cybernetics | — | Ch 3-4 |
| [串级控制（结构）](/operation/00-structures/cascade.md) | cybernetics | — | Ch 5 |
| [反馈闭环](/operation/01-overview/feedback-loop.md) | cybernetics | iddd+event-driven | Ch 4 §4.6 |
| [告警分级](/operation/02-monitoring/alert.md) | cybernetics | — | Ch 2 |
| [谱分析](/operation/02-monitoring/spectral-analysis.md) | cybernetics | — | Ch 4 §4.6 |
| [协调偏差](/operation/02-monitoring/coordination-deviation.md) | cybernetics | — | Ch 4 §4.6 |
| [零控拦截](/operation/02-monitoring/zero-effort-miss.md) | cybernetics | — | Ch 4 §4.6 |
| [自寻最优点](/operation/03-feedback/extremum-seeking.md) | cybernetics | — | Ch 9 §9.4 |
| [摄动理论](/operation/03-feedback/perturbation-theory.md) | cybernetics | — | Ch 7 §7.5 |
| [**事件驱动下的可观测性**](/operation/02-monitoring/event-observability.md) | event-driven | cybernetics | Ch 4 §4.6 |
| [**事件驱动测试策略**](/operation/03-feedback/event-testing-strategy.md) | event-driven | cybernetics | Ch 4 §4.6 |

### L5 演化层（10 篇）

| 文档 | 主要来源 | 辅助来源 | 控制论对位 |
|---|---|---|---|
| [自适应控制（结构）](/evolution/00-structures/adaptive.md) | cybernetics | — | Ch 18 |
| [协调控制（结构）](/evolution/00-structures/coordination.md) | cybernetics | — | Ch 21 |
| [大系统理论](/evolution/02-complexity/large-scale-system.md) | cybernetics | — | Ch 21 |
| [**Monorepo 决策**](/evolution/02-complexity/monorepo-tradeoff.md) | se-google | cybernetics | Ch 21 |
| [自镇定与自适应](/evolution/03-adaptation/self-stabilizing-adaptive.md) | cybernetics | — | Ch 18 |
| [动态规划](/evolution/03-adaptation/dynamic-programming.md) | cybernetics | — | Ch 9 |
| [冗余与容错](/evolution/03-adaptation/redundancy-fault-tolerance.md) | cybernetics | — | Ch 18 |
| [**大规模变更策略**](/evolution/03-adaptation/large-scale-changes.md) | se-google | cybernetics | Ch 18 |
| [**Cattle not Pets**](/evolution/03-adaptation/cattle-not-pets.md) | se-google | cybernetics | Ch 21 |
| [**知识共享 4 层**](/evolution/04-organization/knowledge-sharing-layers.md) | se-google | cybernetics | Ch 21 |

## 四源交汇的核心方法论（33 篇 multi-source）

以下方法论同时来自两个或三个源典的对位：

### 1. 单写者原则（事件驱动 + IDDD）

```
Event-Driven Ch 2：Microservice Single Writer Principle
IDDD Ch 10：聚合边界
cybernetics Ch 6 §6.3：解耦控制
```

**统一表述**：一个聚合 = 一个微服务 = 一个写者。

### 2. 事件结构（事件驱动 + IDDD）

```
Event-Driven Ch 2：3 种事件结构
IDDD Ch 8：领域事件
cybernetics Ch 15：测量的完整度
```

**统一表述**：Key = 路由，Value = 完整状态。

### 3. 集成成熟度模型（IDDD + 事件驱动）

```
IDDD Ch 13：5 级集成
Event-Driven Ch 3：Schema 演化
cybernetics Ch 21 §21.3：分散协调
```

**统一表述**：从数据库共享 → RPC → REST → 消息 → 事件溯源。

### 4. 事件驱动工作流（事件驱动 + IDDD）

```
Event-Driven Ch 8：Choreography vs Orchestration
IDDD Ch 8 + Ch 14：领域事件 + 应用层
cybernetics Ch 21：多级分散协调
```

**统一表述**：Saga = Choreography 协调模式。

### 5. Saga 模式（cybernetics + IDDD）

```
cybernetics Ch 6 §6.7：耦合利用
IDDD Ch 8：领域事件
cybernetics Ch 21：分散协调
```

**统一表述**：补偿事务 = 长链路反馈控制。

### 6. 聚合 4 规则（IDDD + cybernetics）

```
IDDD Ch 10：聚合 4 规则
cybernetics Ch 6 §6.7：小聚合（耦合利用）
cybernetics Ch 21：大系统分散
```

**统一表述**：小聚合 = 一致性 + 性能 + 解耦。

### 7. Schema 演化（事件驱动 + cybernetics）

```
Event-Driven Ch 3：3 类兼容性
cybernetics Ch 20：通信极限
cybernetics Ch 4 §4.6：通信合约不变量
```

**统一表述**：Full Compatibility = 通信纪律。

### 8. CDC 模式（事件驱动 + cybernetics）

```
Event-Driven Ch 4：CDC
cybernetics Ch 15：测量的不可丢失
cybernetics Ch 4 §4.6：单一真理源
```

**统一表述**：binlog = 测量日志 = 不可变事件源。

### 9. 确定性流处理（事件驱动 + cybernetics）

```
Event-Driven Ch 6：确定性 + Watermark
cybernetics Ch 4 §4.6：可重复性
cybernetics Ch 6 §6.7：可验证
```

**统一表述**：纯函数 + Event Time = 可重放。

### 10. 状态物化（事件驱动 + cybernetics）

```
Event-Driven Ch 7：Materialize + Changelog
cybernetics Ch 7 §7.5：非线性系统状态
cybernetics Ch 15：测量的累积
```

**统一表述**：事件流 → 状态 = 累积测量。

### 11. 应用服务 vs 领域服务（IDDD + cybernetics）

```
IDDD Ch 14：薄应用 + 厚领域
cybernetics Ch 9 §9.4：控制器（应用）+ 控制律（领域）
```

**统一表述**：应用层 = 控制器，领域层 = 控制律。

### 12. 用例编排（IDDD + cybernetics）

```
IDDD Ch 14：4 步编排
cybernetics Ch 4 + Ch 15 + Ch 9 + Ch 20：分别对位
```

**统一表述**：编排 = 测量 + 控制 + 反馈 + 通信。

### 13. 风险驱动架构（cybernetics + IDDD）

```
cybernetics Ch 4 §4.8：三难
cybernetics Ch 9 §9.4：最优存在性
IDDD Ch 4：架构风格选择
```

**统一表述**：风险识别 + 资源最优配置。

### 14. 微服务还是单体（cybernetics + IDDD）

```
cybernetics Ch 4 §4.8：三难
IDDD Ch 2：BC 边界
cybernetics Ch 6 §6.3：解耦
```

**统一表述**：边界清晰度决定架构选择。

### 15. Repository vs DAO（IDDD + cybernetics）

```
IDDD Ch 12：业务抽象 vs 技术抽象
cybernetics Ch 6 §6.3：解耦（领域层 vs 基础设施层）
```

**统一表述**：分层即解耦。

### 16. 工厂方法 = 不变量建立器（IDDD + cybernetics）

```
IDDD Ch 11：Factory Method
cybernetics Ch 4 §4.6：不变量必须被维护
```

**统一表述**：工厂 = 创建时不变量自动建立。

### 17. 防腐层（cybernetics + IDDD）

```
cybernetics Ch 6 §6.3：解耦
IDDD Ch 3：ACL 是 9 种 BC 关系之一
```

**统一表述**：边界保护 = 控制律的输入端口。

### 18. API 设计（cybernetics + IDDD）

```
cybernetics Ch 4 §4.6：接口即不变量边界
IDDD Ch 13：BC 公开接口
```

**统一表述**：API = 行为边界，不是数据暴露。

### 19. 耦合取舍（cybernetics）

```
cybernetics Ch 6 §6.3：解耦
cybernetics Ch 6 §6.7：耦合利用
```

**统一表述**：解耦 vs 利用耦合 = 工具箱。

### 20. 反馈闭环（cybernetics + IDDD + event-driven）

```
cybernetics Ch 4 §4.6：反馈环路
IDDD Ch 8：领域事件
Event-Driven Ch 2：事件流
```

**统一表述**：闭环 = 反馈 + 事件 + 响应。

### 21. 事件驱动下的可观测性（event-driven + cybernetics）

```
Event-Driven Ch 14：关联 ID + Consumer Lag
cybernetics Ch 4 §4.6：反馈环路的"眼睛"
cybernetics Ch 15：测量的连续性
```

**统一表述**：观测性 = 反馈环路的可见性。

### 22. 事件驱动测试策略（event-driven + cybernetics）

```
Event-Driven Ch 15：测试金字塔
cybernetics Ch 4 §4.6：可重复性
```

**统一表述**：确定性 = 测试可重放。

### 23. Hyrum 定律（SE@G + cybernetics）

```
SE@G Ch 1：所有可观察行为都会被依赖
cybernetics Ch 4 §4.6：不变量边界
```

**统一表述**：用户依赖 = 实际不变量 = API 真正的契约。

### 24. 弃用 4 阶段（SE@G）

```
SE@G Ch 15：4 阶段（标记→迁移→监控→关闭）
Hyrum 定律：实际行为依赖
```

**统一表述**：弃用 = 主动管理"可观察行为依赖"。

### 25. 测试作为设计工具（SE@G + cybernetics）

```
SE@G Ch 11-12：测试 = 设计工具
cybernetics Ch 4 §4.6：控制律可验证
```

**统一表述**：测试先行 = 先想清楚 API。

### 26. Test Doubles（SE@G + cybernetics）

```
SE@G Ch 13：5 种 Test Doubles
cybernetics Ch 6 §6.3：解耦（隔离被测单元）
```

**统一表述**：Fake > Stub > Mock，能 Fake 就 Fake。

### 27. 静态分析策略（SE@G + cybernetics）

```
SE@G Ch 20：4 层静态分析 + Tricorder
cybernetics Ch 4 §4.6：自动化的不变量检查
```

**统一表述**：类型系统是最强静态分析。

### 28. 构建系统哲学（SE@G + cybernetics）

```
SE@G Ch 18：Bazel = Fast + Correct
cybernetics Ch 4 §4.6：确定性构建
```

**统一表述**：Fast + Correct = 工程命脉。

### 29. 依赖管理 3 原则（SE@G + Hyrum 定律）

```
SE@G Ch 21：最小化 + 锁定 + 更新
Hyrum 定律：传递依赖也是实际契约
```

**统一表述**：依赖是债务，必须主动管理。

### 30. Code Review = 知识共享（SE@G + cybernetics）

```
SE@G Ch 9：CR = 知识共享（不是 QA）
cybernetics Ch 21：跨团队协调机制
```

**统一表述**：CR = 教学 + 心智模型同步。

### 31. Monorepo 决策（SE@G + cybernetics）

```
SE@G Ch 16：Monorepo vs Multi-repo
cybernetics Ch 21：多级分散 vs 集中协调
```

**统一表述**：Monorepo = 集中化（工具链决定可行性）。

### 32. 大规模变更（SE@G + cybernetics）

```
SE@G Ch 22：渐进式重构
cybernetics Ch 18：自适应控制（大规模演化能力）
```

**统一表述**：放弃原子性 = 拥抱渐进性。

### 33. Cattle not Pets（SE@G + cybernetics）

```
SE@G Ch 25：无状态基础设施
cybernetics Ch 21：多级分散（牲畜模式）
```

**统一表述**：不维护具体服务器 = 标准化 + 自动化。

## 跨源对位的元发现

### 元发现 1：DDD = 控制论的"业务语言"重新发明

| 控制论（1954）| IDDD（2013）| 时间差 |
|---|---|---|
| Ch 1 §1.1：模型是现实的简化 | 领域模型 | 59 年 |
| Ch 6 §6.3：解耦控制 | BC + ACL | 59 年 |
| Ch 21：多级分散 | Context Map | 59 年 |
| Ch 4 §4.6：反馈环路 | 领域事件 | 59 年 |

**结论**：Evans（2003）和 Vernon（2013）**重新发明**了钱学森（1954）的概念，但用业务语言。

### 元发现 2：Event-Driven = 控制论的"基础设施"工程化

| 控制论 | Event-Driven（2020）| 66 年后 |
|---|---|---|
| Ch 15：测量 = 单一真理源 | 事件流 = SSOT | ✓ |
| Ch 20：通信极限 | Schema 演化 | ✓ |
| Ch 4 §4.6：可重复 | 确定性流处理 | ✓ |
| Ch 7 §7.5：非线性系统状态 | 状态物化 | ✓ |

**结论**：Bellemare（2020）把控制论的数学原型**工程化**为 Kafka + CDC + Changelog 基础设施。

### 元发现 3：SE@G = 控制论的"时间维度"工程化

| 控制论 | SE@G（2020）| 66 年后 |
|---|---|---|
| Ch 4 §4.6：不变量边界 | Hyrum 定律 | ✓ |
| Ch 18：自适应控制 | 大规模变更 | ✓ |
| Ch 21：多级分散 | Monorepo + 知识共享 | ✓ |
| Ch 4 §4.6：可验证性 | 测试 = 设计工具 | ✓ |

**结论**：Winters（2020）把控制论的"演化"维度工程化为大型组织的工程纪律。

### 元发现 4：四源的本质统一

```
cybernetics = 数学原型（"是什么"）
IDDD = 业务语言（"为什么这么做"）
Event-Driven = 工程基础设施（"怎么做"）
SE@G = 时间维度（"长期怎么演化"）
```

**四者不可分割**：
- 没有 cybernetics，方法论失去数学根基
- 没有 IDDD，方法论失去业务意义
- 没有 Event-Driven，方法论无法落地为基础设施
- 没有 SE@G，方法论无法应对时间维度的演化

**四源 = 软件工程的 4 个维度**：
- 数学维度（cybernetics）
- 业务维度（IDDD）
- 基础设施维度（Event-Driven）
- 组织/流程维度（SE@G）

### 元发现 5：L 层分布规律

| 源典 | L1 | L2 | L3 | L4 | L5 | 总 |
|---|---|---|---|---|---|---|
| cybernetics | 7 | 8 | 5 | 8 | 6 | **34** |
| IDDD（含合入）| 11 | 3 | 2 | 0 | 0 | **16** |
| Event-Driven | 2 | 2 | 5 | 2 | 0 | **11** |
| SE@G | 0 | 2 | 6 | 0 | 5 | **13** |
| **总计** | 20 | 15 | 18 | 10 | 11 | **74** |

**洞察**：
- cybernetics 覆盖全部 5 层（数学基底）
- IDDD 集中在 L1-L3（业务建模 + 战术实现）
- Event-Driven 集中在 L3-L4（基础设施 + 运维）
- SE@G 集中在 L3 + L5（工具 + 组织/演化）

**互补性强**：4 个源典在不同 L 层各有侧重，互为补充。**没有 4 源 = L 层不完整**。

### 元发现 6：业务主题 = 四源的"业务语言落地"

| 维度 | L 层方法论 | 业务主题 |
|---|---|---|
| **粒度** | 单一方法论 | 多方法论编排 |
| **视角** | 控制论 / 工程 | 业务问题 |
| **读者** | 想理解方法论的人 | 想解决业务问题的人 |
| **形式** | "如何做 X" | "如何应对 Y 业务场景" |

```mermaid
graph LR
  A[L 层方法论<br/>~90 篇] --> B[业务主题<br/>9 篇]
  C[四源对位<br/>cybernetics/IDDD/<br/>Event-Driven/SE@G] --> A
  C --> B
  D[读者路径] -->|方法论视角| A
  D -->|业务问题视角| B
  B -->|反向链接| A
```

**关键洞察**：

- **L 层 = "方法论字典"**：每个方法论独立、可重用
- **业务主题 = "用字典写业务文档"**：把方法论按业务场景重新组织
- **两者互引**：业务主题末尾反向链接到 L 层方法（`calls` 字段），L 层方法也可被多个主题引用

**主题成熟度矩阵**：

| 主题 | 控制结构 | L 层方法论 | 业务痛点 | 反向链接完整度 |
|---|---|---|---|---|
| 系统稳定性 | 闭环+协调+复合 | 5+ | 服务雪崩 | ✓ |
| 架构演进 | 解耦+协调+自适应 | 5+ | 单体到微服务 | ✓ |
| 可观测性 | 闭环+串级+最优 | 5+ | 找不到根因 | ✓ |
| 性能调优 | 最优+自适应+复合 | 5+ | P99 延迟 | ✓ |
| 数据一致性 | 复合+解耦+协调 | 5+ | 分布式事务 | ✓ |
| 故障应急 | 闭环+复合+自适应 | 5+ | 失效不可避免 | ✓ |
| 成本优化 | 最优+串级 | 5+ | 云成本失控 | ✓ |
| 安全合规 | 解耦+不变量+多级 | 5+ | 安全 vs 业务 | ✓ |
| AI 工程化 | 闭环+非线性+信息论 | 5+ | LLM 集成 | ✓ |

## 在 wiki 中怎么用

### 给读者：找到你的入口

```
"我在做业务建模" → IDDD 升格（L1）
"我在做架构设计" → cybernetics 结构（L2）
"我在做事件驱动" → Event-Driven 升格（L3）
"我在做流程/工具/组织" → SE@G 升格（L3 + L5）
"我在做系统稳定性" → themes/system-stability
"我在做架构演进" → themes/architecture-evolution
"我在做故障应急" → themes/incident-response
"我在做成本优化" → themes/cost-optimization
"我在做安全合规" → themes/security-compliance
"我在做 AI 工程化" → themes/ai-engineering
```

### 业务主题入口（按业务问题找）

```
服务挂了/雪崩         → /themes/incident-response
从单体到微服务        → /themes/architecture-evolution
监控告警多但找不到根因 → /themes/observability
P99 高找不到瓶颈      → /themes/performance-tuning
分布式事务             → /themes/data-consistency
系统总体稳定性        → /themes/system-stability
云成本失控             → /themes/cost-optimization
安全要求 vs 业务速度   → /themes/security-compliance
LLM 应用上线           → /themes/ai-engineering
```

### 给写作者：升格时检查

```
新方法论升格时：
  1. 来源是哪本书？填 source 字段
  2. 控制论对位是哪一章？填 "Ch X §Y"
  3. 与 IDDD/Event-Driven/SE@G 有无对位？填 related/calls
  4. 6 段结构是否完整？
```

### 给协作者：扩展时注意

```
新书加入时：
  1. 在 meta/source-engineering/<书名>/ 建立工作台
  2. N 章 draft → M 篇升格候选
  3. 一次性升格到 L 层
  4. 在本索引添加新书贡献（更新元发现 4-5）
```

## 相关链接

### 业务主题（9 篇）
- [系统稳定性](/themes/system-stability.md)
- [架构演进](/themes/architecture-evolution.md)
- [可观测性建设](/themes/observability.md)
- [性能调优](/themes/performance-tuning.md)
- [数据一致性](/themes/data-consistency.md)
- [故障应急](/themes/incident-response.md)
- [成本优化](/themes/cost-optimization.md)
- [安全合规](/themes/security-compliance.md)
- [AI 工程化](/themes/ai-engineering.md)

### 四源工作台（AI 工作台，不展示）
  - meta/source-engineering/cybernetics/
  - meta/source-engineering/iddd/
  - meta/source-engineering/event-driven/
  - meta/source-engineering/se-google/
- [业务主题索引](/themes/)
- [L1 建模层](/modeling/) | [L2 设计层](/design/) | [L3 实现层](/implementation/) | [L4 运营层](/operation/) | [L5 演化层](/evolution/)

## 状态

**76 篇方法论 × 9 个业务主题 × 4 个源典 × 5 个 L 层 × 完整谱系**——四源对位索引完成。
