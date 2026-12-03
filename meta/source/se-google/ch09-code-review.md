---
title: Ch 9 - Code Review
type: concept
layer: meta-source
group: se-google
status: draft
confidence: ★★★★★
source: Software Engineering at Google Ch 9
last_updated: 2026-06-22
---

# Ch 9 - Code Review

## 一句话

**Code Review = 知识共享，不是 QA**——它的最大价值是教学，最小价值是抓 bug。

## 核心论点

### 1. CR 的 3 个目的（按重要性）

```
1. 知识共享（最重要）
   - 作者：强迫清晰表达
   - Reviewer：理解代码 + 团队思维
   - 团队：心智模型同步
   
2. 代码质量
   - 设计 review
   - 风格一致
   - 测试覆盖
   
3. 发现 bug（最少价值）
   - 但常被高估
```

### 2. CR 流程

```
1. 作者写代码 + 自测
2. 作者写 commit message + 描述
3. 作者提交 CR
4. Reviewer 在合理时间内 review（< 24h）
5. 多轮迭代直到 LGTM
6. 提交
```

### 3. CR 的速度

```
快速 CR 的价值：
  - 减少 WIP（work in progress）
  - 减少 merge conflict
  - 加快反馈循环
  
"24 小时规则"：
  - 第 1 个工作日内响应
  - 否则 LGTM auto-apply
```

### 4. 优秀的 Reviewer

```
原则：
  - 友好（教学，不是审判）
  - 具体（"改成 X" 不是 "改一下"）
  - 解释 why（"为什么 X 不好"）
  - 区分 must-have 和 nice-to-have
  
不好的 Reviewer：
  - 吹毛求疵（风格 vs 实质）
  - 个人偏好（"我不会这么写"）
  - 完美主义（永 LGTM）
```

### 5. 优秀的 Author

```
原则：
  - 小而专的 PR（< 400 行）
  - 清晰的 commit message
  - 描述为什么（不是只写 what）
  - 自己先 review（自我批评）
```

## 升格候选

**★★★★ code-review-purpose.md**：CR 的真正目的 + 速度原则 + 文化

## 状态

Ch 9 draft 完成。
