# Round 1 核心论断 — Batch 2

> 范围：Mike X Cohen《Linear Algebra for Data Science》
> 第 4 章 Vector Applications + 第 5 章 Matrices Part 1 + 第 6 章 Matrices Part 2
> 提取规则：每章 5–8 条精炼论断；标注章节小节；关键术语中英对照

---

## Chapter 4 — Vector Applications

来源：/home/ubuntu/world-map/notes/linear-algebra/ch04-vector-apps.md

【1】皮尔逊相关系数（Pearson correlation coefficient / ρ）本质上只是"三个点积"——对两个均值中心化（mean-centered）变量做点积，再除以两向量范数（vector norm）的乘积；这一改写把统计学里的神秘公式直接收编进线性代数语汇。（§4.1 Correlation and Cosine Similarity）

【2】ρ 与余弦相似度（cosine similarity / cos(θ)）公式相同但前提不同：ρ 假设变量已均值中心化，cosine similarity 不做均值中心化——所以对 [0,1,2,3] 与 [100,101,102,103]，ρ = 1 但 cosine similarity ≈ .808，这说明两者都不是错的，只是对"相关"一词作了不同的统计假设。（§4.1.2 Correlation Versus Cosine Similarity）

【3】Pearson 和 cosine similarity 都只能反映"线性"关系——因为它们的底层运算（点积 dot product）本身是线性操作，遇到非线性结构（如抛物线）就返回 0；这是用线性代数视角理解相关性最重要的边界。（§4.1.2）

【4】时序滤波（time series filtering）的核心机制是滑动点积：用一个精心设计的核（kernel / 模板）与信号逐段做点积，输出新的时序表示局部匹配程度——没有点积就没有音乐、无线电、卫星通信；这是 dot product 在工程上最被低估的角色。（§4.2 Time Series Filtering and Feature Detection）

【5】核（kernel）= 工程化的"特征探测器"：边缘检测核 [−1, +1] 在平坦处输出 0、跳变处输出 ±1；钟形核做低通滤波；把中心翻成 −1 再均值中心化就变成高通滤波——同一个 dot product 机制，kernel 形态决定特征语义。（§4.2 + Exercise 4-5/4-6/4-7）

【6】k 均值聚类（k-means clustering）里"广播（broadcasting）"是隐形引擎：欧氏距离公式在代码里被改写成 `np.sum((data - centroids[ci,:])**2, axis=1)`，其中 1×2 的质心（centroid）被隐式拉伸到与 150×2 的数据矩阵相容——这是线性代数"用向量思维取代 for 循环"的范式转换。（§4.3 k-Means Clustering）

【7】k-means 代码里故意省略了欧氏距离公式中的开方——因为平方距离与距离是单调相关的，"哪个质心最近"的判断不受影响，省掉 sqrt 既简化代码又不影响结果。这是"理解算法意图比死守公式更重要"的一次具体示范。（§4.3）

【8】本章主张：把"相关 = 点积 + 归一化"、"滤波 = 滑动点积"、"聚类 = 向量距离迭代"这三条线索串起来，整本线性代数的应用图景就是"点积范本 + 范数度量"的组合。（§4 全章总结性判断）

---

## Chapter 5 — Matrices, Part 1

来源：/home/ubuntu/world-map/notes/linear-algebra/ch05-matrices-1.md

【1】矩阵（matrix）不是"电子表格"那种平面概念，而是同一对象的多种合法视图——按列向量堆叠（observations-by-features 数据表）、按行向量堆叠（多通道时序）、或按单元素排列（图像像素强度）；同一矩阵在不同语境下应切换到最贴切的视角。（§5.1 Creating and Visualizing Matrices in NumPy）

【2】数学用 1-based 索引、Python 用 0-based 索引——这是新手第一个跨语言坑；a_{3,4} 在数学符号里指第 3 行第 4 列，在 NumPy 里写作 `A[2,3]`。（§5.1.2 Visualizing, Indexing, and Slicing Matrices）

【3】"特殊矩阵"不是装饰性概念，而是带"家族属性"的工具集：方阵（square matrix）/对角矩阵（diagonal matrix）/三角矩阵（triangular matrix）/单位矩阵（identity matrix 𝐈）/零矩阵（zeros matrix）——每类都有专属 NumPy 构造器和后续会用到的不变量（invertibility、stability 等）。（§5.2 Special Matrices）

【4】"矩阵平移（shifting a matrix）"是把标量加到方阵对角线上：形式上写为 𝐀 + λ𝐈；只改对角线、不污染非对角线元素。这一操作的两大应用是求特征值（eigenvalues）和模型正则化（regularization）；λ 通常取矩阵范数或特征值的某个分数。（§5.3.2 "Shifting" a Matrix）

【5】Hadamard 乘法（Hadamard multiplication ⊙，又叫 element-wise multiplication）按元素相乘；NumPy 里 `A * B` 就是 Hadamard，而 `A @ B` 才是真正的矩阵乘法——从 MATLAB 转入 Python 的人最容易在这里翻车。（§5.3.3 Scalar and Hadamard Multiplications）

【6】标准矩阵乘法（standard matrix multiplication）的合法性判据是"内维一致、外维定形"：(M×N)(N×K) = M×K；且 AB ≠ BA 一般成立——矩阵乘法天然不满足交换律，这是后续学习逆矩阵、特征分解时反复依赖的"非交换"基础。（§5.4.1 Rules for Matrix Multiplication Validity）

