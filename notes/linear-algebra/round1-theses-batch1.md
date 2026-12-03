# Round 1 核心论断清单 — Batch 1

来源：Mike X Cohen, *Linear Algebra for Data Science*, Ch.1 Introduction / Ch.2 Vectors Part 1 / Ch.3 Vectors Part 2
精读方式：第一遍自下而上 dump 之后的"反向萃取"——只摘原书里最原创、最反常识、最贴近 data science 应用的判断，回避高中复习式陈述。

术语对照表（首次出现处给出中英对照）：vector 向量 / matrix 矩阵 / span 张成 / linear combination 线性组合 / basis 基 / scalar 标量 / dot product 点积 / subspace 子空间 / decomposition 分解 / linear independence 线性无关

================================================================
第 1 章  Introduction
================================================================

T1-1  [小节: "What Is Linear Algebra and Why Learn It?"]
"现代线性代数是计算性的，传统线性代数是抽象的"——线性代数真正的分水岭不在内容本身，而在是否借助计算机。矩阵作为几何坐标和方程组的紧凑记号（Descartes 矩阵 / Gauss 消元）已存在 400 年，但直到计算机高效处理矩阵之后，"modern linear algebra"才真正成形。应用领域集中于图形、统计、数据科学、AI、数值模拟。

T1-2  [小节: "What Is Linear Algebra and Why Learn It?"]
学习与否取决于目的：想理解算法机制、或开发/改造计算方法的人应当学；只想套用现成工具的人不必学。这是 Mike 的目标读者筛选——他预设你是前一种人，并因此拒绝"黑箱式应用"路线。

T1-3  [小节: "About This Book"]
本书目的不是背公式或做抽象证明，而是"教你怎么想"矩阵、向量、以及作用于它们之上的运算——伴随几何直觉 + Python 实现 + 机器学习/数据科学应用三位一体。目标读者是自学者和有应用需求的工程师，不只是数学系学生。

T1-4  [小节: "Prerequisites → Math"]
零微积分是这本书的关键承诺——"Absolutely zero calculus is required"。微积分（特别是微分）在深度学习与优化中是重要的，但作者刻意把线性代数从中剥离，使前置要求降到高中代数与几何。

T1-5  [小节: "Prerequisites → Attitude"]
学习中"那个说你不够聪明的声音"是普遍人类经验而非个人缺陷——每次它出现都是反驳它的机会。这是 Mike 写给成年自学者的姿态宣言，把"数学焦虑"正常化。

T1-6  [小节: "Mathematical Proofs Versus Intuition from Coding"]
"严格证明提供 rigor 但少有 intuition，可视化和实例提供 lasting intuition 但有以偏概全风险"——证明 vs. 直观是两种互补的理解路径。Mike 引入一个原创概念："soft proofs"（软证明），即假设 NumPy/SciPy 正确实现底层数算，专注于通过大量数值实例来建立原则的直觉。主张"用一点代码可以学很多数学"。

T1-7  [小节: "Code, Printed in the Book and Downloadable Online" / "Code Exercises"]
"Math is not a spectator sport"——线性代数的应用不在纸上而在代码中。练习不以"留给读者的繁琐证明"形式出现，而是"lots of code exercises"；所有奇数题都有答案（甚至全部题都提供），且在线代码与书中代码分离：书中只印关键行，在线仓库含完整注释、注释、图形增强。

================================================================
第 2 章  Vectors, Part 1
================================================================

T2-1  [小节: "Creating and Visualizing Vectors in NumPy"]
"向量是有序数列"——这一定义专为应用型线性代数服务，作者明确把抽象数学中"向量可含函数等其它数学对象"的可能排除掉。维度 (dimensionality) 与朝向 (orientation) 是向量的两个基本属性，ℝ^N 标记"含 N 个实数元素的向量空间"；约定俗成列向量为默认朝向，行向量记作 𝐰^T（T 表示转置 transpose 运算）。

T2-2  [小节: "Creating and Visualizing Vectors in NumPy"]
math 与 Python 的术语冲突：数学中"维度 = 元素个数" vs. Python 中"维度 = 数组的几何维度"。一个 4 元素的向量在 Python 中是 1D array；行/列向量都是 2D array (shape (1,3) 或 (3,1))。作者用 "length" 或 "shape" 指代数学上的元素数量，避免歧义。这是 Mike 反复提醒工程师注意的"chalkboard vs. code"裂隙之一。

