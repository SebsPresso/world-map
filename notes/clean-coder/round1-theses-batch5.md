# Clean Coder 核心论断 — Batch 5
## 第 13 章 / 第 14 章 / 附录 A

> 自下而上 dump 第二遍。每条 1-2 句,标章节小节号,关键术语给中德对照。

---

## Kapitel 13: Teams und Projekte (Teams and Projects)

1.【13.1 团队组建的根问题】不存在"半个人" — "Halbe Personen gibt es nicht"。让程序员把 50% 时间分给 A 项目、50% 分给 B 项目,每个项目又有各自的经理/分析师/测试员,那不叫"团队"(Team),只是一群"凑数的人"(bunt zusammengewürfelter Haufen)。

2.【13.1.1 焊接式团队 Das zusammengeschweißte Team】团队需要时间"发酵"(Fermentierung)才能形成 — 成员彼此了解长处、怪癖、短板,摩擦系数降到最低才能"出活"(Sie bringen etwas zustande)。最佳规模约 12 人,程序员:测试员:分析师 ≈ 7:2:2,加 1 项目经理;团队内可设兼职 Coach/Master 充当"团队良心"(Teamgewissen)。

3.【13.1.1 倒置因果】先有鸡还是先有蛋?正确顺序是 — 专业组织应先有团队,再把项目"喂"给团队:稳定团队同时跑 2-3 个项目,业务在危机时可临时把 100% 精力切换过去。"围绕项目组团队"(Teams um Projekte herum)才是愚蠢的做法,因为成员没时间真正磨合。

4.【13.1.2 Velocity 与优先级】Velocity (团队速度) 是统计量,不是承诺 — 一个稳定团队本周 38 点、下周 42 点、第三周 25 点,长期取均值。业务可以用 Velocity 比例(如 15/15/20)在多个项目间分配产能;Project Owner 不应被锁定,业务方应能快速重新分配资源。

5.【13.1.3 Product Owner 的两难】Bob 明确表态 — 他宁可要"灵活可调"的资源模型,也不要给 Product Owner 安全感。商业优先级本就该快速响应,把资源捆绑在团队身上反而禁锢了业务;Product Owner 应该靠"为项目争取资源"的论证能力赢胜,而不是靠占用垄断。

6.【13.2 结论/13.1.1 跨节】团队比项目难建 — 一旦建成就该保留下来继续吃项目。"有魔力的焊接式团队"被打散只为某个项目到期,是 grotesque (荒唐) 的事。

---

## Kapitel 14: Mentoring, Lehrzeiten und die Handwerkskunst

1.【14.1 失败的程度 Der Grad des Versagens】计算机硕士面试中竟说"我不写代码" — Bob 接触的失望候选人几乎都是"进大学前就自学编程、进了大学还在自学"的那批人。大学即便最好也教不出"行业真正要什么";大学学的和上班用的,根本是两件事。

2.【14.2.3 非典型师承 Unkonventionelles Mentoring】Bob 的编程启蒙不是拜师,而是两类"非正式 mentor" — 一本是写给 12 岁小孩的布尔代数小册子(Digi-Comp I 配套),二是无视他的高中技术员在旁边按控制台。结论: mentor 不必是当面指点的人,一份写得到位的手册 + 自我观察也是师承;关键不在形式,在于被点燃。

3.【14.2.4 顿挫 Schicksalsschläge】1976 年被 Teradyne 解雇是 Bob 职业生涯的转折点 — 技术强但忽略商务、错过 deadline、把烂摊子留在周五。他承认:当时若有个真 mentor 盯着他做小任务、检视初稿、教价值观和反射动作,根本不必摔这一跤。"Ich hatte kein Vorbild" — 没有范本,价值观只能自己摸,代价极大。

4.【14.3 跨行业对照 — 医学师承】Bob 借用医生培养体系反衬软件业 — 医生要课堂 + 临床 + 实习 + 3-5 年专科训练 + 监督下执业,才被允许独立;而软件公司却把应届生直接塞进"团队"去做最关键系统,这甚至不如 McDonald's 对待服务员的培训投入。"Es steht sehr viel auf dem Spiel" — 整个文明的运行都靠软件。

5.【14.3.1 软件师徒三阶制 Lehrling → Geselle → Meister】最原创的实务框架 —
   - Lehrling/Praktikant (学徒):约 1 年,无自主权,先做 Pair Programming 打下手,学 TDD/重构/估算;
   - Geselle (伙计/熟练工):约 5 年经验,被严密 code review,逐步过渡到 peer review,可任 team lead;
   - Meister (师傅):10+ 年,管多个系统/语言/团队,可能拒绝管理岗保持纯技术,被指派"技术总责",像 Scotty 那样。
   学徒出师须经 Geselle 推荐 + Meister 面试 + 作品考核。

