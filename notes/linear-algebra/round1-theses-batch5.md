# Mike X Cohen《Linear Algebra for Data Science》Ch13–16 核心论断

> 第一遍精读（round1）。每章 5–8 条精炼论断，标注小节号并给出关键术语的中英对照。
> 源文件：ch13-eigendecomposition.md / ch14-svd.md / ch15-eigen-svd-apps.md / ch16-python-tutorial.md
> 字符量：47 776 + 24 076 + 34 180 + 41 574 = 147 606 字

============================================================
第 13 章　Eigendecomposition（特征分解）
============================================================

1. 　【章首序言 / §13 开篇】
Eigendecomposition 是线性代数的"珍珠（pearl）"，它同时拥有几何解释（旋转不变性轴）、统计解释（最大协方差方向）、动力系统解释（系统稳态）、图论解释（节点在网络中的影响力）等多重身份——同一对象的多重视角正是线性代数赠予数据科学的最重要礼物之一。
术语对照：eigendecomposition 特征分解；eigenvalue 特征值；eigenvector 特征向量。

2. 　【§13 Just for Squares】
Eigendecomposition 仅对方阵（square matrix）定义；对 M×N 非方阵必须用 SVD（Singular Value Decomposition，奇异值分解）；每个 M×M 方阵恰有 M 个特征值与 M 个对应特征向量。

3. 　【§13 Geometry + Equation 13-1】
特征方程 𝐀𝐯 = λ𝐯 的核心不是"矩阵等于标量"，而是"矩阵对向量的作用"等价于"标量对同一向量的作用"——即矩阵–向量乘法退化为标量–向量乘法；它值得被当作线性代数另一关键公式来背诵。

4. 　【§13 Finding Eigenvalues / characteristic polynomial】
求特征值的逻辑链：(1) 从特征方程出发；(2) 移项令其为零向量；(3) 提取 𝐯 后得 (𝐀−λ𝐈)𝐯=0；(4) 𝐯≠0 ⇒ 移位矩阵 𝐀−λ𝐈 必奇异（singular，即不可逆）；(5) 令其行列式为零，得到 characteristic polynomial（特征多项式）后求解 λ。
对 M×M 矩阵特征多项式最高次为 λ^M，故恰有 M 个特征值。

5. 　【§13 Sign and Scale Indeterminacy】
特征向量重要在于其方向（direction）而非大小（magnitude）：任何 α𝐯（α≠0）都是同一特征向量；NumPy/MATLAB/Julia 之间、甚至同一软件不同版本都可能给出符号相反的特征向量——这是宇宙本性，不是 bug；PCA 中有按惯例约定符号的方法。

6. 　【§13 Diagonalizing a Square Matrix / 𝐀𝐕 = 𝐕Λ】
对角化（diagonalization）将 M 个特征方程压缩为单条矩阵方程 𝐀𝐕 = 𝐕Λ；等价地 𝐀 = 𝐕Λ𝐕⁻¹，意味着 𝐕 把矩阵旋入"对角空间（diagonal space）"，𝐕⁻¹ 再旋回来——𝐀 在标准基下稠密，在特征基下稀疏为对角矩阵。

7. 　【§13 The Special Awesomeness of Symmetric Matrices】
对称矩阵（symmetric matrix，𝐀ᵀ = 𝐀）拥有两个数据科学极其关键的性质：
(a) 特征向量两两正交（pair-wise orthogonal），单位化后 𝐕ᵀ𝐕 = 𝐈，即 𝐕 自身就是正交矩阵（orthogonal matrix），求逆只需转置；
(b) 特征值必为实数（real-valued），因此特征向量也是实数——这避免了复数的混乱，故对称矩阵在数据科学中被广泛使用；非对称矩阵的特征向量虽仍线性无关，但不强制正交。
（书中还给出了一个用 (λ₁−λ₂)𝐯₁ᵀ𝐯₂=0 的简短反证。）