T2-3  [小节: "Geometry of Vectors"]
"你可能以为向量编码几何坐标，但向量和坐标其实是不同的事物"——它们仅在标准位置 (standard position, 尾在原点) 时一致。所有同长度同方向的箭头都表达同一向量；代数视角（数据序列）与几何视角（带 magnitude 长度和 direction 方向的箭头）是同一枚硬币的两面。几何直观用于物理/工程，代数直观用于数据科学。

T2-4  [小节: "Geometry of Vector Addition and Subtraction" / "Vector-Scalar Multiplication"]
"向量的减法几何不可低估：它是正交向量分解、进而最小二乘法 (linear least squares) 的几何基础"——这是 Mike 在第二章中埋下的一条伏笔预告：减法形状（一个向量头部到另一个向量头部的连线）会反复回响于 Ch.9-12 的统计模型。零向量 (zeros vector, **0**) 是平凡解 (trivial solution) 的化身，线性代数中所有问"非零 / 非平凡"都是显式排除它的。

T2-5  [小节: "The Zeros Vector" / "Scalar-Vector Addition"]
Python 中 `*` 是运算符重载 (overloaded)：对 list 是 list repetition（重复列表），对 NumPy array 才是 element-wise multiplication。设 s=2.0 列表乘法会报错（不能重复列表 2.72 次），而数组则正常标量乘——Mike 用这个例子警示数据类型的隐式切换是真实工程 bug 源。形式上"标量+向量"在数学中未定义，但 NumPy 允许（元素加）；二者都是"加 0"的特例。

T2-6  [小节: "Vector Broadcasting in Python"]
"广播 (broadcasting) 是只存在于现代计算机线性代数中的运算，传统教科书中没有"——它把一个向量与另一向量的每个元素重复运算，是写紧凑高效代码的核心机制。row+col 广播结果是 3×2 矩阵（不是 (1,3)+(3,1) 失败、也不是传统加法），这是"维度对齐规则的例外"——Mike 强调理解它能避免"花 30 分钟 debug 才发现是 row/col 搞错"。

T2-7  [小节: "The Vector Dot Product" / "Memorize This: Orthogonal Vectors Have a Zero Dot Product"]
点积 (dot product, 又名 inner product 内积) 是整个线性代数中"最基本、最频繁使用"的运算，是矩阵乘法、卷积、相关、傅里叶变换、信号滤波、线性特征提取的构件。两条等价定义：代数形式 δ = Σ a_i b_i（逐元素乘求和）；几何形式 α = cos(θ) ‖v‖ ‖w‖。"正交 ⇔ 点积为 0 ⇔ 90° 夹角"是 Mike 明确要求"永久刻入脑中"的少数必须死记的事实之一。"normalized dot product" 即 Pearson correlation coefficient (Ch.4 详述)。

T2-8  [小节: "Other Vector Multiplications" + "Orthogonal Vector Decomposition"]
dot product (v^T w) vs. outer product (v w^T) 的记号 T 位置对调看似随意，实则对应"输出标量 vs. 输出矩阵"以及"两向量同维度 vs. 可异维度"。Hadamard 乘法是逐元素乘（仍要求同维度）。cross / triple product 在工程类应用不重要，Mike 仅点名不展开。向量/矩阵分解 (decomposition) 的本质是"把一个数学对象拆成更简单的若干片之和或积"——42 = 42 + 0.01 是加性分解；42 = 2·3·7 是素因子分解。正交向量分解 (orthogonal vector decomposition) 是其开端：把 t 拆为 t⊥_r + t∥_r，正交投影公式 β = a^T b / a^T a 直接由"残差垂直于 a"几何推出，formula 即"mapping over magnitude"——Ch.9-11 最小二乘的几何种子。

================================================================
第 3 章  Vectors, Part 2
================================================================

T3-1  [小节: "Vector Sets"]
"向量集 (set) 是装了一袋向量"——可用大写斜体 S、V 表示。看似平凡的引入是为"无限集"埋伏笔："含无限向量的向量集看似无用，但 vector subspace 就是无限向量集，对拟合统计模型影响重大"。空集 V={} 在 matrix space 中会再次出现。

