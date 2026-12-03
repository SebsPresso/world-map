# Round 1 论断清单 — Batch 1: Ch 1–3

> 来源：Clean Coder (德文版) Ch 1 Professionalität / Ch 2 Nein sagen / Ch 3 Ja sagen
> 第一遍 dump 后精读提取。每条以 Bob 大叔命令式口吻。
> 术语标注格式：中文 — Deutsch (原文)

---

## 第 1 章 Professionalität (Professionalism)

### 1.1 Seien Sie vorsichtig, wonach Ihnen verlangt — 小心你许的愿

- **T1.1.a** 职业性 (Professionalität) 是个负担沉重的词。光是嘴里挂着"我是 Profi"不够——荣誉 (Ehre) 与责任 (Verantwortung) 是一体两面：你无法为不负有责任之事感到骄傲。装腔作势喊出"我是 Profi"之前，先掂量自己愿不愿意为后果付账。
- **T1.1.b** 专业与否差别在于：业余者 (unprofessionell) 出问题让公司擦屁股；Profi 亲手把损害修回去——用 10.000 欧的 Scheck 打比方也行，用自己的时间精力也行——总之，钱从自己腰包出时那种"胃抽紧"的感觉 (Bauchgefühl)，就是职业性的全部本质。

### 1.2 Verantwortung übernehmen — 担责

- **T1.2** 责任不是嘴上说说。Bob 大叔用 1979 年 Teradyne 那段"为了保全面子 (Reputation) 没测夜间例程就发货，最终让客户丢数据"的耻辱做反面教材：真正的担责是早早上报、提前说"我测不完、发不了货"，哪怕对方会暴怒。**为保自己脸面而牺牲客户利益的那一刻，你就已经不专业了。**

### 1.3 Erstens: Richte keinen Schaden an — 第一诫：不作恶

- **T1.3.1.a** 把 QS 当 Bug-Fangnetz 用，是最恶劣的不专业。给 QA 送自己心里都没底的代码 (= jeder Code, bei dem Sie unsicher sind)，等于提前承认你在制造损害。量级放一边不谈——这种行为直接违反"不作恶"原则。
- **T1.3.1.b** 我不"建议" (raten) 100% 测试覆盖率——我**要求** (fordern) 它。每一行你写的代码都必须有测试。没什么可商量的，Basta! 测试不是奢侈品，是验证你自己"我以为它能跑"那句话的唯一手段。代码之所以存在就因为你预期它会被执行，那么你就必须知道它执行后能工作。
- **T1.3.1.c** 自动化的 Unit-Tests 与 Akzeptanztests 跑过即出货 (Drei-Minuten-QS)——这套规矩不分项目大小。医疗级系统当然要更重，但**作为开发者**你至少需要一个快到能随时跑、可信到能随时跑 (spontan und mal eben schnell) 的回归网。代码覆盖率 100% 是逼近线 (Annäherungslinie)，不是目标——但**接近**它是你必须做到的。
- **T1.3.2.a** "软件易改"是整个行业的经济学公理。结构 (Struktur) 一旦僵化，你就亲手把支撑本行业的经济模型 (das ökonomische Modell) 炸了。**能在不爆炸的前提下改东西，这是 Profi 存在的理由。**
- **T1.3.2.b** 想要结构保持灵活？**那就一直去折腾它。** 每次读到一个模块、每发现一个长方法、每一个 Switch-Statement 都可以变成多态部署的时机——你就地顺手改。"Pfadfinder-Regel"：签入的代码永远比你签出时更干净。把代码当成 Lehm，不停揉捏塑造。**软件如果不被持续折腾，迟早会僵死。**
- **T1.3.2.c** 为什么大多数开发者不敢碰自己的代码？因为他们没有测试。**有 100% 覆盖的自动测试套件在手里，恐惧就消失了。** 改变代码的勇气，本身就是结构依然健康的最佳证据。

### 1.4 Arbeitsethik — 职业道德 (60-Stunden-Woche)

