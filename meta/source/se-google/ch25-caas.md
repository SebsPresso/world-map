---
title: Ch 25 - Compute as a Service
type: concept
layer: meta-source
group: se-google
status: draft
confidence: ★★★★
source: Software Engineering at Google Ch 25
last_updated: 2026-06-22
---

# Ch 25 - Compute as a Service

## 一句话

**Cattle, not pets**——不维护具体服务器，而是标准化资源 + 应用无状态。

## 核心论点

### 1. Pets vs Cattle

```
Pets（宠物）：
  - 有名字、有历史
  - 精心维护
  - 死了 = 灾难
  - 不可替代
  
Cattle（牲畜）：
  - 无名、标准化
  - 出问题就替换
  - 死了 = 重新拉一个
  - 完全可替代
```

### 2. CaaS 的影响

```
对应用的要求：
  - 无状态（不依赖本地存储）
  - 容忍重启（快速启动）
  - 幂等（多次运行同结果）
  - 可观测（外部看）

对运维的解放：
  - 不维护具体机器
  - 资源调度自动化
  - 故障自愈
```

### 3. Google 的 Borg/Omega/Kubernetes

```
Borg（内部）：
  - 资源调度
  - 任务编排
  - 故障恢复
  
Omega（Borg 2）：
  - 更灵活的调度
  - 多租户
  
Kubernetes（开源）：
  - Borg 的开源实现
  - 行业标准
```

### 4. 调度策略

```
- Bin-packing：尽量填满节点
- Spread：分散到不同节点
- Affinity：相关任务靠近
- Anti-affinity：副本分散
```

### 5. CaaS 对开发的影响

```
约束：
  - 应用必须适合容器化
  - 不能依赖物理资源
  - 不能依赖 IP 地址
  - 配置外部化
  
收益：
  - 开发环境 = 生产环境
  - 一致性 = 减少 bug
  - 弹性 = 自动扩缩容
```

## 升格候选

**★★★ cattle-not-pets.md**：Cattle vs Pets + 应用无状态化

## 状态

Ch 25 draft 完成。
