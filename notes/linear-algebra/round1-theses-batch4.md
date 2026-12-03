round1-theses-batch4 — Row Reduction + LU / Linear Models + Least Squares / Least Squares Applications

书目:Mike X Cohen, Linear Algebra for Data Science (2025)。本批次覆盖第 10–12 章,主题集中:从行化简到 LU 分解,再到一般线性模型与最小二乘法,最后落到真实数据应用。Mike 在这三章里反复强调一个论点——data scientist 不必亲手做行化简,但必须懂它,因为它把"方程组求解/矩阵分解/最小二乘"三条线串成一根。

================================================================
第 10 章 — Row Reduction and LU Decomposition
================================================================

[10.0 章首导言] LU 与 QR 一样是"数据科学算法的计算脊梁"(computational backbone),包括最小二乘模型拟合和矩阵求逆;本章因此被作者定性为线性代数教育的"枢轴章节"(pivotal)。

[10.0 章首导言] 真正的学习顺序必须先学方程组 → 行化简(row reduction)→ 高斯消元(Gaussian elimination)→ 阶梯矩阵(echelon matrix)→ 置换矩阵(permutation matrix),最后才到 LU 分解;不能跳级。

[10.2 Working with Matrix Equations] 处理矩阵方程时,矩阵乘法不交换(non-commutative)所以左乘/右乘必须严格同步——这一非交换性是后续 LU/QR/最小二乘公式中"左逆 vs 右逆"分野的根。

[10.3 Row Reduction] 行化简的目标一句话记死:"把稠密矩阵(dense matrix)变换成上三角矩阵(upper-triangular matrix)"——上三角形式即 echelon form(阶梯形式)。

[10.3 Row Reduction] 行化简本质是"通过矩阵左乘 L⁻¹"实现的线性变换,即 L⁻¹A = U;L⁻¹ 记录所有行操作的累积效应,这正是 LU 分解 L 的来源。

[10.4 Is Row Reduction Always So Easy?] echelon form 不是唯一的(同一矩阵可有无穷多种合法阶梯形),因此 Python/Numpy 故意不提供计算 echelon form 的函数;只有加上约束的两种唯一形式才存在——reduced row echelon form (RREF) 与 LU 分解里的 U。

[10.5 Gaussian Elimination] Gaussian elimination 其实由古代中国数学家早于 Gauss 两千年发明、Newton 早于 Gauss 几百年再发现;现代计算机仍然在跑 Gauss-Jordan 路线,只附加少量数值稳定性修正。

[10.5 / 10.6 Gauss-Jordan] RREF 一定在左上角产生一个单位阵子矩阵(identity submatrix);因此把方阵 A 与单位阵 I 增广后做一次 RREF,即可同时得到 A⁻¹——这条路径可绕开行列式求逆,但代价是大量除法带来的数值精度风险。

[10.7 LU Decomposition] LU = "lower-upper",即 A = LU,把矩阵拆成下三角 × 上三角;若约束 L 对角线全为 1,则对满秩方阵分解唯一;SciPy 实际返回的是 PA = LU 形式(P 为 permutation matrix 置换矩阵),与教科书 PAᵀ = LU 写法有出入。

[10.7 Row Swaps / Permutation] 置换矩阵 P 是正交矩阵(orthogonal matrix),因此 P⁻¹ = Pᵀ——这一性质让 PA = LU 与 A = PᵀLU 两种写法可严格互译。

[10.章末 Summary + 10.Ex-3] LU 分解的"副产品"应用:行列式 = U 对角线之积(因 det(L)=1),矩阵逆 = U⁻¹L⁻¹P;作者特别提醒——Python 不报错 ≠ 代码正确,这是 data scientist 最容易栽的坑(贯穿全书反复出现的元教训)。

================================================================
第 11 章 — General Linear Models and Least Squares
================================================================

[11.0 章首导言] 统计模型与一般数学模型的关键区别:统计模型含有需要用数据拟合的"自由参数"(free parameters);求参数的数学本身只是线性代数,无新数学。

[11.1 General Linear Models + Terminology Table 11-1] 线性代数与统计学的术语映射是这章最值钱的"翻译表":A→X(设计矩阵 design matrix), x→β(回归系数 regression coefficients), b→y(因变量/观测数据 dependent variable);统计学家用 Xβ = y,线性代数家用 Ax = b。