- **T1.4.a** 你的职业前景 (Karriere) 不是老板的责任，是**你**的责任。Wehe 那个把职业命运交给 Brötchengeber 的开发者。**你欠雇主 40 小时，但你欠自己另外 20 小时。** 这 20 小时用来读书、练 Kata、听播客、学新语言——把这 20 小时烧在"让你更值钱"的事情上，不要为公司烧。
- **T1.4.b** 知道一周 168 小时怎么分吗？雇主 40 + 职业 20 + 睡眠 56 = 108 小时被锁住，剩下 52 小时用来过日子、家庭、放松。**这不是"卖命 60 小时"的剥削——这是 20 小时的自我投资。** 干得好能避 Burnout，干得乐能复利你的 Leidenschaft。
- **T1.4.c** 50 年的本行积累 (Nassi-Shneiderman / Mealy-Automaten / Parnas-Tabelle / Connascence / GOF 24 模式 / SOLID / XP, Scrum, Lean, Kanban / TDD, OOD, Pair Programming / UML, DFD, Petri-Netze ……) 你得知道一大堆。**Santayanas Fluch 警告过：忘记过去的人，注定要重复它。** 不了解瀑布你就不知道它为什么衰落；不了解 50 年前的思想，新东西对你就是无根之木。
- **T1.4.d** 真正的练习 (Übung/Praxis) ≠ 干日常工作。**你得像音乐家练音阶和 Etüden 一样练编程。** Kata——Bowling Game、Primfaktoren 那种十到二十分钟的小练习——目的不是解题，是**把手指和大脑训练到下意识 (Finger und Geist schulen)**。每天早晚各一个 Kata，是热身也是收工。
- **T1.4.e** 教，是学的最快方式。**Mentor 不只是施予者，他/她才是教育里受益最大的那一方。** Profi 主动对新人 (Junior) 负责，不会让任何人在无人指导下"独自挣扎" (unbeaufsichtigt abstrampeln)。
- **T1.4.f** 你不能光懂代码不懂 Domäne。写账单系统就得懂 Buchhaltung；写旅行 App 就得懂 Reisebranche。**你不需要成为 Domänen-Experte，但你必须够格到能挑出 Spezifikation 里的错。** 照着规格书盲目编码不求甚解，是最烂的一种不专业。
- **T1.4.g** 你是 Profi，不是外部观察员。**雇主/客户的痛就是你的痛 (Identifikation)。** 你得钻进他们的皮肤里做功能。"Wir gegen die" 的内部对峙心态是业余者的标志——Profi 杜绝它。
- **T1.4.h** Profi 既不假装谦虚，也不掩饰骄傲。**Profi 知道自己是"最高傲的生物" (höchste Arroganz)——写代码就是把混沌塑造成秩序。** 但 Profi 也知道这份傲慢终将被现实打脸，所以**当嘲讽落到自己头上时，他是第一个笑的人**，不嘲笑别人的失误，因为他自己随时可能是下一个倒霉蛋。Howard 在《Der Schatz der Sierra Madre》里给的最佳应对：**笑。**

---

## 第 2 章 Nein sagen (Saying No)

### 2.0 引言 — 奴隶、工人、Profi

- **T2.0** Sklaven 不能拒绝。Arbeiter 偶尔敢拒绝。**Profi 必须 (erwartet) 拒绝——而且好的 Manager 渴求这种敢说不的人。** 这是真正把事情办成的唯一办法。

### 2.1 Feindliche Rollen — 对立角色

- **T2.1.a** Manager 追自己的目标 (Zielvorgaben)，程序员追自己的目标——双方都该把自己那块**像猎食者一样拼死捍卫 (aggressiv verfolgen und verteidigen)**。最优解 (das bestmögliche Ergebnis) 不是谁压过谁，而是**通过 Verhandlung 把双方目标拉到一起**。把"我试试"当成"是"接受，是 Mike 犯的错；把两周的工作量强行应成两周，是 Paula 的失职。
- **T2.1.b** "原因" (das Warum) 没你以为的那么重要。**真正要紧的是事实 (die Tatsache)。** Paula 不必解释为什么 Login-Seite 要两周；Mike 也不必追着要 Warum 进来搞 Mikromanagement。事实先行，理由是细节，细节太多反而是给老板递刀子。
- **T2.1.c** 一上来就给老板一个 Dummy-Login 而守住"两周"的承诺——这才是 Profi 的做法。**对的 Ja，只能从不怕说 Nein 的人嘴里出来。** 一开始就拒绝，再通过 Negotiation 拼凑出双方都能活的中间方案——这是专业对话，不是客套寒暄。

### 2.2 Hoher Einsatz — 高赌注时刻

- **T2.2** **赌注越高，Nein 越值钱。** 当公司生死存亡压在一次发布上时，你能给老板最有价值的东西不是"我会努力"，而是"我给你真实数据"——哪怕那个数据会让他当场心脏病发 (Charles vs. Don 的对话)。Don 没有让步的余地时，加薪、解雇、奖金都不在他的权力范围内——那他唯一能做的就是坚持事实，让 Charles 去打那些"该打早就该打的电话"。

### 2.3 Ein "Teamplayer" sein — 真正的 Teamplayer

