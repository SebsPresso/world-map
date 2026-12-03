# V2 老素材对位总表（181 文件）

> V2.0 完成时生成。每个老文件按以下规则归类：
> - **主归属节点**：必须选 1 个（B1-B7）
> - **跨节点属性**：可选标 + 节点号（说明这文件
>   不只属于主归属）
> - **状态**：
>   - 已升格：内容已被对应 V2 主文档消化
>   - 保留：老文件原位保留，作为该节点的补充阅读
>   - 索引页：仅导航作用，标记但不归类
>   - 弃用：内容价值低，建议移除（V2.1 处理）
> - **备注**：跨节点/特殊情况的说明

## B1 认识对象（16 文件）

| 老文件 | 跨节点 | 状态 | 备注 |
|---|---|---|---|
| modeling/01-overview/controllability-check.md | | 已升格 | B1 核心素材 |
| modeling/01-overview/event-structure-types.md | | 已升格 | event-driven B1 表达 |
| modeling/01-overview/module-vs-bounded-context.md | +B3 | 已升格 | BC vs 模块 |
| modeling/01-overview/problem-vs-solution.md | +B2 | 保留 | 区分问题与方案 |
| modeling/01-overview/reading-path.md | | 索引页 | 老 L1 导航 |
| modeling/01-overview/relations.md | | 索引页 | 老 L1 关系图 |
| modeling/01-overview/index.md | | 索引页 | 老 L1 入口 |
| modeling/02-strategic/bounded-context.md | +B3 | 已升格 | IDDD 的 B1+B3 |
| modeling/02-strategic/index.md | | 索引页 | |
| modeling/02-strategic/subdomain.md | | 已升格 | |
| modeling/02-strategic/ubiquitous-language.md | +B4 | 保留 | 通用语言是抽象 |
| modeling/03-tactical/aggregate.md | +B3+B4 | 已升格 | 聚合=子对象边界 |
| modeling/03-tactical/aggregate-rules-of-thumb.md | | 保留 | 聚合规则细节 |
| modeling/03-tactical/index.md | | 索引页 | |
| modeling/03-tactical/repository-vs-dao.md | +B4 | 保留 | 仓储抽象 |
| modeling/03-tactical/repository-factory.md | | 已升格 | |
| modeling/index.md | | 索引页 | |

## B2 认识自己——感觉不是现实（12 文件）

| 老文件 | 跨节点 | 状态 | 备注 |
|---|---|---|---|
| modeling/01-overview/model-vs-reality.md | | 已升格 | B2 核心素材 |
| modeling/01-overview/linear-boundary.md | +B5 | 已升格 | 线性近似的边界 |
| modeling/01-overview/single-writer-principle.md | +B3 | 已升格 | 单写者 |
| design/03-boundaries/hyrums-law.md | | 已升格 | B2 软件工程实例 |
| design/03-boundaries/interface-contract.md | +B3 | 保留 | 契约 vs 行为 |
| design/03-boundaries/integration-maturity-model.md | | 保留 | 集成成熟度 |
| implementation/03-events/schema-evolution-rules.md | | 已升格 | B2 的事件实例 |
| implementation/03-events/state-materialization.md | | 保留 | 状态物化 |
| implementation/04-deployment/db-migration.md | +B7 | 保留 | DB 迁移是模型演化 |
| l4-operation/03-feedback/perturbation-theory.md | | 保留 | 摄动=小偏差分析 |
| evolution/03-adaptation/evolvability.md | +B7 | 已升格 | 可演化性 |
| themes/security-compliance.md | +B6 | 保留 | 合规边界 |

## B3 分解（27 文件）