8. 　【§13 Generalize / generalized eigendecomposition（向 ch15 LDA 铺垫）】
广义特征分解（generalized eigendecomposition）解决 𝐀𝐯 = λ𝐁𝐯 形式的问题，概念上等价于对 𝐁⁻¹𝐀 做常规特征分解；NumPy 不实现，但 SciPy 提供；在数据科学中，Fisher 线性判别分析（LDA）正是基于两个数据协方差矩阵的广义特征分解。

============================================================
第 14 章　Singular Value Decomposition（奇异值分解）
============================================================

1. 　【§14 章首 / Big Picture】
SVD 是 eigendecomposition 向非方阵的推广：任意矩阵 𝐀 = 𝐔Σ𝐕ᵀ，其中 𝐔（左奇异向量 left singular vectors）、Σ（奇异值 singular values）、𝐕ᵀ（右奇异向量 right singular vectors）三矩阵相乘。奇异值可类比特征值，奇异向量可类比特征向量；在方阵且为对称矩阵的特定情形下两者完全等同。

2. 　【§14 The Big Picture — 核心原创论断 "为何是 data science 最强大工具"】
"Perhaps the most amazing thing about the SVD is that it reveals all four subspaces of the matrix"：𝐔 的前 r 列张成 column space（列空间），后 M−r 列张成 left-null space（左零空间）；𝐕ᵀ 的前 r 行张成 row space（行空间），后 N−r 行张成 null space（零空间）——这是其他分解都不具备的"四空间全景揭示"能力。
术语：column space 列空间；row space 行空间；null space 零空间；left-null space 左零空间；rank 秩。

3. 　【§14 Singular Values and Matrix Rank + 14 节末注脚】
矩阵的 rank（秩）= 非零奇异值的个数；但 chalkboard math 与计算机浮点 math 不等价——np.linalg.matrix_rank 实际是用 tol = S.max() · max(M.shape) · eps 的容差阈值来判定"显著非零"，宁可漏掉小真值也不要把浮点噪声误判为秩，这反映了数值精度与数学理想之间的张力。

4. 　【§14 SVD and Rank-1 "Layers" + low-rank approximation】
将 𝐮ᵢσᵢ𝐯ᵢᵀ 称矩阵的一个 rank-1 layer（秩-1"层"），按 σ 从大到小排序后，前 r 层加和精确复原 𝐀；若只取前 k<r 层，即得到 low-rank approximation（低秩近似）；σ 越小对总方差贡献越小，常对应噪声，可作数据压缩或去噪的天然工具。

5. 　【§14 SVD from EIG】
SVD 概念上极简：只要对 𝐀𝐀ᵀ 做 eigendecomposition 即可——其特征向量即 𝐔，特征值的平方根即奇异值；这一推导同时解释了 SVD 的三大属性：(1) 奇异值非负（平方数非负）；(2) 奇异值必为实数（对称矩阵特征值必实）；(3) 奇异向量正交（对称矩阵特征向量正交）。

6. 　【§14 Converting Singular Values to Variance Explained】
"奇异向量负责指方向，奇异值负责说多远（the singular vectors point, and the singular values say how far）"——奇异向量已单位化，不携带 magnitude 信息，故矩阵全部"方差"都封存在奇异值里；为便于跨数据集比较，应换算为 σ̃ᵢ = 100·σᵢ/Σσ 的 percent variance explained（方差解释百分比），这在 PCA、确定系统复杂度时是常规做法。

7. 　【§14 Condition Number + ill-conditioned】
Condition number（条件数）κ = σ_max / σ_min，衡量矩阵数值稳定性；κ≈10⁴ 意味着解将损失约 4 位有效数字，或最小二乘解中的噪声被放大 10⁴ 倍；κ 越大越接近奇异，矩阵越 ill-conditioned（病态），但"病态"并不等于"坏"——只有当要做求逆或解方程时才需警觉。