6.【14.3.2 现实落差 Die Realität】理想的差距不在流程名,而在"有没有技术监督"(technische Beaufsichtigung) — 现在多数公司给程序员加薪晋升只是"机械流程",没人真正在教、盯、审技术细节。所谓"专业价值观和技术的敏锐"必须被刻意培育、滋养、呵护 — 现行做法恰恰缺这一环。

7.【14.4 匠艺 Handwerkskunst 是"心智病毒"】"Handwerkskunst ist ein Synonym für Werte, Disziplinen, Techniken, innere Haltung und Ergebnisse" — 匠艺是一组价值观、纪律、技术、态度和产出的同义词。它的传递不是靠论证:论据无效、数据无用、案例无意义,这是"情感决定",不是理性决定。因此唯一传播方式是 — 让自己先成为榜样,使手艺"可被观察"(beobachtbar),靠感染而非说服。

---

## Anhang A: Werkzeuge und Hilfsmittel (Tools)

1.【A.2.2 悲观锁 vs 乐观锁 Pessimistisches vs Optimistisches Locking】悲观锁的时代已经结束 — 现代 merge 工具能从双亲+两份改动自动整合冲突,做得出奇地好。流程变成"整系统 checkout → update → 自动合并 → commit",不再需要"锁文件"。"niemals wird Code eingecheckt, der nicht alle Tests bestanden hat. Absolut nie!" 提交不通过测试的代码,绝对不行。

2.【A.2.4 git 与无主干模型】Bob 自 2008 年改用 git 后彻底翻转分支观念 — git 是分布式 VCS 的未来,没有 zentrales Repository 也没有 Hauptstrang;开发者本地维护完整历史,只在需要时互相合并。他那个"金色仓库"只是发布快照,不是主干。Bob 承认:git 上手 knifflig,但它就是未来。

3.【A.3.3 IntelliJ/Eclipse — 编辑单位升维】现代 IDE 的革命不在补全而在"重构即命令" — 一键把子类提取成超类、改名、提取方法、把继承转组合。"Das Programmiermodell ist bemerkenswert anders" — 程序员思考单位从"下一个字符"变成"接下来的转换",生产力倍增。代价是陡峭的学习曲线和重型资源消耗。

4.【A.4 Issue Tracking & A.4.1 Bug-Zähler】跟踪系统的反讽 — 最佳系统往往是"黑板 + 一叠卡片"(Schwarzes Brett mit Karten),Bob 建议客户先用手工,理解流程后再选工具。Bug/任务列表的健康规模是"几十到几百",绝不该是三位数 — "Keine dreistelligen Einträge!" 一旦进入千条,系统变成"垃圾场"(Müllhalde),"追踪"(Nachverfolgung)这个词就失去意义。

5.【A.5 Continuous Build 的纪律】Continuous Build 必须挂在源码控制上 — 一有人 commit 就自动构建并回报状态。FitNesse 的做法:每个开发者 commit 前先跑一遍构建脚本(<5 分钟),出问题先解决再 commit。"如果构建挂了,所有人应立即放下手里的事聚到一起修复,不允许拖过一天。"

6.【A.7.1 验收测试 = Definition of Done】Bob 最看重的工具效应 — 当业务分析师和 QA 用可执行表格共同定义组件行为(spec 同时是可运行的测试套件),"done" 这个词就有了"无歧义"含义:全部测试通过。这是验收测试工具的真正威力,远超其他任何工具。

7.【A.9 UML/MDA 的乌托邦错觉 — 错把"代码"当问题】"Code ist nicht das Problem. Das Problem sind die Details." — MDA (Model Driven Architecture) 的失败不是工具不成熟,而是它假设错:它以为"代码"是问题,想把代码换成图。错!程序员的工作就是管细节(Details),换图只是换皮 — 图有自己的语法/规则/约束,细节不减;而且就算图变得好用,画图的人还是程序员,还是得管 \r 与 \n 那种恶心细节。

8.【A.9.2 抽象层级的幻灭】MDA 还以为"图比代码高一个抽象层级,像 Java 比汇编高一级" — 事实是这个差距"bestenfalls winzig" (微乎其微)。结论:别指望换个介质就能消除细节 — 程序员注定是"细节管理者"(Verwalter der Details),这是职业的本质而非缺陷。

---

*批注格式说明:* 中文为主论点,圆括号内德文术语,书名号章节标源(如 13.1.1 = 第 13 章第 1 节第 1 小节)。