[11.2 Setting Up GLM] 搭建 GLM 的四步流水线:(1) 定义预测方程,(2) 把观测数据映射进方程,(3) 堆叠成矩阵方程,(4) 解方程——其中第 4 步就是本章的核心。

[11.3 Solving GLMs] 最小二乘解的"圣杯公式"——β = (XᵀX)⁻¹ Xᵀ y 必须刻进脑子里:它被称为"应用线性代数里最重要的方程之一",在论文、教材、博客、Python docstring 甚至"塔吉克斯坦的广告牌"上都会出现。

[11.3 Left-Inverse vs Numpy] 显式求 (XᵀX)⁻¹ 在数学上正确,但数值稳定性差;生产里更稳的是 QR 与本章将引出的 LU/NumPy 内部调用 LAPACK 的更稳定算法——作者反复提醒"概念上左逆 = 最小二乘,工程上交给 LAPACK"。

[11.4 Is the Solution Exact?] 数据向量 y 几乎从来不在设计矩阵 X 的列空间(column space)里——因为模型是对世界的简化、真实数据含噪声;所以必须引入残差项 ε,把方程改写为 Xβ + ε = y,ε = Xβ - y。

[11.4 + 11.5 Geometric Perspective] GLM 的几何视角:列空间是低维子空间(因 N<<M,样本数远大于预测变量数),y 在子空间外,目标是找 Xβ 让其"正交投影"到列空间上;这与第 2 章学的正交向量投影(orthogonal vector projection)一脉相承——Xᵀ(y - Xβ) = 0 直接推出最小二乘公式。

[11.6 Why Does Least Squares Work?] "最小二乘"中"二乘"指误差的平方(squared errors / SSE),因为只最小化误差会让模型预测跑向负无穷;最小化 ||ε||² 等价于最小化预测值到 y 的几何平方距离——因此"least"指最小化,"squares"指平方距离。

[11.7 All Roads Lead to Least Squares] 三条独立路径(代数矩阵求逆、几何正交投影、微积分最小化平方误差)殊途同归到同一个 β 公式——这是全书反复出现的"收敛主题",作者称之为"美丽的事情"(a beautiful thing)。

[11.8 GLM in a Simple Example + intercept] 无截距(intercept)的设计矩阵把最佳拟合线强制穿过原点 y = mx,常导致 SSE 大幅偏高;截距项 β₀ 在数据矩阵中就是一列全 1 的向量,加上它才能让拟合线在 y 轴任意高度通过——这是回归建模里"是否要截距"的几何本质。

[11.9 Least Squares via QR] QR 分解解最小二乘避开了对 XᵀX 的"再平方",不需显式矩阵求逆,R 上三角可通过回代(back substitution)直接求解;主风险在 Q 的计算,但用 Householder reflections 实现时已足够稳——这是为什么工程上更倾向 QR/NumPy 而非教学上的左逆。

[11.Summary + 11.Summary 关键take-home] data scientist 没借口不精通统计:本章用到的所有数学在前面章节都已学过;只要跨过术语翻译关,统计学就是换皮的线性代数。

================================================================
第 12 章 — Least Squares Applications(真实数据)
================================================================

[12.0 章首导言] 本章目标不是重复公式,而是用真实数据(首尔 9000 条共享单车 + 人口倍增)演示 least squares 的工程细节,并引入多重共线性(multicollinearity)、多项式回归、网格搜索(grid search)三个延伸概念,以及"reduced-rank 设计矩阵"这一困难情形。

[12.1 Predicting Bike Rentals — 设计常识] 跑回归前必做两件事:(a) 用 scatterplot/correlation matrix 肉眼检查数据;(b) 把分类变量正确编码(季节是循环的而回归是线性的,直接 1–4 编码错;作者用 0/1 二值化春/夏 vs 秋/冬)——这是 data science 中"模型选择比公式重要"的典型示范。

[12.1 + 12.2 负预测值] 线性最小二乘即使 R²=0.097、预测出"负数租车量"也不报错——Python 不会抗议数学上合法但语义荒谬的结果;作者借此强调"无报错"不等于"模型正确",这是 data scientist 必须具备的批判性判断。

