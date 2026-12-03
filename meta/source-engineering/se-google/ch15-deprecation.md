---
title: Ch 15 - Deprecation
type: concept
layer: meta-source
group: se-google
status: draft
confidence: ★★★★
source: Software Engineering at Google Ch 15
last_updated: 2026-06-22
---

# Ch 15 - 弃用

## 一句话

**弃用是长期主义**——持续移除过时系统，避免技术债堆积。

## 核心论点

### 1. 为什么弃用

```
过时系统的成本：
  - 持续维护（人天）
  - 神秘知识（少数人懂）
  - 与新系统隔离
  - 阻碍统一

弃用的收益：
  - 减少维护成本
  - 集中资源
  - 简化系统
  - 减少 bug 来源
```

### 2. 弃用周期

```
阶段 1：标记（Announce）
  - 发布 deprecation notice
  - 文档说明
  - 邮件通知

阶段 2：迁移（Migration）
  - 提供迁移路径
  - 提供工具
  - 帮助用户迁移

阶段 3：监控（Monitor）
  - 跟踪使用情况
  - 找出未迁移用户
  - 联系他们

阶段 4：关闭（Turn Off）
  - 设定硬截止日期
  - 删除代码
  - 释放资源
```

### 3. 弃用 vs 删除

```
反模式：突然删除
  - 破坏用户
  - 紧急修复
  - 信任损失
  
正模式：渐进弃用
  - 通知 → 警告 → 错误 → 删除
  - 给用户时间
  - 提供替代方案
```

### 4. 与 Hyrum 定律的关系

```
Hyrum 定律：所有可观察行为都会被依赖
弃用：主动管理"可观察行为"

步骤：
  1. 标记 deprecated（用户知道）
  2. 文档化替代方案
  3. 监控使用
  4. 给时间迁移
  5. 删除（破坏是允许的）
```

## 升格候选

**★★★★ deprecation-cycle.md**：弃用 4 阶段 + Hyrum 定律的实施

## 状态

Ch 15 draft 完成。