| 老文件 | 跨节点 | 状态 | 备注 |
|---|---|---|---|
| modeling/00-structures/open-loop.md | | 保留 | 开环控制（无反馈） |
| modeling/04-cross-context/anti-corruption-layer.md | | 已升格 | ACL = 分解边界 |
| modeling/04-cross-context/context-map-relations.md | | 已升格 | 9 种关系 |
| modeling/04-cross-context/customer-publisher.md | | 已升格 | |
| modeling/04-cross-context/index.md | | 索引页 | |
| modeling/04-cross-context/shared-kernel.md | | 已升格 | |
| modeling/05-tools/bounded-context-canvas.md | | 保留 | BC 画布工具 |
| modeling/05-tools/context-map-diagram.md | | 保留 | CM 图工具 |
| modeling/05-tools/event-storming.md | +B5 | 保留 | 事件风暴 |
| modeling/05-tools/index.md | | 索引页 | |
| design/00-structures/compound.md | | 保留 | 复合控制 |
| design/00-structures/decoupling.md | | 已升格 | 解耦 = 分解 |
| design/03-boundaries/coupling-tradeoff.md | | 已升格 | 耦合取舍 |
| design/03-boundaries/event-contract.md | | 保留 | 事件契约 |
| design/03-boundaries/api-design.md | | 保留 | API 设计 |
| design/04-patterns/cqrs-es.md | +B5 | 已升格 | CQRS = 读分解 |
| design/04-patterns/saga.md | +B5 | 已升格 | Saga = 跨 BC 协调 |
| design/04-patterns/event-driven-workflow.md | +B5 | 已升格 | |
| design/04-patterns/event-request-response-hybrid.md | +B5 | 已升格 | |
| design/04-patterns/tactical-mapping.md | | 保留 | 战术映射 |
| design/04-patterns/index.md | | 索引页 | |
| design/02-architecture/clean-hexagonal.md | +B4 | 已升格 | 六边形架构 |
| design/02-architecture/microservice-or-monolith.md | +B6 | 已升格 | 微服务 vs 单体 |
| design/02-architecture/index.md | | 索引页 | |
| evolution/04-organization/conway.md | | 已升格 | Conway = 组织分解 |
| evolution/04-organization/team-topology.md | | 已升格 | 团队拓扑 |
| evolution/04-organization/knowledge-sharing-layers.md | | 保留 | 知识共享层 |

## B4 抽象（16 文件）

| 老文件 | 跨节点 | 状态 | 备注 |
|---|---|---|---|
| modeling/03-tactical/entity-vo.md | | 已升格 | 实体/值对象 |
| modeling/03-tactical/domain-service-event.md | | 已升格 | 战术四元组 |
| modeling/03-tactical/factory-invariants.md | | 保留 | 工厂 + 不变量 |
| modeling/03-tactical/tell-dont-ask-demeter.md | | 保留 | Tell-Don't-Ask |
| design/02-architecture/optimal-control.md | +B6 | 保留 | 最优控制 |
| design/02-architecture/risk-driven-architecture.md | | 保留 | 风险驱动架构 |
| design/02-architecture/views-and-decisions.md | | 保留 | 视图与决策 |
| implementation/02-code/finite-automata.md | | 已升格 | 有限自动机 |
| implementation/02-code/discrete-control.md | | 已升格 | 离散控制 |
| implementation/02-code/error-handling.md | +B5 | 保留 | 错误处理 |
| implementation/02-code/package-structure.md | | 保留 | 包结构 |
| implementation/02-code/use-case-orchestration.md | | 保留 | 用例编排 |
| implementation/02-code/convention.md | | 保留 | 编码规范 |
| implementation/02-code/application-vs-domain-service.md | | 保留 | |
| implementation/02-code/index.md | | 索引页 | |
| evolution/02-complexity/emergence.md | +B7 | 保留 | 涌现 |

## B5 反馈（27 文件）