- **T2.3.a** 真正的 Teamplayer 不为 Mike 一个人打球——Paula 才是，因为她替团队坚守了"我们做得到 / 做不到"的边界。**Mike 的"团队"只有他一个：他把本该自己承担的困难转嫁给 Paula，赌她会被哄骗。** Teamplayer 不是随叫随到的 yes-man，是**当团队被错误目标拉向悬崖时，站出来拉警报的那个人**。
- **T2.3.b (Versuchen)** Yoda 说对了：**没有 Versuchen 这种东西。** 答应了"versuchen"，等于承认你**还有保留 (Reserven zurückgehalten)、还有新计划、还有改变过的行为**——如果你没新计划、没保留、行为不会变，你就是在撒谎 (lügen)，撒谎只是为了保全面子、回避对抗。"Versuchen" 是最深的不诚实：没有 Plan B 的承诺，本质上是个**自我打脸的合同 (Commitment auf Erfolg)**。
- **T2.3.c (Passive Aggression)** 看着同事往墙上撞，悄悄存档证据等他翻车——**那是 Passive Aggression，不是 Profi 的做法。** Profi 的做法是 Mike 的上司 Don 听到"Zug! Runter von den Gleisen!"，哪怕这意味着越过 Mike 越级上报。当沉默等同于合谋时，开口本身就是团队责任。
- **T2.4 Die Kosten eines Ja — 一个 Ja 的代价**
- **T2.4.a** 那些迫使你透支的 Ja，从长期看比"诚实地说 Nein 然后丢脸"代价更高。**Stakeholder 不是不知道代价——他们只是看不到，因为他们被刻意隔绝在技术真相之外。** 你能写 2 周搞定的承诺 → 实际是 PHP 后端 + iOS 客户端 + QA + 周末加班 + 砍掉测试 + Copy&Paste + 魔数 (Magische Zahlen) + Bug-Festival。**每一个"试试"都对应一次"放弃职业纪律"——而放弃纪律就是制造新麻烦的种子。**
- **T2.4.b** 客户/经理的"我加一点"是策略，不是偶然。**经典公式：(Manager 数量)² + 2 × 新 Manager 数量 + Bob 的孩子数 = 最后时刻塞进来的天数。** 这是产业链级别的猫鼠游戏——你越临近 Deadline 越 productive，他们就越有动机拖到最后一刻才告诉你，因为反正"你总会做到的" (Der Esel und die Möhre)。**当对手研究透了你的英雄情结，你的任何"拼一把"都只是喂养他的下一次拖延。**
- **T2.4.c** "客户并没有你想象的那么在意 Deadline"——这是个会让你愤怒但必须听进去的洞察。**你为 Deadline 牺牲家庭、健康、职业道德，客户的对应动作是招了个新 VP 然后悄悄撤下整个项目。** 这种落差比加班本身更具毁灭性，因为它会瓦解你下一次说 Nein 的底气。所以 Nein 既是当下救命的，也是长线保住"下次说 Nein 的资格"的唯一办法。
- **T2.5 Code unmöglich — 不可能的不是代码**
- **T2.5** John 那段 Gorilla Mart 故事不是"好代码不可能"，而是**"专业性 (Professionalität) 怎么可能"**。问题从来不在客户 (他们买得到的，只是"两周的选项")，不在经理 (他们转达商业目标)，**问题在 John 自己——他接下了 2 周的 deadline，他接下了 PHP 后端，他接下了 90 小时/周，他接下了砍掉 Unit-Tests。** 真正的 Krux 是他对自己心里那句"不这么干就交不了货"说了 Ja。**Profi 拒绝扮演"二十分钟的救世主"——能交付的，按时按质交付；不能交付的，喊停并承担喊停的代价。**

---

## 第 3 章 Ja sagen (Saying Yes)

### 3.0 序 — Voicemail 往事

- **T3.0** "Dann hänge ich mich da mal rein ... glaube ich"——Bob 大叔自己用这句"半吊子"开场，引出 Roy Osherove 那段"什么叫真正的 Commitment"的核心论断。**是的承诺 (verbindliche Sprache) 不允许 "glaube ich" 这种尾巴。**

### 3.1 Verbindliche Sprache — 绑死自己的语言 (Roy Osherove)