8. 　【§14 SVD and the MP Pseudoinverse + Summary】
Moore-Penrose pseudoinverse（MP 伪逆）𝐀⁺ = 𝐕Σ⁺𝐔ᵀ 由 SVD 优雅得到，其中 Σ⁺ 只对非零奇异值取倒数——这使得伪逆可作用于任何尺寸矩阵（高瘦矩阵的伪逆即其左逆 left-inverse，矮胖矩阵即其右逆 right-inverse）；书末把 SVD 定性为"arguably the most important decomposition in linear algebra, because it reveals rich and detailed information about the matrix"。
术语：pseudoinverse 伪逆；left-inverse 左逆；right-inverse 右逆；ill-conditioned 病态。

============================================================
第 15 章　Eigendecomposition and SVD Applications
============================================================

1. 　【§15 章首】
"Eigendecomposition and SVD are gems that linear algebra has bestowed upon modern human civilization"——本章旨在展示，看似复杂的数据科学与机器学习方法其实是前述线性代数概念的"自然延伸"，主要讲 PCA（主成分分析）、LDA（线性判别分析）、低秩近似（low-rank approximation）三个应用。

2. 　【§15 PCA Math + "variance = relevance"】
PCA 的目标是寻找一组正交基向量，使数据的线性加权组合（component，成分）方差最大；其底层假设即 "variance = relevance"——方向上的方差越大越重要；通过最大化 λ = ‖𝐗𝐰‖² / ‖𝐰𝐰‖（即归一化二次型），并用代数化简后可严格证明：PCA 的解就是对数据协方差矩阵 𝐂 = 𝐗ᵀ𝐗 做特征分解；特征向量是各变量的权重，特征值即各方向方差。

3. 　【§15 The Steps to Perform a PCA / latent factor scores】
PCA 五步法：(1) mean-center 后算协方差矩阵；(2) 做特征分解；(3) 按特征值降序排序（PCA 中特征值也称 latent factor scores 潜在因子得分）；(4) 计算 component scores（成分得分）作为加权组合；(5) 换算为 percent variance explained。协方差矩阵对称 ⇒ 主成分必正交，但正交性恰是 PCA 在某些场景下"找错轴"的根源。

4. 　【§15 PCA via SVD】
PCA 既可通过对协方差矩阵做 eigendecomposition 实现，也可通过 SVD 实现——两条路径等价：若对协方差矩阵做 SVD，或对数据矩阵直接做 SVD（其右奇异向量 𝐕 等价于协方差矩阵的特征向量，奇异值的平方根等价于特征值）；对大数据集先算协方差矩阵更灵活，但选哪个常是个人偏好。

5. 　【§15 Linear Discriminant Analysis】
LDA（线性判别分析）由 Fisher 最初提出，可视为 PCA 的扩展：PCA 最大化总方差，LDA 最大化"between-class 方差 / within-class 方差"之比；其解来自 generalized eigendecomposition 𝐂_B𝐰 = λ𝐂_W𝐰，特征向量即权重，generalized eigenvalue 即各成分方差比；广义特征分解的特征向量不强制正交——因为 𝐂_W⁻¹𝐂_B 一般不对称；LDA 即使面对非线性可分数据也只给出线性解，是否合用需由数据科学家判断。

6. 　【§15 Low-Rank Approximations via SVD + Do Computers Use SVD?】
低秩近似的两种实现方式：直接把对应奇异值置零，或更优地构造截断后的瘦版 𝐔、Σ、𝐕——后者还顺便压缩存储；作者明确指出"JPG 等常见图像压缩格式实际上不用 SVD"，它们采用基于人类视觉特性的分块压缩，但"识别少量基向量以高质量重建原图"这一原则与 SVD 压缩相同；SVD 压缩在生物医学成像等领域仍常用。

7. 　【§15 SVD for Denoising】
去噪（denoising）本质是低秩近似的一种应用，区别仅在于选择剔除的成分所依据的是"代表噪声"而非"贡献小"；噪声的奇异值未必小——若噪声源本身强（如仪器缺陷），其对应奇异值可能较大，需结合特征或视觉检查判断；例中给出一个二维 sine grating 噪声被 SVD 拆到两个等大同号奇异值对应方向的图像去噪案例（Exercise 15-14）。

