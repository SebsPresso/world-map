# Clean Coder — Round 1 论断提取 (Batch 4)

> 覆盖章节: Ch 10 Aufwandsschätzungen / Ch 11 Äußerer Druck / Ch 12 Teamwork
> 体例: 每条 1-2 句,标注原书小节号,关键德文术语附中德对照。

---

## 第 10 章 Aufwandsschätzungen (Estimation)

【术语速查】Aufwandsschätzung 工作量估算 / Commitment 承诺 / Wahrscheinlichkeitsverteilung 概率分布 / trivariable Analyse 三变量分析 / Wideband Delphi 宽带德尔菲 / Planungspoker 计划扑克 / Affinitätsschätzung 亲和估算 / Gesetz der großen Zahlen 大数定律 / impliziertes Commitment 隐含承诺

1. 【§10.1 / 10.1.1–10.1.2】估算不是承诺:Business 把 Aufwandsschätzung 当作 Commitment (承诺),开发者把它当作 Vermutung (猜测),这一字之差是业务方与开发者之间几乎所有不信任的根源。
2. 【§10.1.3】"versuchen"(试试看)是带毒的词:一旦你同意"试试在六天内做完",就已经隐含地把自己承诺 (impliziertes Commitment) 到了那个日期,超时意味着没尽力;专业开发者必须清醒地拒绝这种隐性承诺。
3. 【§10.1.2】Aufwandsschätzung 不是单一数字,而是 Wahrscheinlichkeitsverteilung (概率分布);Peter 说"三天",意思是三天是分布的众数,但分布的右尾可能拖到十一天。
4. 【§10.2】PERT 三变量法 (trivariable Analyse):取乐观值 O、标准值 N、悲观值 P,期望值 m = (O + 4N + P) / 6,标准差 σ = (P − O) / 6——把单点猜测强制升维成带方差的分布,这是让管理者"看见不确定性"的最简方法。
5. 【§10.2 / 末尾】当多个任务串联时,总时间用期望相加、总方差用 σ² 相加再开根号——这正是为什么几个"看上去合理"的小任务加起来,几乎一定会比乐观之和更长;不确定性是被加性累积而非相互抵消的。
6. 【§10.3 / 10.3.1】估算要靠团队共识而非个人:Wideband Delphi 及其变体(飞手指 Fliegende Finger、Planungspoker、Affinitätsschätzung 亲和估算)的核心都是"同时亮牌"——避免锚定效应 (Ankereffekt),让真正的分歧浮出水面再讨论。
7. 【§10.4】Gesetz der großen Zahlen (大数定律)告诉我们要把大任务拆成小任务分别估算;但 Bob 警告:估算误差天然倾向低估 (Unterschätzung),所以加总后的"抵消"远没有理论上那么完美,这是把"看上去乐观"压回现实的工具,而不是乐观化的工具。
8. 【§10.5】专业开发者的标准动作是:提供带概率分布的 Aufwandsschätzung 给业务方规划,只在 100% 确定时才出 harte Zahlen (硬数字) 作 Commitment;大部分情况下宁可不给死承诺,也不让 Estimation 滑成 Commitment。

---

## 第 11 章 Äußerer Druck (Pressure)

【术语速查】Äußerer Druck 外部压力 / Disziplin 纪律 / quick and dirty 快速与肮脏 / Merciless Refactoring 无情重构 / Commitment 承诺 / Krise 危机

