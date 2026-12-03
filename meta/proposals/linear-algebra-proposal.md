# 骨架演进记录 — 第 6 本原书 Linear Algebra for Data Science 灌注

## 触发原因

V2 框架前 5 本原书（控制论/IDDD/SE@G/EDM/Clean Coder）覆盖了"系统/业务/规模/时间/人"5 维——但**都未直接给数学骨架**。

第 6 本 = Mike X Cohen *Practical Linear Algebra for Data Science*（16 章 + Python Tutorial）：
- 主焦点：**空间维度的离散数学**——向量/矩阵/子空间/分解
- 与前 5 本的关系：补充 V2 框架的**数学底层**——以前 5 本都在"工程层"对位，Linear Algebra 是"数学层"

## 工作流

按既有工作流执行：
1. 解析 EPUB（zip 直抽，ebooklib 在 broken manifest 上失败 → 绕过）→ 16 章节
2. 第一遍 dump → notes/linear-algebra/ch01-ch16.md + ch16-python-tutorial.md（500K 字符）
3. 第一遍论断提取 → 5 批并行 → round1-theses-batch{1..5}.md（482 行 / 65KB / 90+ 论断）
4. 第二遍按 7 节点对位（见本文档"七节点对位表"）
5. 灌注 → 7 主文档段 5 收尾 + 段 6 失效模式补强
6. 校验 + commit + push

## 七节点对位表

| 节点 | Linear Algebra 主对位 | 关键论断 |
|---|---|---|
| B1 认识对象 | 数据是向量、对象是矩阵 | T1-1 现代 LA 计算性 / T2-1 向量是有序数列 / T13-1 eigendecomposition 多重视角 |
| B2 认识自己 | 模型 vs 数据 = 矩阵 vs 实际值 | T11-1 数据 y 不在列空间 / T11-3 几何投影重推代数公式 |
| B3 分解 | SVD 揭示四子空间 | T14-2 SVD 揭示四子空间 / T14-4 rank-1 layer |
| B4 抽象 | 基 = "尺子集"，特征基 = 最优基 | T3-7 寻找最优基 = ML 本质 / T13-6 对角化 = 特征基下稀疏 |
| B5 反馈 | 伪逆 = 反馈修正 + 病态矩阵 = 反馈不稳 | T8-1 左逆是 LA 最重要的贡献 / T14-7 条件数 |
| B6 权衡 | 截断 SVD = 方差 vs 维度的权衡 | T14-4 低秩近似 / T11 QR vs 左逆数值稳定性 |
| B7 演化 | least squares = 系统演化最优逼近 | T11-2 β = (X^TX)^-1 X^Ty 圣杯 / T12 多元共线性 |

## V2 框架对位全景（第 6 本后）

前 5 本覆盖：
- **系统**（控制论）= 物理/数学描述（时间维度）
- **业务**（IDDD）= 概念切分
- **规模**（SE@G）= 工程纪律
- **时间**（EDM）= 时间维度的离散事件
- **人**（Clean Coder）= 职业纪律

Linear Algebra 新增：
- **数学**（Linear Algebra）= **空间维度的离散数学** —— 向量/矩阵/子空间/分解

**6 维齐全 = 框架更饱和**，但**不是 V3 触发信号**——因为：
1. 所有论断都嵌入 7 节点，**无新姿态**
2. Linear Algebra 主要是给 B1/B4/B5 提供数学底层加深，不是新维度
3. 7 节点经过 7 轮验证（控制论/IDDD/SE@G/EDM/Clean Coder/Linear Algebra）稳定

## 7 主文档灌注动作

| 主文档 | 段 5 收尾补强 | 段 6 新增失效模式 |
|---|---|---|
| B1 认识对象 | eigendecomposition 多重视角 + 向量作为数据序列 | "把抽象数学对象当数据序列" |
| B2 认识自己 | least squares = 模型 vs 真实数据的对位 | "用正交投影代替差值" |
| B3 分解 | SVD 揭示四子空间 + rank-1 layer | "分解时丢掉关键奇异值" |
| B4 抽象 | 寻找最优基 = ML 算法本质 + 对角化 | "basis 选择没经过最优性论证" |
| B5 反馈 | 左逆公式 + 条件数 = 反馈不稳 | "忽视矩阵病态 = 反馈环爆炸" |
| B6 权衡 | 低秩近似 = 方差 vs 维度 | "截断数 k 拍脑袋" |
| B7 演化 | β 公式 = 系统演化最优逼近 | "多元共线性 = 演化路径退化" |

## 产出清单

- /home/ubuntu/world-map/notes/linear-algebra/（16 章 dump + 5 批论断，drafts 不入 git）
- /home/ubuntu/world-map/meta/proposals/linear-algebra-proposal.md（本文件，AI 协作记忆）
- 7 主文档段 5 收尾补强 + 段 6 失效模式 V2.9 加

## V2.x 自评（Linear Algebra 后）

- 16 章原文读完 ✓
- 90+ 论断提取 ✓
- 7 节点全部补强 ✓
- 框架对位 6 维齐全 ✓
- **V3 仍未触发**——V2 = 稳定态

## 后续

骨架收敛已 7 轮。下一本原书（如果有的话）可能：
- 触发新姿态 → 骨架重构
- 或者进一步加深现有 7 节点 → 继续 V2.x

当前不再迫切触发 V3。下次想读什么书时，先做骨架审视决定。