- **T3.1.1** 真正的 Commitment 由三步组成：**Sagen → Meinen → Machen。** 这三步中哪怕只断一步，都是不完整 (incomplete) 的承诺。"Vielleicht、wahrscheinlich、müsste、sollte、hoffe、wünschte、wir können"——这些都是**语言学层面的逃逸舱口 (verräterische Anzeichen)**，是说话人在自我解除责任。
- **T3.1.2 (Echtes Commitment 配方)** 真正的承诺长这样："**Ich werde [Handlung] bis [Datum] tun.**" 这个句式之所以无懈可击 (technisch gesehen keine Möglichkeit, sich herumzumogeln)，是因为它把动作主体、动作内容、最终期限**全部锁死在说话者自己身上**。结果只剩一个 binary outcome：完成 or 没完成——你也就把自己钉在公开的羞耻风险上 (schlechtes Gewissen / peinlich)。**这就是为什么听起来 gruselig——承诺本来就是把恐惧当燃料。**
- **T3.1.3 (依赖陷阱)** 你不能 commit 你控制不了的东西。**模块完成依赖别人？你可以 commit 跟 Gary 聊一小时、画 Interface、跑自己的 build。** "但我不知道能不能做"——commit 自己去**搞清能不能做**这件事。**"有时候就是做不到"——可以，**但必须**立刻 (so schnell wie möglich) 拉响警报。** 越早叫人帮忙，承诺越有救。
- **T3.2.1 Lernen, wie man "Ja" sagt — 学会说 Ja**
- **T3.2.1** "Ich versuch's" 在第二章已被判死刑；在第三章它又被拿出来展示其**模糊性 (fuzzy)**——"versuchen" 在工程语境里不是"尽特别努力"，而是"**也许成、也许败**"。Marge 问布尔问题，Peter 答模糊 (Fuzzy-Logik)——这就已经埋下了不信任。Marge 强求 "Ja/Nein" 是她的合理权利。Peter 在不能 commit 时，诚实表达 "Möglich, kann aber auch Montag werden" 比 "Ich glaube, das ist machbar" 强百倍。
- **T3.2.2 (Disziplin verpflichtet — 纪律即承诺)** 这章的**最关键论断**：**当外部压力要求你打破自己的纪律时——不写测试、不做重构、不跑 Regression——你的纪律高于一切 deadline。** 表面上看是"快一点"，但经验反复证明：**砍掉 TDD/Refactoring/Regression 不会让你更快，恰恰相反，它让你更慢。** 那些"专业标准 (TDD, sauberer Code, vollständige Test-Suite)" 是 Peter 早已对自身做出的 commit——任何新 commit 都不能凌驾于其上。**这就是 Profi 的红线 (die Grenze erreicht)。**
- **T3.2.3 (Kreatives Ja)** 真正的 Profi 拒绝说"我做不到"就转身走开——他**会坐下来跟 Marge 一起把所有可能路径列出来 (kreative Wege finden, damit ein Ja möglich wird)**，哪怕这意味着周末加班 + 周一周二休整这种**整捆交易 (trade-off-Paket)**。**关键不是"多快地加班"——关键是"我清楚自己的 Ausdauer 和 Reserven，并把它们算进承诺里"。** Profi 知道自己加班的上限和代价——这种 Selbst-Ehrlichkeit 是他给 Marge 的真正礼物。
- **T3.3 Schlussfolgerung — 结论**
- **T3.3** 收束式论断：**Profi 不对所有要求说 Ja，但会为每一个能说出的 Ja 竭尽全力，并把它包装成 Verbindliche Sprache，让对方毫无怀疑。** 一句话把 Ch 2 (敢于拒绝) 和 Ch 3 (勇于承诺且语言绑死) 钉在一起，构成整本书的核心张力——**专业主义 = 拒绝软弱型的 Ja + 拒绝模糊型的 Nein + 拒绝骑墙型的 Versuchen。**

---

## 提取说明

- 本批 21 条原创建断 (T1.1.a ~ T3.3) 覆盖三章全部小节 (1.1, 1.2, 1.3.1, 1.3.2, 1.4.1~1.4.8, 2.0, 2.1, 2.1.1, 2.2, 2.3, 2.3.1, 2.3.2, 2.4, 2.5, 3.0, 3.1.1, 3.1.2, 3.1.3, 3.2.1, 3.2.2, 3.3)
- 重点保留 Bob 大叔最原创的判断：100% 测试覆盖 (verlangt nicht geraten)、60h-Woche 中 20h 归自己、Versuchen 即 Lügen、Disziplin 高于 Deadline、Identifikation 拒绝"wir gegen die"、Pfadfinder-Regel、Verbindliche Sprache 的"Ich werde … bis …" 公式
- 关键术语中德对照已嵌入正文 (括号内为德文原词)
- 风格：命令式、犀利、不留情面——保留 Bob 大叔原味
