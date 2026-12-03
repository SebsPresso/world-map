# Round 1 — Bob 大叔 Coding / TDD / Practicing 核心论断

> 三章主题：Ch 4 Programmieren（Coding 纪律）/ Ch 5 TDD / Ch 6 Praktizieren und Üben（Practicing）
> 提取规则：每章 5–8 条；标注原书小节号；德文关键术语首次出现给中德对照；只列"原书最原创的判断"，不抄常识。

---

## Ch 4 — Programmieren（Coding / 程序编写的纪律）

1. 【4.1 Bereit sein（准备就绪）】疲劳或分心时不要编程——Bob 把编程定义为"同时 juggling 多个相互冲突的维度"的智识高耗活动；分心状态下"produziert man Müll（产出垃圾）"，结论是"müde oder abgelenkt — sollten Sie nicht programmieren"。

2. 【4.1.1 Code um drei Uhr früh（凌晨三点的代码）】3 点钟的代码是职业生涯的污点——他用 1988 年 Clear Communications 的亲身案例（让自己给自己发消息绕过时序问题，"Mails versenden"）证明超时产出的代码会固化成"fehlerhafte Designstruktur"，祸害全队数年。格言："Engagement und Professionalität geht es mehr um Disziplin als um Uhrzeit"。

3. 【4.1.2 Sorgencode（焦虑代码）】带着心事写代码是浪费——后台进程在反复回放争吵/病儿/客户危机时，写出来就是废品；正确做法是主动给"担心"留出一小时去 *beruhigen*（安抚），再回来写码。这是 Bob 少有的、把"心理状态"直接当成"代码质量前置变量"来论述的地方。

4. 【4.2 Der Flow-Zustand（心流状态）】**避免进入"区域"——这是本章最反主流的论断**。Bob 明确说"Vermeiden Sie die Zone"：心流是一种"leicht meditativer Status（轻度冥想态）"，牺牲 *rationale Fähigkeiten*（理性能力）换取速度感，代码写得更快、但之后要返工得更频繁。唯一例外是 *üben*（练习）时（见 Ch 6）。

5. 【4.2.1 Musik（音乐）】音乐实际上是在消耗"干净代码"所需的精神资源——他举出实例：听着 Pink Floyd《The Wall》写的代码，注释里塞满了"Sturzflugbomber und schreiende Babys"。他承认很多人戴耳机写码，但怀疑音乐只是帮人更快滑入 Zone，而非真的提升专注。

6. 【4.3 Schreibblockaden（写作障碍）】Pairing 是破除 Schreibblockade 的"近乎不可思议地有效"手段——Bob 把它归因于与他人共事引发的 *chemische Veränderung im Gehirn*（脑内化学变化），属于生理层面的突破；并且坦白代价：pairing 结束后可能伴随剧烈 *Erschöpfung*（耗竭）。

7. 【4.4.1 Zeit zum Debuggen（调试的时间）】**Debugging-Zeit ist Coding-Zeit（调试时间就是编码时间）**——专业选手应把调试时间"asymptotisch gegen Null（渐近归零）"；类比"医生不乐于把病人切开来补自己捅的篓子"，总在补自己 bug 的程序员不是 Profi。Bob 凭 TDD 把自己的调试时间"gefühlt um den Faktor 10（体感降到 1/10）"。

8. 【4.5 Die eigene Energie einteilen + 4.5.1 Wann man den Stift weglegen muss】软件开发是 Marathon 不是 Sprint——困了就要"den Stift weglegen（放下笔）"，让 *Heimfahrt*（下班开车回家）和 *Dusche*（淋浴）替你继续想；硬撑只会越来越慢。Bob 把这当作 *professionelle Einstellung*（职业态度）的硬指标。

9. 【4.6 / 4.6.1 Hoffnung（希望）】**Hoffnung ist der Killer des Projekts（希望是项目的杀手）**——"Hoffnung zerstört Zeitpläne und ruiniert Reputationen"。处理延期的方式是：定期给出三个基于事实的截止日 *optimal / normal / worst case*，每天更新，绝不给"hoffnungsvolle Zeitschätzungen（满怀希望的估算）"留位子；管理层听不到预警就会像"blinden Männern auf den Bahngleisen"。

10. 【4.6.2 Sich beeilen + 4.6.3 Überstunden（赶工 / 加班）】"Sich beeilen ist nicht der Weg（赶工不是出路）"——你不能让自己"更快地编程"，被压力压垮的程序员会走捷径、超时加班，制造更多混乱。Bob 给加班三个可接受条件：①自己扛得住 ②不超过两周 ③上司必须有 *Notfallplan*（应急计划）；第三条是筛子，问不出 B 计划就别答应。

11. 【4.6.4 Unlautere Ablieferung（不当交付）】**腐蚀"Definition of Done（完成定义）"是程序员最恶劣的不专业行为**——比赤裸的谎言更阴险，因为它会传染、蔓延，最终让团队对未完成的工作集体失明。Bob 见过极端案例：有客户把"done"定义为"eingecheckt"，连编译都不用通过。