[12.4 Multicollinearity] 多重共线性(multicollinearity) = 线性代数里的"线性依赖"(linear dependence) = 设计矩阵降秩(reduced-rank) = 矩阵奇异(singular)——这是同一件事的四个学科别称;reduced-rank 设计矩阵没有左逆,最小二乘无法解析求解。

[12.5 Solving GLMs with Multicollinearity] 降秩情形下解不唯一,但可用 MP 伪逆(pseudoinverse / Moore-Penrose pseudoinverse)选"最小范数解"(minimum-norm solution / min-norm),常用于生物医学成像;不过作者强调降秩通常是"模型或数据出 bug"(数据录入错误、编码错误)的信号,不该假装没事。

[12.6 Regularization] 正则化(regularization)= 把设计矩阵"偏移"(shift)A + λI,把 singular / ill-conditioned 矩阵拉回满秩(full-rank)且可逆;Ridge/L2、Lasso/L1、Tikhonov、shrinkage 都是其别称。

[12.6 正则化实操细节] 作者选择按 Frobenius 范数的平方 ∥X∥²_F 来缩放 λ 项——γ=0 等价于无正则化;γ 解释为"正则化的比例"(proportion of regularization),而非绝对值;这样跨量纲数据可比。

[12.7 Polynomial Regression] 多项式回归(polynomial regression)只是把设计矩阵的列换成 x⁰, x¹, …, xⁿ,数学上仍是普通最小二乘;n 阶多项式有 n+1 个回归系数(含截距),polynomial functions 就是建模数据的基向量(basis vectors),用于曲线拟合、时间序列、剂量反应、地震波/脑活动空间建模等。

[12.8 Grid Search] 网格搜索(grid search)是对参数空间离散采样后挑最小 SSE 的暴力方法;当模型非线性、least squares 不可用(如深度学习的超参数 hyperparameter 搜索)时退而求其次;其代价是分辨率 × 范围决定精度——分辨率不足时最优解会偏移甚至落到参数范围外。

[12.8 + Summary analytic vs grid search] 在同样的"快乐学生"玩具数据上,解析最小二乘给出 [23.13, 3.70],网格搜索(分辨率 100)给出 [22.86, 3.67]——几乎重合但并不相等;作者结论是"线性可解时永远别用网格搜索",least squares 又准又快又确定(deterministic)。

[12.Summary + 12.Ex-3 终极take-home] reduced-rank 设计矩阵下三种求法的对比最具警示意义:left-inverse 的 R²=0.0615 且系数完全跑偏,NumPy lstsq 与 statsmodels 都给出 R²=0.3126 的稳定解——前者甚至完全"不报错地给出错误答案";这条实战对比把"理解线性代数 ≠ 只会调包"刻成 data scientist 的肌肉记忆。

================================================================
跨章元论断(三章合读)
================================================================

[贯穿三章的核心叙事] Mike 的根本论断:data scientist 工作中 99% 的时间不需要手算 echelon form / left-inverse,但必须能在 mental model 上跑通"方程组 → 矩阵方程 → 正交投影 → 最小二乘"这条主线,因为当你面对 multicollinearity、condition number 爆表、模型预测出负数量这类现实灾难时,只有这套几何-代数直觉能告诉你是数据 bug、模型 bug 还是算法不稳——这是本书第二篇的高潮。

[术语速查(首次出现处)] rank 秩 [10.3 echelon 形式引出] / Gaussian elimination 高斯消元 [10.5] / LU decomposition LU 分解 [10.7] / pseudoinverse 伪逆(MP 伪逆)[12.5] / over-determined 方程多于未知数(此概念在 11.4 通过"列空间维度 < 环境维度"间接出场,即 N<<M 的统计常态) / left-inverse 左逆 [11.3] / RREF reduced row echelon form 简化行阶梯形 [10.5/10.6] / permutation matrix 置换矩阵 [10.7] / multicollinearity 多重共线性 [12.4] / regularization 正则化 [12.6] / grid search 网格搜索 [12.8] / Frobenius norm 弗罗贝尼乌斯范数 [12.6] / SSE sum of squared errors 误差平方和 [11.6] / intercept 截距 [11.2] / design matrix 设计矩阵 [11.1 Table 11-1]。