T3-2  [小节: "Linear Weighted Combination"]
线性加权组合 (linear weighted combination) = "标量乘向量 + 向量加向量"，是"用不同权重混合多个变量信息"的方法——别名 linear mixture / weighted combination（"linear"被隐含），权重也称 coefficient 系数。这一概念本身就是后续一切的核心构件：统计回归预测 = 回归子与系数的线性加权组合（最小二乘解算系数）；PCA 各主成分 = 数据通道的线性加权组合（权重最大化方差）；神经网络 = 输入的线性加权组合 + 非线性变换。Mike 强调："线性加权组合与点积是几乎所有高级线性代数运算的两块 elementary building block"。

T3-3  [小节: "Linear Independence" / "The Math of Linear Independence" / "Independent Sets"]
线性无关 (linear independence) 是"集合"而非"个体向量"的属性——任何集合内某一向量若能由其它向量线性组合表示，则集合为线性相关 (linearly dependent)。数学形式化为 0 = λ_1 v_1 + … + λ_n v_n（至少一个 λ≠0）。Mike 强调"为什么定义时把 0 放在左端"：把 v_1 移到左端的等式虽然更直观，但会赋予某个向量"被分解对象"的特权地位；0 在左端则保持了"集合整体民主"——没有任何向量在独立性判断中享有特殊地位。

T3-4  [小节: "Independence and the Zeros Vector" / "What About Nonlinear Independence?"]
"含零向量的集合自动线性相关"——任何非零标量乘零向量仍为零，平凡地满足"非零 λ 仍得 0=0"。"非线性组合不能否定线性无关"——若 v_1 = v_2²（平方非线性关系），集合仍线性无关。线性约束的原因不是"宇宙是线性的"，而是"我们要把变换表示为矩阵乘法——而矩阵乘法是线性运算"；许多非线性系统在线性局部仍可良好近似。

T3-5  [小节: "Subspace and Span"]
subspace (子空间) = "用所有可能的线性组合"得到的无限向量集；span (张成) = 实施这种"取遍所有组合"的机制。形式定义：对加法和标量乘封闭、含原点的子集。一个 1 维向量集的 span 是一条直线；两个线性无关向量的 span 在 ℝ^3 中是过原点的 2D 平面。陷阱：两个共线向量的 span 仍是 1D——集合大小不等于所张子空间维度。Mike 给出简洁判定："子空间维度 = 集合中最小线性无关子集的元素个数"。

T3-6  [小节: "What's the Difference Between Subspace and Span?"]
"把 span 看作动词、subspace 看作名词"是 Mike 给出的记忆心法——一组向量 spans，spanning 的结果是 subspace。两者经常指代相同数学对象，多数情况下可互换使用；只有当 span 作名词时（即"被张成的那个无限集"）才与 subspace 完全同义。

T3-7  [小节: "Basis" / "Definition of Basis"]
基 (basis) = "用来描述一个空间 (matrix / 数据) 的尺子集"——就像"阿姆斯特丹到特内里费的距离 2000"必须有"英里"作为基准单位才完整。最常见的是笛卡尔基 (Cartesian basis / standard basis set)，是各方向相互正交、长度均为 1 的向量组；它不是唯一选择。同一数据点可用不同 basis 表达（如 p=(3,1) 在 S_2 基下 vs. p=(1,0) 在 T 基下），数据本身不变，变的只是描述方式。Mike 点出全书最重的应用洞见："许多应用线性代数问题可被概念化为'寻找最优基向量组'——降维、特征提取、PCA、ICA、因子分析、SVD、LDA、图像压缩本质上都是这件事"。

T3-8  [小节: "Definition of Basis"]
基 = 张成 (span) + 线性无关 (independence) 的组合。两个条件缺一不可：必须张成该子空间（否则"尺子量不到"——图 3-6 演示了基向量量不到 span 外的点 r）；必须线性无关（否则"同一向量在基内可有无数种表示"——图 3-4 的 U 集合使 p 可以是 (3,0,1)、(0,1.5,1) 或无穷种组合，造成混乱）。"线性无关保证表示唯一"是 Mike 用 Amsterdam-Tenerife 距离类比的精准论证：距离单位（米/英里）下数值唯一，但单位间可以不同——同一现象两层意义上的"唯一性"。

================================================================

本批（batch1）共 22 条论断：Ch.1 = 7 条，Ch.2 = 8 条，Ch.3 = 8 条。
后续可与本批对照其它章的论断，做"骨架对位"——例如 Ch.4 协方差/相关是否呼应 T2-7 的 Pearson 提示，Ch.5 矩阵乘法是否呼应 T2-8 outer/dot 记号对位。