12. 【4.7 Hilfe + 4.7.2 Hilfe annehmen（助人 / 求助）】编程难到"die Fähigkeiten einer Person übersteigt"（超出任何一人能独力做好的程度）——坐在角落对求助视而不见是 *Verletzung der professionellen Ethik*（违反职业伦理）；同样，**接受帮助**和**提出帮助**都是职业义务——"Es ist unprofessionell, sich damit abzufinden, dass man feststeckt, wenn Hilfe leicht erreichbar ist"。

---

## Ch 5 — Test Driven Development（TDD 实战）

1. 【5.1 The Jury is in（陪审团已做出裁决）】**"The controversy is over. GOTO is harmful. And TDD works."**——Bob 把 TDD 摆到与"医生洗手"同级的位置：正如没人要求外科医生再论证一遍洗手必要性，专业程序员也不必再为 TDD 辩护。"Wie können Sie sich als Profi betrachten, wenn Sie nicht wirklich wissen, dass Ihr gesamter Code funktioniert?" 是这一节最锋利的反问。

2. 【5.2 Die drei Gesetze des TDD（TDD 三定律）】三定律把人锁进一个 ~30 秒的 *Zyklus*（循环）——生产代码与测试代码 *simultan zueinander*（同步生长），二者关系如"ein Antikörper zu einem Antigen（抗体之于抗原）"。三定律文本极简：①先写一个失败的 unit test；②不写多于失败所需的测试（含"不编译"也算失败）；③不写多于通过当前失败测试所需的生产代码。

3. 【5.2.1 Die Litanei der Vorteile — Gewissheit（确定性）】用 FitNesse 自身作证据：64 000 行源码 / 28 000 行测试 / 2 200+ 个 unit test / 90 秒跑完 / 一年 17 个 bug（含 cosmetic）—— *ant release* 一条命令就完成从源码到发布的全过程。Bob 用这段把"测试信心"量化到可以上线交付。

4. 【5.2.1 Die Litanei der Vorteile — Courage（勇气）】**测试套件 = 重构勇气 = 代码持续改善的引擎**——"Wenn Sie eine Testsuite haben, der Sie vertrauen, brauchen Sie nie mehr die Überarbeitungen zu fürchten. … Der Code wird zu Lehm, den Sie einfach und sicher … formen." 没有这层勇气，团队只能眼睁睁看着 codebase *verwesen*（腐烂）。

5. 【5.2.1 Die Litanei der Vorteile — Dokumentation（文档）】Unit tests 是"die beste Art einer Dokumentation auf niedrigster Ebene, die möglich ist"——它们 *unzweideutig*（不含歧义）、*akkurat*（精确）、用目标读者能懂的语言写成，并且 *so formal, dass sie ausgeführt werden können*（形式化到可执行）。这是对"代码即文档"最激进的版本：连第三方框架那 27 张 8×10 高光照片 + 背面文字都该让位给可跑的测试。

6. 【5.2.1 Die Litanei der Vorteile — Design（设计）】**先写测试是 *Design-Druck*（设计压力）**——要测试一个函数，就得先把它从其他函数中 *entkoppeln*（解耦）。"Wenn Sie die Tests später schreiben, können Sie möglicherweise den Input und Output dieser Masse insgesamt testen, aber wahrscheinlich wird es sehr schwer, einzelne Funktionen zu testen." 不先写测试，没有外力阻止你把代码 *zu einer untestbaren Masse verkoppeln*（耦合成一团无法测试的糊状物）。

7. 【5.2.1 Rückwärtsverteidigung vs Vorwärtsangriff（后置防守 vs 前置进攻）】**"Nachher-Tests sind Rückwärtsverteidigung. Vorher-Tests sind Vorwärtsangriff."**——后写的测试由"已经知道答案的人"写，无法像先写的那样击中要害。这是 Bob 给"测试驱动 vs 测试覆盖"画出的最锋利的分界线。

8. 【5.2.2 Die professionelle Option + 5.3 Was TDD nicht ist】结论两段必须合读——"TDD ist die professionelle Option … Bei alledem, was dafür spricht, sollte man es als unprofessionell betrachten, sie nicht einzusetzen." 但紧接着 5.3 又强调：TDD 不是宗教、不是魔法咒语，"Kein professioneller Entwickler sollte jemals eine Disziplin befolgen, die mehr Schaden als Nutzen bewirkt"——罕见的"既要绝对、又要灵活"的并置。

---

## Ch 6 — Praktizieren und Üben（Practicing / 练习与 Kata）

1. 【6.1 Etwas Hintergrund übers Üben（练习的背景）】程序员的练习传统实际上不存在——Bob 直言 "wir nie auf diesen Gedanken gekommen"（我们压根没想到要练习），直到 2000 年前后才被业界正式提出。K&R《C 程序设计语言》p.6 的 *Hello, world* 是第一个被广泛复用的 *Übungsprogramm*（练习程序）雏形。