【7】矩阵-向量乘法（matrix-vector multiplication）是把"标量乘向量再求和"打包成单步操作——把若干向量按列排成矩阵、把权重排成向量，一次乘法即得线性加权组合（linear weighted combination）；同时也是几何变换（旋转+伸缩）的代数机制，进而自然引出特征向量（eigenvector）/特征值（eigenvalue）的概念。（§5.4.3 Linear weighted combinations / Geometric transforms）

【8】转置（transpose）满足 LIVE EVIL 法则：(LIVE)ᵀ = Eᵀ Vᵀ Iᵀ Lᵀ——多个矩阵乘积的转置等于各矩阵分别转置后再逆序相乘。这是用"调换 + 倒序"两条规则一站式解决一切转置问题，是本章最具记忆点的小口诀。（§5.5.1 LIVE EVIL）

【9】对称矩阵（symmetric matrix, 𝐀 = 𝐀ᵀ）必为方阵；而任意矩阵 𝐀（哪怕非方、非对称）只要乘以自身的转置 𝐀ᵀ𝐀 或 𝐀𝐀ᵀ 就自动得到一个对称方阵——这是从任意数据矩阵"无中生有"出对称矩阵的乘法诀窍，也是后续协方差矩阵、Gram 矩阵、奇异值分解的共同起点。（§5.6 Symmetric Matrices）

---

## Chapter 6 — Matrices, Part 2

来源：/home/ubuntu/world-map/notes/linear-algebra/ch06-matrices-2.md

【1】"矩阵范数（matrix norm）"不是一个数而是一族数——分为逐元素范数（element-wise / entry-wise，反映矩阵元素大小）和诱导范数（induced norm，反映矩阵对向量的伸缩比例）；这种二分法贯穿整个范数理论。（§6.1 Matrix Norms）

【2】最常用的逐元素范数是 Frobenius 范数（Frobenius norm / ℓ₂ 范数），定义为所有元素平方和再开方；它还有第二种等价写法 ‖A‖_F = √(tr(AᵀA))——因为 AᵀA 的每个对角元就是该行与自身的点积。这条恒等式把范数和迹（trace）连了起来。（§6.1 + §6.1.1 Matrix Trace and Frobenius Norm）

【3】矩阵空间家族有四个成员：列空间（column space C(A)）、行空间（row space R(A) = C(Aᵀ)）、零空间（null space N(A)）、左零空间 N(Aᵀ)。行空间与零空间彼此正交——这不是巧合，而是 Ay = 0 的定义直接内嵌了"每个行向量与 y 的点积为 0"。（§6.2 Matrix Spaces）

【4】列空间的维度等于矩阵的秩（rank）这一结论有一个反直觉推论：非方矩阵的行空间与列空间所在的坐标空间不同（如列空间 ⊆ ℝ^2、行空间 ⊆ ℝ^3），但它们的维度相同——这就是"列空间和行空间不同，但维数相同"。（§6.2 + §6.3 Rank）

【5】判断向量 v 是否在列空间 C(A) 里的算法极简但威力大：把 v 增广（augment）到 A 右边得到 Ã，比较 rank(A) 与 rank(Ã)——相等则 v ∈ C(A)，否则不在。这一算法背后就是线性最小二乘法（least squares）的核心机制，是 ANOVA、回归、一般线性模型的共同数学地基。（§6.3.2 In the Column Space?）

【6】rank 是矩阵的唯一非负整数，且 r ≤ min{M, N}；random matrix 因从连续分布中抽样，几乎必然满秩（full-rank），这让 `np.random.randn()` 成为线性代数学习里"作弊级"工具。Shift 矩阵（𝐀 + λ𝐈）则保证满秩——这是数值稳定性和可逆性的"安全垫"。（§6.3 + §6.3.4 Rank of Shifted Matrices）

【7】NumPy 计算 rank 的方式是 `count_nonzero(S > tol)`：不数真正的"非零奇异值"，而是用一个比矩阵元素小 10–12 个数量级的容差（tolerance）阈值过滤。这是抽象数学里"rank 唯一"和数值计算里"rank 是估计值"之间的关键反差——理解这一点才能理解为什么实际数据里几乎没有真正的零奇异值。（§6.3.3 Theory and Practice）

【8】det（determinant）只能定义在方阵上、且对所有 reduced-rank 矩阵恒为 0——这是它最值钱的两个"take-home"性质。Δ = 0 的几何含义是"矩阵变换把至少一个维度压扁为零体积"（如球被压成无限薄的圆盘）。（§6.4 Determinant）

【9】把 shift 和 determinant 组合起来得到特征多项式（characteristic polynomial）：det(A − λI) = 0 的解就是矩阵的特征值；由此每个方阵都能被表达成一个方程，把矩阵论直接连到代数基本定理（fundamental theorem of algebra）——本章在结尾把 eigenvalue 的种子埋好，留给 Ch.13 揭示。（§6.4.1 The Characteristic Polynomial）

---

提取口径备注
- 关键术语首次出现给中英对照：transpose（转置）、dot product（点积）、Hadamard multiplication（哈达玛乘积 / 逐元素乘积）、diagonal matrix（对角矩阵）、symmetric matrix（对称矩阵）、Frobenius norm（弗罗贝尼乌斯范数）、rank（秩）、determinant（行列式）、eigenvalue（特征值）、eigenvector（特征向量）、characteristic polynomial（特征多项式）、broadcasting（广播）、singular value（奇异值）、least squares（最小二乘）。
- 第 5、6 章均超出 8 条——前者 9 条、后者 9 条——皆因小节粒度本身就多于 5 节，每条独立论断对应一个小节的核心创新点，未做合并。