============================================================
第 16 章　Python Tutorial
============================================================

1. 　【§16 章首定位】
本章是"crash course"而非完整教程，目标只是让读者跟上本书其余代码；其他章节的代码可在 GitHub 仓库 mikexcohen/LinAlg4DataScience 下载，但本章强制要求"亲手键入所有代码"——通过肌肉记忆学编程，而不是只读页面。

2. 　【§16 Why Python + transfer learning】
"在数据科学中，Python 基本上就是一台计算器——只不过是一台极强大、极多用途的计算器"；Python 是否会永远统治数据科学，作者坦诚说"I have no idea, but I doubt it"，但不同语言间有强 transfer learning（迁移学习），学 Python 的时间不会被浪费。

3. 　【§16 IDEs + Google Colab】
作者推荐 Jupyter 笔记本环境，自己用 Google Colaboratory（Colab）写作；Colab 免费、与 Google Drive 同步、跨平台跨浏览器可用，是云端运行 Python 的优选；Anaconda 是本地安装的便捷一站式方案。

4. 　【§16 Data Types】
变量即对内存中数据的引用；Python 有四种核心类型：int（整数）、float（浮点数）、str（字符串）、list（列表）；float 与 int 在人眼看可能一样，但被函数区别对待；'5'（字符 str）与 5（数字 int）是两种类型；type() 函数可查类型；错误信息是学习的入口——"好程序员与坏程序员的区别在于前者从错误中学习"。

5. 　【§16 Indexing + 0-based】
Python 使用 0-based indexing（从 0 开始索引），作者坦言 "0-based indexing will always be a source of confusion and errors"——它永远是混淆与错误的源头，必须时刻警觉；负索引 aList[-1] 表示倒数第一个元素。

6. 　【§16 Functions + Methods + def/return】
函数（function）= 一段可重复调用的代码块；方法（method）= 绑定在变量上的函数，通过点号调用（如 aSmallList.append('time')）；用 def 关键字定义函数，函数体需缩进两个空格，return 语句指定输出；作者建议只在同一段代码需要多次调用时才封装函数。

7. 　【§16 Libraries + NumPy】
Python 基础安装仅含少量内建函数，专业功能靠 libraries（库）扩展；目前有逾 130 000 个 Python 库；最重要的是 NumPy（"numerical Python" 缩写），约定用 import numpy as np 导入，np.linalg 是其内的线性代数子模块；NumPy array 是专为数学运算设计的数据结构，比 list 更适合矩阵与向量运算。

8. 　【§16 Translating Formulas to Code + soft coding】
把数学公式翻译成代码的关键技能；linspace 比 arange 边界 inclusive（包含），arange 边界 exclusive（不含）；sigmoid 函数被作为 soft coding vs hard coding 的范例——把 α、β 抽成 Python 变量使代码易读、易改、易调试；作者结语："Mathematics is beautiful, Python is your canvas, and code is your paintbrush!"——用代码理解数学是学习数学的最佳方式。

============================================================
批注 (Batch 5 总结)
============================================================
- 最具原创性的判断集中在 ch14 §14 The Big Picture：SVD 能"一次性揭示四个子空间"是其凌驾其他分解的核心理由。
- ch13 的核心原创点：把 eigenvalue equation 视作"矩阵效果 = 标量效果"（而非"矩阵等于标量"），并通过 shifted matrix → determinant = 0 → characteristic polynomial 的逻辑链把"求特征值"变成"解多项式"；对称矩阵的"两必"（正交、实数）是数据科学偏爱它的原因。
- ch15 的核心原创点：把 PCA 严格推到"求归一化二次型最大方向 ⇒ 协方差矩阵特征分解"，并把 LDA 定位为 PCA 的"between/within 方差比版"——同样归于广义特征分解。
- ch16 的核心方法论：作者反复强调"亲手打字学习编程""数学用代码来理解""错误是老师"——这是全书最具个人特色的学习观。