1. 【开篇隐喻 + §11.1】专业开发者在压力下应当像外科医生一样冷静、按训练行事 (Ausbildung),而不是扔工具、骂管理层;压力增大时恰恰是 Ausbildung 与 Disziplin 被检验的时刻。
2. 【§11.1.1】避免压力最有效的办法是不接不该接的 Commitment:业务方会代你向客户承诺 (Versprechen),此时帮助业务找到实现路径是义务 (Ehrensache),但接受这个承诺不是义务——承诺的人必须承担后果。
3. 【§11.1.2】"quick and dirty"是矛盾修辞 (Widerspruch in sich):脏代码只会拖慢速度;守住代码、设计、当前任务 (current story) 的整洁,不是为了洁癖,而是为了不让 Deadline 自己崩塌。
4. 【§11.1.3】危机检验信仰:你平时做 TDD、平时写干净代码、平时做结对,但一遇 Krise 就把这些全扔了,说明你其实并不相信它们;因此——选一套你在 Krise 里也愿意坚持的 Disziplin,然后 365 天都坚持它,这是避免陷入 Krise 的最佳手段。
5. 【§11.2.1】真到了 Krise 里,反直觉的做法是变得更慢 (keine Panik / nicht hetzen):通宵与慌乱只会让你更深地陷进去;想清楚最优路径,再以稳定速度推进。
6. 【§11.2.2】沟通 > 惊喜 (Überraschungen):让团队和上级尽早知道你在 Schwierigkeiten 中,并附上脱困建议——Überraschungen 会让压力十倍化,没有任何事比意外更让人失控。
7. 【§11.2.3】在最混乱时反向加倍投入 Disziplin:做 TDD 就写更多测试,信 Merciless Refactoring 就更频繁重构,坚持小函数就把函数切得更小;Disziplin 存在的全部意义就是在高压时刻给你锚点。
8. 【§11.2.4】压力之下主动去做 Pair Programming:它让你更快、更少缺陷,并充当一个外部纪律守门人;同样,看到别人在压力中挣扎时,主动提出结对 (Pairing anbieten) 而不是袖手旁观。

---

## 第 12 章 Teamwork (Collaboration)

【术语速查】Teamwork 团队合作 / Einzelgänger 单干者 / Einsiedler 隐士 / vereinnahmter Code 据为己有的代码 / kollektive Eigentümerschaft 集体所有权 / Pairing 结对编程 / Kleinhirne 小脑 (戏称"擦小脑"指背对背独坐)

1. 【§12.0 / §12.3】把"软件主要由个人产出"当默认,是这个行业的错觉;Programmieren 归根结底 vor allem um Zusammenarbeit mit anderen (首要就是与人协作),谁不愿意面对这一点,谁就不专业。
2. 【§12.1】程序员天然倾向于隔绝、喜欢机器的可预测而非人的混沌——所以"合作"不是天性,而是一项必须练就的纪律;在团队里做 Einzelgänger 或 Einsiedler 即是不专业。
3. 【§12.1.1】最糟糕的专业失败是"技术城堡":代码写得漂亮,但 Business 在城堡外塌掉 (Business am Laufen zu halten) 才是开发者的本职——程序员要操心自己乘的这艘船 (das Schiff, auf dem sie segeln)。
4. 【§12.1.1】Bob 唯一一次被解雇 (Outboard Marine, 1976) 教训:技术强 ≠ 专业,忽视穿 Krawatte、忽视 Monday demo、忽视 Stenberg 这种"业务信号",就是把个人技术优越凌驾于团队之上,代价是失业。
5. 【§12.1.2】vereinnahmter Code (据为己有的代码) 是 dysfunctionales Team 的典型症状:程序员把"我的代码=我的政治资本",结果是代码重复、接口扭曲、技术债几何级累积;再高明的咨询师也救不了这种结构性失败。
6. 【§12.1.2】替代方案是 kollektive Eigentümerschaft:任何人都可以 checkout 任何模块并修改;Profis 不为自己的代码筑墙,反而尽可能多地接触系统的不同区域——这是团队学习的必要条件。
7. 【§12.1.2】关于 Pairing:Bob 不引用研究、不引用轶事,只下断言——Profis machen Pairing,因为它是知识共享、最有效的 Code Review、特定问题的最高效解法的合三为一;不在危机才结对,常态结对才是 Profi。
8. 【§12.2】工作场所的物理布置是隐性的协作宣言:Bob 借"擦小脑 (Kleinhirne)"广告嘲讽背对背戴耳机独坐;Profis 围坐一桌、面对面、能听到彼此的挫败叹息——Visual + verbal 沟通共同构成"作为 Einheit 沟通"的团队。