2. 【6.1.1 22 Nullen（22 个零的数量级）】**硬件性能提升了 6.4 × 10²² 倍，但"被操纵的黏土"——`if` / `while` / *Zuweisung*（赋值）——40 年没变。** Bob 用 PDP-8/I（1.5 μs 周期、4 KB 内存、像冰箱一样大）对比 MacBook Pro，算出 "22-fache Größenordnung"，结论是 "Der Lehm, den wir manipulieren, hat sich in diesen vier Dekaden nicht sonderlich geändert"。这是全章最反直觉的一击：算力爆炸、但程序员动作的本体没变。

3. 【6.1.2 Durchlaufzeiten（循环时间）+ 战斗比喻】**快速 code/test 循环必须靠 *Übung und Praxis* 练出来**——Bob 引入武道类比：格斗时你不可能暂停去思考，必须在毫秒内"身体先反应、精神在更高层做战略"。同样地，当 compile/test 循环能"zehn Mal pro Minute"跑过，*Körper*（身体）会记住该按哪几个键，*Geist*（精神）就能腾出来处理高层设计。这里"身体替我反应"是 Ch 6 的核心隐喻。

4. 【6.2 Das Coding Dojo（Coding 道场）背景】"Dojo" 与 "Kata" 命名来自 Laurent Bossavit 与 Emmanuel Gaillot 在 2005 年英国 Sheffield XP2005 大会主持的 *Game of Life* 练习，借自 *Pragmatic* Dave Thomas 的原始 idea。Bob 自承他的 *Bowling Game* TDD 演示（已演示"viele Hundert, vielleicht auch schon Tausende Male"）实际上是他的"erstes Kata"。

5. 【6.2.1 Kata（形）】**Kata 不是"解决问题"，是"训练身体对特定问题情境的本能反应"**——一个 *Programmier-Kata* 是"eine genau festgelegte Gruppe von choreographierten Tasteneingaben und Mausbewegungen（编排好的键鼠动作）"，目的是让大脑与手指在特定场景下自动反应。最高挑战：把 Kata 练到能 *im Takt zu einer Musik*（跟着音乐节拍）做出来。功能上 Kata 还能同时练 *Hotkeys* / *Navigationsidiome* / TDD / CI 流程。

6. 【6.2.2 Waza（技）+ 6.2.3 Randori（乱取）】两种双人/多人练习形式——*Waza* 对应 **Ping-pong Pairing**：一人写 unit test，另一人让它通过，然后交换；选标准 kata 时评动作，选新问题时变 *wettbewerbsorientiert*（竞技化）。*Randori* 是自由形式的"乱取"：屏幕投影到墙上，写一个 test → 坐下 → 下一位让它 pass 并写下个 test → 沿桌或排队轮转。Bob 强调："Es ist erstaunlich, wie viel man aus diesen Sessions lernen kann"。

7. 【6.3.1 Open Source（开源）+ 6.3.2 Ethisch handeln（伦理地行动）】**练习发生在你自己的时间里、自掏腰包——"病人不为医生练缝合付费；雇主不为程序员练习付费"**。具体做法是参与 *Open Source*（开源）项目扩展自己的 repertoire（像律师/医生做 pro bono 公益工作），语言/平台不要和工作中的相同——".NET 项目的人下班练 Java 或 Ruby"。

8. 【6.4 Schlussfolgerung（结论）】**"Üben ist das, was Sie tun, wenn Sie nicht dafür bezahlt werden. Das machen Sie, damit Sie bezahlt werden, und zwar gut!"**（练习是你不被付费时做的事，为的是将来能被付费、且做得好。）——这一句把 Ch 6 的全部论证压缩成职业伦理的硬命题：保持技能锋利是程序员自己的责任，不是雇主的。

---

## 跨章共构（编后简记）

- **Ch 4 关键词**：*Bereitschaft*（就绪）/ *Zone vermeiden*（避开心流）/ *Sorgencode*（焦虑代码）/ *Definition of Done*（完成定义）/ *Hoffnung*（希望之恶）
- **Ch 5 关键词**：*drei Gesetze*（三定律）/ *Gewissheit-Courage-Dokumentation-Design*（确定性-勇气-文档-设计四联）/ *Rückwärtsverteidigung vs Vorwärtsangriff*（后置防守 vs 前置进攻）
- **Ch 6 关键词**：*Körper*（身体）/ *Kata-Waza-Randori*（形-技-乱取）/ *Open Source* / *Eigene Zeit*（自己的时间）
- **三章内在递进**：Ch 4 讲"今天别写坏代码" → Ch 5 讲"用 TDD 锁住代码质量底线" → Ch 6 讲"靠练习让你达到用 TDD 时仍快得起来"——三章合起来才完整回答"专业程序员如何持续交付高质量代码"。