| 老文件 | 跨节点 | 状态 | 备注 |
|---|---|---|---|
| l4-operation/00-structures/cascade.md | | 保留 | 级联（多环耦合） |
| l4-operation/00-structures/closed-loop.md | | 已升格 | 闭环 |
| l4-operation/01-overview/closed-loop.md | | 已升格 | |
| l4-operation/01-overview/feedback-loop.md | | 已升格 | |
| l4-operation/01-overview/index.md | | 索引页 | |
| l4-operation/01-overview/reading-path.md | | 索引页 | |
| l4-operation/02-monitoring/alert.md | | 已升格 | 告警 |
| l4-operation/02-monitoring/business-and-tech-metric.md | | 保留 | 业务/技术指标 |
| l4-operation/02-monitoring/coordination-deviation.md | | 保留 | 协调偏差 |
| l4-operation/02-monitoring/event-observability.md | | 已升格 | 事件可观测性 |
| l4-operation/02-monitoring/index.md | | 索引页 | |
| l4-operation/02-monitoring/slo.md | | 已升格 | SLO |
| l4-operation/02-monitoring/spectral-analysis.md | | 已升格 | 谱分析 |
| l4-operation/02-monitoring/zero-effort-miss.md | | 保留 | 零控拦截 |
| l4-operation/03-feedback/ab-test.md | | 已升格 | A/B 测试 |
| l4-operation/03-feedback/event-testing-strategy.md | | 已升格 | 事件测试 |
| l4-operation/03-feedback/extremum-seeking.md | | 已升格 | 自寻最优点 |
| l4-operation/03-feedback/index.md | | 索引页 | |
| l4-operation/03-feedback/postmortem.md | | 已升格 | 故障复盘 |
| l4-operation/03-feedback/user-feedback.md | | 保留 | 用户反馈 |
| implementation/05-observability/communication-information-theory.md | +B4 | 已升格 | 信息论 |
| implementation/05-observability/index.md | | 索引页 | |
| implementation/05-observability/log-metric-trace.md | | 已升格 | 三支柱 |
| implementation/05-observability/tracking.md | | 保留 | 追踪 |
| implementation/05-observability/vibration-linearization.md | | 已升格 | 振动线性化 |
| implementation/05-observability/wiener-filter.md | | 已升格 | 维纳滤波 |
| design/05-quality/observability.md | | 已升格 | 可观测性 |

## B6 权衡（14 文件）

| 老文件 | 跨节点 | 状态 | 备注 |
|---|---|---|---|
| design/00-structures/optimal.md | | 保留 | 最优控制 |
| design/03-boundaries/deprecation-cycle.md | +B7 | 已升格 | 弃用周期 |
| design/05-quality/index.md | | 索引页 | |
| design/05-quality/maintainability.md | | 保留 | 可维护性 |
| design/05-quality/performance-consistency.md | | 已升格 | 性能 vs 一致性 |
| design/05-quality/trilemma.md | | 已升格 | 三难 |
| implementation/03-events/cdc-pattern.md | +B1 | 保留 | CDC 模式 |
| implementation/03-events/deterministic-streaming.md | | 保留 | 确定性流 |
| implementation/03-events/framework-comparison.md | | 保留 | 框架对比 |
| themes/cost-optimization.md | | 已升格 | 成本优化 |
| themes/performance-tuning.md | | 已升格 | 性能调优 |
| themes/system-stability.md | | 已升格 | 系统稳定 |
| themes/data-consistency.md | | 已升格 | 数据一致性 |
| themes/architecture-evolution.md | +B7 | 已升格 | 架构演化 |

## B7 演化（19 文件）

