---
title: Ch 24 - 持续部署
type: concept
layer: meta-source
group: se-google
status: draft
confidence: ★★★
source: Software Engineering at Google Ch 24
last_updated: 2026-06-22
---

# Ch 24 - 持续部署

## 一句话

**CD = 持续价值交付**——从提交到生产只需小时，不是周。

## 核心论点

### 1. CD vs Release

```
CD（持续部署）：
  - 自动部署到生产
  - 每个 commit 都可以发布
  
Release（发布）：
  - 业务决策：何时给用户
  - 与工程分离
```

### 2. CD 的前提

```
1. 强大的测试覆盖（自动化信心）
2. Feature flags（未完成功能可灰度）
3. 监控 + 回滚（快速恢复）
4. 蓝绿/金丝雀部署（降低风险）
```

### 3. 发布策略

```
策略：
  - Rolling（滚动）：每次替换部分
  - Blue/Green（蓝绿）：两套环境切换
  - Canary（金丝雀）：小流量验证
  - Feature flags：代码已部署但未启用
```

### 4. SRE 视角

```
SLO（Service Level Objective）：
  - 可用性目标
  - 性能目标
  - 错误率目标

Error Budget（错误预算）：
  - 允许的故障率
  - 用完 = 暂停变更
  - 用于平衡可靠性 vs 速度
```

## 升格候选

**价值低**：已在 cybernetics Ch 4-5 + themes/observability 覆盖。

## 状态

Ch 24 draft 完成。
