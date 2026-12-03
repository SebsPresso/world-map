---
title: Ch 7 - 衡量工程生产力
type: concept
layer: meta-source
group: se-google
status: draft
confidence: ★★★★
source: Software Engineering at Google Ch 7
last_updated: 2026-06-22
---

# Ch 7 - 衡量工程生产力

## 一句话

**衡量不是为了考核，是为了改进**——错误的目标导致错误的行为。

## 核心论点

### 1. 警惕错误目标

```
反模式：
  - 行数 = 价值？
  - PR 数量 = 生产力？
  - 关闭 issue 数量？
  
问题：
  - 优化数字 ≠ 优化结果
  - 短期行为 ≠ 长期价值
```

### 2. Goals / Signals / Metrics

```
Goals（目标）：
  - 我们想要什么？
  - 例：用户满意度 ↑、系统稳定 ↑、开发速度 ↑
  
Signals（信号）：
  - 怎样算进步？
  - 例：NPS、可用性、PR review 时间
  
Metrics（指标）：
  - 可量化的代理
  - 但 metrics ≠ signals ≠ goals
```

### 3. Google 的 5 个核心问题

```
1. 这个组织能持续交付吗？
   - 部署频率
   - 故障恢复时间
   
2. 代码健康吗？
   - 测试覆盖率
   - 静态分析通过率
   
3. 知识在组织中流动吗？
   - 文档覆盖率
   - 跨团队 PR 比例
   
4. 团队满意吗？
   - 调查
   - 离职率
   
5. 产品成功吗？
   - 业务指标
```

### 4. 度量原则

```
- 度量系统，不是个人
- 度量趋势，不是绝对值
- 度量改进，不是排名
- 度量多维度，避免单一指标
```

## 升格候选

**★★★ goals-signals-metrics.md**：GSM 模型 + 错误目标警示

## 状态

Ch 7 draft 完成。