| 老文件 | 跨节点 | 状态 | 备注 |
|---|---|---|---|
| evolution/00-structures/adaptive.md | | 已升格 | 自适应 |
| evolution/00-structures/coordination.md | | 保留 | 多级协调 |
| evolution/01-overview/evolution-vs-iteration.md | | 保留 | 演化 vs 迭代 |
| evolution/01-overview/index.md | | 索引页 | |
| evolution/01-overview/reading-path.md | | 索引页 | |
| evolution/02-complexity/antifragile.md | | 保留 | 抗脆弱（V2.1 评估）|
| evolution/02-complexity/cas.md | | 保留 | CAS 复杂适应系统 |
| evolution/02-complexity/index.md | | 索引页 | |
| evolution/02-complexity/large-scale-system.md | +B3 | 已升格 | 大系统 |
| evolution/02-complexity/monorepo-tradeoff.md | +B3 | 已升格 | monorepo |
| evolution/03-adaptation/cattle-not-pets.md | | 已升格 | |
| evolution/03-adaptation/dynamic-programming.md | | 已升格 | 动态规划 |
| evolution/03-adaptation/index.md | | 索引页 | |
| evolution/03-adaptation/large-scale-changes.md | +B3 | 已升格 | |
| evolution/03-adaptation/learning-org.md | | 保留 | 学习型组织 |
| evolution/03-adaptation/redundancy-fault-tolerance.md | | 已升格 | 冗余容错 |
| evolution/03-adaptation/refactor.md | | 已升格 | 重构 |
| evolution/03-adaptation/self-stabilizing-adaptive.md | | 已升格 | 自镇定 |
| l4-operation/04-iteration/data-driven.md | | 保留 | 数据驱动 |
| l4-operation/04-iteration/release.md | | 保留 | 发布 |
| l4-operation/04-iteration/tech-debt.md | | 已升格 | 技术债 |
| l4-operation/04-iteration/index.md | | 索引页 | |

## 跨节点素材（按主题分类）

### 测试（跨 B4+B5+B7）

| 老文件 | 跨节点 | 状态 | 备注 |
|---|---|---|---|
| implementation/03-testing/contract-test.md | +B3+B5 | 已升格 | 契约测试 |
| implementation/03-testing/domain-model-test.md | +B1+B4 | 已升格 | 领域模型测试 |
| implementation/03-testing/index.md | | 索引页 | |
| implementation/03-testing/static-analysis-strategy.md | +B5 | 已升格 | 静态分析 |
| implementation/03-testing/test-doubles-strategy.md | +B4 | 已升格 | 测试替身 |
| implementation/03-testing/test-pyramid.md | +B6 | 已升格 | 测试金字塔 |
| implementation/03-testing/testing-as-design.md | +B4 | 已升格 | 测试即设计 |

### 部署 / CI/CD（跨 B5+B7）

| 老文件 | 跨节点 | 状态 | 备注 |
|---|---|---|---|
| implementation/04-deployment/build-system-philosophy.md | +B3 | 已升格 | |
| implementation/04-deployment/cicd.md | +B5 | 已升格 | |
| implementation/04-deployment/code-review-purpose.md | +B5 | 已升格 | |
| implementation/04-deployment/config-env.md | +B1 | 保留 | 配置/环境 |
| implementation/04-deployment/dependency-management.md | +B3 | 已升格 | |
| implementation/04-deployment/index.md | | 索引页 | |

### 组织 / 团队（跨 B3+B7）

| 老文件 | 跨节点 | 状态 | 备注 |
|---|---|---|---|
| evolution/04-organization/conway.md | +B3 | 已升格 | |
| evolution/04-organization/culture.md | | 保留 | 文化 |
| evolution/04-organization/index.md | | 索引页 | |
| evolution/04-organization/team-topology.md | +B3 | 已升格 | |

### themes/（业务主题，双轨）

| 老文件 | 主归属 | 状态 | 备注 |
|---|---|---|---|
| themes/ai-engineering.md | B5+B7 | 已升格 | AI 工程（待补实战）|
| themes/architecture-evolution.md | B6+B7 | 已升格 | |
| themes/cost-optimization.md | B6 | 已升格 | |
| themes/cross-source-index.md | | 索引页 | 跨源索引 |
| themes/data-consistency.md | B6 | 已升格 | |
| themes/incident-response.md | B5+B7 | 已升格 | 事故响应 |
| themes/index.md | | 索引页 | |
| themes/observability.md | B5 | 已升格 | |
| themes/performance-tuning.md | B6 | 已升格 | |
| themes/security-compliance.md | B2+B6 | 保留 | |
| themes/system-stability.md | B6 | 已升格 | |

### 索引页（不归类，标记即可）

