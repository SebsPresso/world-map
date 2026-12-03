---
title: 分支整理记录
type: case
layer: meta
group: git-workflow
status: draft
last_updated: 2026-10-17
related:
  - /meta/git-workflow/
  - /meta/evolution-log/
  - /aesthetics/brand-capabilities/
---

# 分支整理记录

2026年10月17日核对分支历史、完整文件树与各工作区状态，将后续整理基线对齐到最新品牌系统成果，并保存此前未提交的教学草稿。

## 本次采用的基线

| 分支或引用 | 核对时提交 | 职责与处理 |
|---|---|---|
| `origin/master` | `757b520` | 主干发布基线；本次保持 |
| `origin/codex/aesthetics-brand-system` | `c751df8` | 在主干后追加两个提交，包含品牌能力、C站点与反向审计；作为整理的输入 |
| `codex/brand-learning-path` | 与上一行相同 | 当前工作分支，从主干快进接入上述成果；解除原先对远端主干的默认跟踪 |
| `codex/commercial-art-broad-scan` | `2b289f6` | 研究来源分支，内容已由主干整合提交接收，保留回查 |
| `origin/codex/document-hero` | `28c940c` | Hero来源分支，内容已由主干整合提交接收，保留回查 |

快进没有产生合并提交，也没有改写原有历史。后续结构调整从当前基线进行，不再从较早研究分支重复引入成果。主干仍需另行决定何时接收这两个功能提交及后续调整。

## 怎样确认旧分支内容已经整合

研究来源分支与主干中的`cc7c012`有完全相同的Git tree对象；Hero来源分支与主干中的`fe8f4d1`亦有完全相同的tree对象。它们的提交身份不同，但对应整合时的完整文件内容相同，因此不按提交图上的分叉再次合并。

`codex/aesthetics-texture`和`codex/aesthetics-value-structure`的本地分支尖端均为主干祖先。它们与本地`master`各在其他worktree中检出；核对时工作区干净，本次保持其分支及工作区。

## 教学草稿的保存

此前新增的一份艺术基础原理与十份品牌四步教学文件，均为未提交的新文件。先复制到本机`.tmp/branch-organization-2026-10-17/learning-drafts/`，逐份比较SHA-256一致后，从当前正文目录移出。保存路径和哈希由同目录上级的`draft-manifest.json`记录。

这11份草稿尚未接入导航、未完成构建验证；它们不作为当前正式教学内容。恢复内容整理时，先对照最新品牌能力页、概念推导和审计结果，决定采用、改写或放弃哪些部分。

## 对最新内容的核对

最新版本已增加[品牌能力地图](/aesthetics/brand-capabilities/)、[策略到概念](/aesthetics/brand-capabilities/strategy-to-concept)、[评价与选优](/aesthetics/brand-capabilities/evaluation-selection)，以及实际站点和反向审计。现有[美学入口](/aesthetics/)与[侧栏对应的内容地图](/aesthetics/00-structures/content-map)仍同时组织艺术和品牌内容；能力地图主要按当前问题分流，四步草稿尚未与这些内容衔接。

后续内容重构需要处理三项连接：艺术基础到商业任务的边界；原理、操作与案例各自的阅读职责；默认四步教学与现有能力专题、验证和交接的交接位置。品牌研究的来源判据与设计教学的继续条件分别处理，避免把来源检查齐全直接当作设计推导已经成立。

## 基线校验中的修正

Windows上原语义检查器混用路径分隔符，误扫依赖与临时目录；CRLF使已有检验状态无法读取。原自测有三项失败。本次统一扫描路径与引用索引的分隔符、兼容CRLF，并修正两处测试路径的跨平台处理，补充排除路径、相似目录名保留和换行一致性用例。

判据正文和它们的实际检验状态保持原意。检查器读取成功只说明状态已登记，各判据是否得到验证仍按对应字段解释。

## 回查与接续

已整合的来源分支、其他worktree及原始研究资料保持可回查。快进前的提交可用于比较本次输入，草稿备份可用于逐份恢复；本次校验修正和记录以工作区差异保存，尚未提交或推送。

## 相关链接

- [Git工作约定](/meta/git-workflow/)
- [最新品牌知识与能力](/aesthetics/brand-capabilities/)
- [品牌推导的反向审查记录](/meta/brand-vi-research/brand-system-audit-20261016)
