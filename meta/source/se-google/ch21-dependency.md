---
title: Ch 21 - 依赖管理
type: concept
layer: meta-source
group: se-google
status: draft
confidence: ★★★
source: Software Engineering at Google Ch 21
last_updated: 2026-06-22
---

# Ch 21 - 依赖管理

## 一句话

**依赖是债务**——每个依赖都增加维护成本，必须主动管理。

## 核心论点

### 1. 依赖的 3 维

```
Direct vs Transitive（直接 vs 传递）
  - 直接依赖：你写的
  - 传递依赖：你依赖的依赖

Semantic Versioning：
  - Major：不兼容
  - Minor：向后兼容
  - Patch：bug fix
```

### 2. 依赖管理原则

```
1. 最小化
   - 只用必要的依赖
   - 评估替代（自己写 vs 引入）
   
2. 锁定
   - 精确版本
   - hash 校验
   - 可重现构建
   
3. 更新策略
   - 主动更新（不要等到落后）
   - 自动 PR（Dependabot）
   - 测试覆盖（兼容性）
   
4. 弃用
   - 跟随上游
   - 替代方案
   - 迁移路径
```

### 3. SBOM（Software Bill of Materials）

```
记录所有依赖（含传递）
  - 安全审计
  - 合规（license）
  - 漏洞追踪
```

### 4. 大规模依赖管理

```
挑战：
  - 数十万依赖
  - 跨团队影响
  - 安全性
  
方案：
  - 中央管理（团队）
  - 自动化工具
  - 安全扫描
```

## 升格候选

**★★★ dependency-management.md**：依赖 3 原则 + SBOM

## 状态

Ch 21 draft 完成。