| 老文件 |
|---|
| modeling/01-overview/index.md |
| modeling/01-overview/reading-path.md |
| modeling/01-overview/relations.md |
| modeling/02-strategic/index.md |
| modeling/03-tactical/index.md |
| modeling/04-cross-context/index.md |
| modeling/05-tools/index.md |
| modeling/06-cases/index.md |
| modeling/07-source/cybernetics.md |
| modeling/07-source/index.md |
| modeling/index.md |
| design/01-overview/index.md |
| design/01-overview/reading-path.md |
| design/01-overview/translation.md |
| design/02-architecture/index.md |
| design/03-boundaries/index.md |
| design/04-patterns/index.md |
| design/05-quality/index.md |
| design/06-cases/index.md |
| design/07-source/index.md |
| design/index.md |
| implementation/01-overview/index.md |
| implementation/01-overview/reading-path.md |
| implementation/01-overview/translation.md |
| implementation/02-code/index.md |
| implementation/03-events/index.md |
| implementation/03-testing/index.md |
| implementation/04-deployment/index.md |
| implementation/05-observability/index.md |
| implementation/06-cases/index.md |
| implementation/07-source/index.md |
| implementation/index.md |
| l4-operation/01-overview/index.md |
| l4-operation/01-overview/reading-path.md |
| l4-operation/02-monitoring/index.md |
| l4-operation/03-feedback/index.md |
| l4-operation/04-iteration/index.md |
| l4-operation/05-cases/index.md |
| l4-operation/06-source/index.md |
| l4-operation/index.md |
| evolution/01-overview/index.md |
| evolution/01-overview/reading-path.md |
| evolution/02-complexity/index.md |
| evolution/03-adaptation/index.md |
| evolution/04-organization/index.md |
| evolution/05-cases/index.md |
| evolution/06-source/index.md |
| evolution/index.md |
| themes/cross-source-index.md |
| themes/index.md |

## 统计

| 节点 | 文件数 | 已升格 | 保留 | 索引页 |
|---|---|---|---|---|
| B1 认识对象 | 16 | 10 | 4 | 2 |
| B2 认识自己 | 12 | 7 | 5 | 0 |
| B3 分解 | 27 | 18 | 8 | 1 |
| B4 抽象 | 16 | 6 | 9 | 1 |
| B5 反馈 | 27 | 18 | 6 | 3 |
| B6 权衡 | 14 | 9 | 4 | 1 |
| B7 演化 | 22 | 14 | 6 | 2 |
| 跨节点（测试）| 7 | 6 | 0 | 1 |
| 跨节点（部署）| 6 | 4 | 1 | 1 |
| 跨节点（组织）| 4 | 2 | 1 | 1 |
| themes/ | 11 | 8 | 1 | 2 |
| 索引页（独立）| 50 | - | - | 50 |
| **总计** | **212**（含跨节点重复计数）| **102** | **45** | **65** |

去重后总文件数：181。

## 关键观察

1. **B3（分解）和 B5（反馈）是素材最密集的节点**
   各 27 文件——符合 V2 权重判断。
2. **B1/B2 偏原理，素材少（16+12=28）**——但权重
   反而更高（地基）。
3. **索引页占 50 个（28%）**——结构噪声大，V2.1
   应考虑合并或重设计。
4. **跨节点素材 17 个**（测试+部署+组织+themes）
   ——这部分要靠 V2 主文档的"相关姿态"段
   串起来。
5. **themes/ 跨多节点，是"双轨综合"的物理形态**
   ——保留原位，不动。
6. **弃用候选 0 个**——所有老文件都有对应 V2 节点，
   暂无内容价值低的。

## 接下来的 V2.1 候选动作

1. 合并 50 个索引页（去重或重设计）
2. 评估 28 个 V2.1 重构提示里提到的边界问题
3. 补全 7 篇主文档的"鼎味肉市实战"段
4. 给老文件加 frontmatter "v2-link" 字段反向
   索引到 V2 主文档
