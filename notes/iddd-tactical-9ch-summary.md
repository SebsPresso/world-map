# IDDD 战术建模 9 章（Ch 4, 5, 6, 7, 8, 9, 11, 12, 13）核心论断提取

> 由子代理生成。任务委托：按 V2.3/V2.4 助手确立的"找作者核心论断"模式工作。
> V2 七节点骨架：B1=认识对象、B2=认识自己（模型 vs 现实）、B3=分解、B4=抽象、B5=反馈、B6=权衡、B7=演化。
> V2.3 已读：Ch 1, 2, 3, 10, 14。本批 9 章为战术建模主体。
> 真实章节标题：Ch4=Architecture / Ch5=Entities / Ch6=Value Objects / Ch7=Services / Ch8=Domain Events / Ch9=Modules / Ch11=Factories / Ch12=Repositories / Ch13=Integrating Bounded Contexts

---

## Ch 4. Architecture

**一句话核心论断**：架构不是炫酷工具，而是按真实质量需求逐项论证后才能引入的"风险驱动"决策——DDD 的核心域放在六边形（Ports & Adapters）内部，外面挂多个可插拔适配器，从而使模型独立于客户端、存储和消息机制。

**3 个最关键引文**：

1. "Architecture isn't a coolness factor … The following architectural styles and patterns are not a grab bag of cool tools we should apply everywhere possible. Instead, use them only where applicable, where they mitigate a specific risk that would otherwise increase the potential for project or system failure."
   — 架构不是酷炫因子。它不是"好工具到处用"，而是"在能缓解真实失败风险的地方用"。

2. "If we are not free to choose our architecture, we are slaves to it. … A Hexagonal Architecture could well be the foundation that supports other architectures required by the system … The Hexagonal style forms the strong foundation for supporting any and all of those additional architectural options."
   — 若不能自由选择架构，就被架构奴役。六边形是基础地基，能承载 SOA / REST / CQRS / Event-Driven / Data Fabric 等多种上层风格。

3. "The application receives requests by way of its public API. The application boundary, or inner hexagon, is also the use case (or user story) boundary. In other words, we should create use cases based on application functional requirements, not on the number of diverse clients or output mechanisms."
   — 应用内层（内部六边形）的边界 = 用例边界。客户端数量不应决定 Bounded Context 大小，否则会用技术端点把语言切碎。

**对 V2 七节点骨架的可能映射**：
- B6（权衡）：最强映射。架构选择的"按风险论证"姿态就是 B6 的工程实例。
- B3（分解）：六边形本身是"内 vs 外"的分解范式，把"领域核心"与"客户端/存储/消息"切开。
- B4（抽象）：把客户端/存储/消息机制抽象为 Port，Port 内部实现由 Adapter 完成。
- B7（演化）：Hexagonal 能承载未来风格切换——架构上的"可演化"。

**是否构成"新姿态"候选**：否。本章是 V2 已有的 B3/B4/B6 在"应用架构"维度的工程化展开，没有引入 B1-B7 之外的新维度。值得注意的是 Vernon 在 §4 提出"用 REST 资源数量决定 Bounded Context 大小会切碎 Ubiquitous Language"——这是 V2.0 没强调的反例（B3 的反模式）。

---

## Ch 5. Entities

**一句话核心论断**：Entity 是被"身份"定义的、跨越时间被持续修改的领域事物——建模起点应是识别"被专家持续关心的不可替换的唯一性"，而不是把所有东西都做成有 getter/setter 的数据对象。

**3 个最关键引文**：

1. "We design a domain concept as an Entity when we care about its individuality, when distinguishing it from all other objects in a system is a mandatory constraint. An Entity is a unique thing and is capable of being changed continuously over a long period of time. … It is the unique identity and mutability characteristics that set Entities apart from Value Objects."
   — Entity 的本质是"身份 + 长期可变性"，这是它和 Value Object 的唯一分水岭。

2. "When an object is distinguished by its identity, rather than its attributes, make this primary to its definition in the model. Keep the class definition simple and focused on life cycle continuity and identity. … The model must define what it means to be the same thing. [Evans, p. 92]"
   — 模型的首要任务是定义"何为同一个事物"，而不是堆属性。

3. "There are times when an Entity is not the appropriate modeling tool to reach for. Misappropriated use happens far more often than many are aware. Often a concept should be modeled as a Value. If this is a disagreeable notion, it might be that DDD doesn't fit your business needs. It is quite possible that a CRUD-based system would be more fitting."
   — Entity 不是默认选择。错用 Entity（每个东西都做成 Entity）远多于错用 Value；DDD 不适合 CRUD 场景就别硬上。

**对 V2 七节点骨架的可能映射**：
- B1（认识对象）：最强映射。Entity 是 B1 的"识别本体"姿态——你怎么从混沌业务中切割出"被持续追踪身份的事物"。
- B2（认识自己）：批判"数据建模反射"是认识自己的过程——开发者要看到自己被数据库思维带偏。
- B4（抽象）：身份生成策略（UUID / 用户提供 / DB 自增 / 跨上下文）是把"唯一性"抽象出来的四种范式。

**是否构成"新姿态"候选**：弱候选。Vernon 把 Entity 和 Value 的二分扩展到了"建模姿态的克制"——B2 的实例：开发者要能区分"我手痒想用 Entity" vs "领域真需要 Entity"。但这只是 B2 在战术层的应用，不构成新节点。

---

## Ch 6. Value Objects

**一句话核心论断**：Value Object 应当被尽可能多地用——只要一个概念只是"度量/量化/描述"另一个事物，它就应该是不可变、可替换、无身份的 Value，这样模型才能接近"无副作用、可自由传递、可放心忘记"的状态。

**3 个最关键引文**：

1. "It may surprise you to learn that we should strive to model using Value Objects instead of Entities wherever possible. Even when a domain concept must be modeled as an Entity, the Entity's design should be biased toward serving as a Value container rather than a child Entity container. … Value types that measure, quantify, or describe things are easier to create, test, use, optimize, and maintain."
   — 默认应该用 Value 而不是 Entity。Entity 也应偏向"装 Value"而不是"装子 Entity"。

2. "When a true Value Object is in your model, whether you realize it or not, it is not a thing in your domain. Instead, it is actually a concept that measures, quantifies, or otherwise describes a thing in the domain."
   — Value 不是领域中的"事物"，而是事物的"度量/量化/描述"。

3. "This is a huge load off of our mind, similar to transitioning from a programming language without managed memory facilities to one with garbage collection. With the ease of use that Values afford, we should want as much of their kind as we can possibly justify."
   — Value 带来的解脱感，类似"从手动内存管理到 GC"——一种心智减负级别的范式跳跃。

**对 V2 七节点骨架的可能映射**：
- B4（抽象）：Value 的本质是把多个属性抽象为一个"概念整体"（Conceptual Whole），这是抽象的典型动作。
- B6（权衡）：Value vs Entity 的选择就是 B6 的微观权衡——稳定性、可测试性、可推理性 vs 持续追踪身份的能力。
- B2（认识自己）：开发者识别"这个东西不需要被追踪身份"是 B2 的能力——看到自己加 setter 的反射冲动。

**是否构成"新姿态"候选**：中候选。"GC 类比"（"像有了垃圾回收器"）是一个可被 V2 引用的类比——B2 不是抽象的"模型有偏差"，而是开发者识别"我是否能忘了这件事"的姿态切换。但本章仍未跨出 B1-B7 之外。

---

## Ch 7. Services

**一句话核心论断**：Domain Service 是当一段"重要的业务过程或转换"不属于任何 Entity 或 Value Object 时，把它显式建模为一个无状态的、用 Ubiquitous Language 命名的操作——而不是退化到静态方法或 Application Service。

**3 个最关键引文**：

1. "A Service in the domain is a stateless operation that fulfills a domain-specific task. Often the best indication that you should create a Service in the domain model is when the operation you need to perform feels out of place as a method on an Aggregate or a Value Object. … when using DDD, that tactic [static method on Aggregate Root] is a code smell that likely indicates you need a Service instead."
   — Domain Service = 无状态的领域任务。把不属于任何 Aggregate 的操作做成 Aggregate 的静态方法，是 code smell。

2. "When a significant process or transformation in the domain is not a natural responsibility of an ENTITY or VALUE OBJECT, add an operation to the model as a standalone interface declared as a SERVICE. Define the interface in terms of the language of the model and make sure the operation name is part of the UBIQUITOUS LANGUAGE. Make the SERVICE stateless. [Evans, pp. 104, 106]"
   — Service 接口必须用 Ubiquitous Language 命名，必须无状态。这是 Evans 原书定义。

3. "Don't lean too heavily toward modeling a domain concept as a Service. … Using Services overzealously will usually result in the negative consequences of creating an Anemic Domain Model, where all the domain logic resides in Services rather than mostly spread across Entities and Value Objects."
   — 过度使用 Service 会导致"贫血域模型"反模式——所有逻辑都堆在 Service 里。Service 是 last resort，不是首选。

**对 V2 七节点骨架的可能映射**：
- B3（分解）：Domain Service 是分解到"行为不再属于任何具体事物"时的归属容器。
- B6（权衡）：Service vs Entity method 是 B6 的典型选择——跨多个 Aggregate 的行为放在哪里。
- B2（认识自己）：识别"smell"的能力——开发者要能感知到"这个方法不属于 Product"的违和感，这是 B2 的战术实例。

**是否构成"新姿态"候选**：弱候选。"Code smell 识别"是 B2 的具象，但仍是 B2 的延伸。本章没引入新维度。

---

## Ch 8. Domain Events

**一句话核心论断**：Domain Event 是"领域专家关心的、已发生的事实"——把过去式动词作为一等公民建模为对象，由 Aggregate 在命令成功后发布，跨进程由订阅者通过 Publish-Subscribe 处理，由此把"全局事务"换为"最终一致性"。

**3 个最关键引文**：

1. "Use a Domain Event to capture an occurrence of something that happened in the domain. … Something happened that domain experts care about. Model information about activity in the domain as a series of discrete events. Represent each event as a domain object. … A domain event is a full-fledged part of the domain model, a representation of something that happened in the domain. [Evans, Ref, p. 20]"
   — Domain Event = 领域专家关心的、已发生的事。是模型的一等公民。

2. "When Events are delivered to interested parties, in either local or foreign systems, they are generally used to facilitate eventual consistency. This is purposeful and by design. It can eliminate the need for two-phase commits (global transactions) and support of the rules of Aggregates. One rule of Aggregates states that only a single instance should be modified in a single transaction, and all other dependent changes must occur in separate transactions."
   — Event 的根本用途：实现最终一致性，替代两阶段提交，让"单事务只改一个 Aggregate"的规则能被跨 Aggregate 协调。

3. "Sometimes the following question will lead to an informative answer: How did the business work prior to computers, or how would it work without them now? Perhaps not even the very simplest of paper-based systems is ever immediately consistent. We might conclude that eventual consistency makes better business sense."
   — 关键洞察：即便没有计算机，业务本身也不是"立即一致"的——所以最终一致性不仅是技术必要，更符合业务现实。

**对 V2 七节点骨架的可能映射**：
- B5（反馈）：最强映射。Domain Event 是 Aggregate 行为的"对外可观察输出"，是分布式反馈环的关键环节。
- B3（分解）：跨 Aggregate 的状态同步被分解为"事件 + 订阅"模式，而非"大事务"。
- B7（演化）：Event Store 是按时间回放的事实流，支持时间旅行——本质上是演化历史的载体。
- B6（权衡）：强一致性 vs 最终一致性的权衡是 B6 的核心实例。

**是否构成"新姿态"候选**：中候选。"最终一致性比业务现实更合理"这一洞察值得 V2 引入——B2 不是"模型有偏差"，而是"业务本来就不是立即一致的"——这种"现实先于工程"的姿态可作为 B2 的有力支撑。但仍可归入 B5/B6 现有节点下。

---

## Ch 9. Modules

**一句话核心论断**：Module 是 Ubiquitous Language 的一部分——模块的命名与划分应当讲出领域的故事、表达低耦合高内聚的领域洞察，而不是机械按"持久/易碎"或"小类/大类"分类；"Module 在前，Bounded Context 在后"——能用薄边界（Module）切的，就不要用厚边界（Bounded Context）切。

**3 个最关键引文**：

1. "Choose Modules that tell the story of the system and contain a cohesive set of concepts. This often yields low coupling among Modules, but if it doesn't, look for a way to change the model to disentangle the concepts. … Give Modules names that become part of the Ubiquitous Language. Modules and their names should reflect insight into the domain. [Evans, pp. 110, 111]"
   — 模块要"讲系统的故事"，名称就是 Ubiquitous Language 的一部分。

2. "We have to give careful consideration to the perceived need to divide cohesive domain model objects into separate models, or to keep them together. Sometimes the linguistics of the true, actual domain will jump out at you, and sometimes the terminology will be fuzzy. In cases where terminology is fuzzy and it is not clear if contextual boundaries should be created, first consider the possibility of keeping them together. This approach will use the thinner boundary of Module to separate, rather than the thicker one of Bounded Context. … Bounded Contexts are not meant to be used as a substitute for Modules."
   — 模糊时先用薄边界（Module），不要拿 Bounded Context 当 Module 用。Module 优先于 Bounded Context。

3. "View Modules as first-class citizens of the model, and strive to create ones with as much meaning and naming consideration as is given to Entities, Value Objects, Services, and Events. This means being aggressive enough to rename existing Modules with the same boldness as when creating new ones."
   — Module 是模型的一等公民，要有和 Entity 同等的命名勇气——必要时敢于重命名。

**对 V2 七节点骨架的可能映射**：
- B3（分解）：最直接——Module 是 V2.0 B3"切"的最小单元。
- B4（抽象）：Module 的命名是"把一类概念抽象为一个名字"的语言学动作。
- B1（认识对象）：Module 名 = 你认识领域的颗粒度。"placesettings" vs "pronged/scooping/blunt" 是两种截然不同的领域认知。

**是否构成"新姿态"候选**：弱候选。Module 已经在 V2.0 B3 / B4 框架内有充分体现。但"Module 优先于 Bounded Context"这一保守分解原则值得 V2 在 B3 处补强——它是"分解的克制"，反 B3 的过分解倾向。

---

## Ch 11. Factories

**一句话核心论断**：Factory 在领域中的真正价值，是把"复杂组装 + 不变式保护 + 语言表达"三件事合并到 Aggregate 根上的工厂方法中——不是为了封装 new，而是为了让多租户/身份/约束等不变量在创建时就被守住，并且方法的命名本身成为 Ubiquitous Language 的一部分。

**3 个最关键引文**：

1. "Shift the responsibility for creating instances of complex objects and AGGREGATES to a separate object, which may itself have no responsibility in the domain model but is still part of the domain design. Provide an interface that encapsulates all complex assembly and does not require the client to reference the concrete classes of the objects being instantiated. Create entire AGGREGATES as a piece, enforcing their invariants. [Evans, p. 138]"
   — Factory 的三个职责：封装复杂组装、对客户端隐藏具体类、强制 Aggregate 的不变式。

2. "If an Aggregate instance were created under the wrong tenant, giving it the wrong TenantId, it could be disastrous. … Placing a carefully designed Factory Method on specific Aggregate Roots can ensure that tenancy and other association identities are created correctly. It simplifies clients, requiring them to pass only basic parameters, often Value Objects only, by hiding the construction details from them."
   — 在多租户场景，错误 TenantId 是灾难性错误。Factory Method 是守住不变量、简化客户端的关键。

3. "Calendars schedule calendar entries. … If our design were to support only a public constructor on CalendarEntry, it would reduce the expressiveness of the model and we would not be able to explicitly model that part of the Language of the domain. Using this design requires the full Aggregate constructor to be hidden from clients. We declare the constructor with protected scope, which forces clients to make use of the scheduleCalendarEntry() Factory Method on Calendar."
   — "Calendars schedule calendar entries" 是 Ubiquitous Language 里的事实语句，必须靠 Factory Method 才能把动词"schedule"显式建模出来——公开构造器会丢掉这条语言。

**对 V2 七节点骨架的可能映射**：
- B1（认识对象）：Factory 表达的是"事物的产生方式"——它属于 B1 的本体层。
- B2（认识自己）：识别"客户端被构造细节污染"是 B2 的实例——开发者要看到"我让客户端知道太多了"。
- B4（抽象）：Factory Method 把"创建行为"从构造函数中抽象为命名方法。

**是否构成"新姿态"候选**：否。这是 B1/B2/B4 在"构造语义"维度的具体应用。Vernon 的"命名即语言"洞察已在 Evans 原书 [p. 138] 里出现，不构成新维度。

---

## Ch 12. Repositories

**一句话核心论断**：Repository 是把"内存中的集合"作为持久化外观提供给领域模型——只对 Aggregate 根开放、采用 Set 语义（同一对象重复 add 是良性的）、优先采用"集合导向"而非"持久化导向"的接口设计，由此让模型可以脱离任何特定的数据库技术被测试和演进。

**3 个最关键引文**：

1. "For each type of object that needs global access, create an object that can provide the illusion of an in-memory collection of all objects of that type. Set up access through a well-known global interface. … Provide repositories only for aggregates. [Evans, p. 151]"
   — Repository 提供"内存集合"的错觉，并且只服务 Aggregate。

2. "In my estimation there are two kinds of Repository designs, a collection-oriented design and a persistence-oriented design. … I think you should design your Repositories with a collection orientation rather than a data access orientation. That will help keep you focused on the domain as a model rather than on data and any CRUD operations that may be used behind the scenes to manage its persistence."
   — 两种 Repository：集合导向 vs 持久化导向。Vernon 明确倾向集合导向，因为它把领域聚焦于"模型"而不是"数据/CRUD"。

3. "An object-relational mapping tool also provides an abstraction over a persistence mechanism, but it is neither a Repository nor a DAO. … Repository and Data Mapper, having object affinity, are typically the patterns that would be used with a domain model. … Housing and executing business logic in the data store many times runs orthogonal to DDD. … If so, that is exactly the opposite of what DDD is trying to accomplish."
   — ORM ≠ Repository ≠ DAO。在数据库里塞业务逻辑（存储过程）是 DDD 的反面——它把模型藏到了开发者看不到的地方。

**对 V2 七节点骨架的可能映射**：
- B3（分解）：Repository 把"持久化"从领域层隔离出去，是分解的关键边界。
- B4（抽象）："集合外观"是把持久化技术抽象为统一接口的经典 B4 动作。
- B7（演化）：Repository 让你可以换底层（SQL → NoSQL → Event Sourcing）而不动模型——这是 B7 在持久层的具体体现。

**是否构成"新姿态"候选**：弱候选。Vernon 在 §12 明确警告"不要用 Repository 类名包装 DAO"——这是 B2 的反模式（命名带来的认知偏差），但属于 B2 既有范畴。

---

## Ch 13. Integrating Bounded Contexts

**一句话核心论断**：跨 Bounded Context 集成时，必须放弃"远程调用 = 本地调用"的天真假设，承认分布式八大原则（网络不可靠、延迟、带宽、安全、拓扑变更、管理分散、传输成本、异构性），并通过 REST + 消息 + Published Language + Anticorruption Layer 等模式把跨上下文耦合降到最低；信息应该按"契约 + 中性格式"传递，而不是共享类。

**3 个最关键引文**：

1. "Problems always arise with integration when developers who are unfamiliar with the principles of distributed systems gloss over its inherent complexity. This can be especially true when using RPC, because those inexperienced with distribution commonly imagine that any one remote call is as good as an in-process call. Such assumptions can cause cascading failure across any number of systems when just one system or one of its components becomes unavailable."
   — 把远程调用当本地调用是分布式灾难的根源。一个组件的瞬时不可用会导致全链路级联失败。

2. "We can define such a reliable contract using a standards-based approach, which actually forms a Published Language. … Whether or not you have good reason to register such a media type using the guidelines from RFC 4288, it is the actual specification that matters. The specification defines the binding contract between producers and consumers and offers a foolproof means to exchange such media without sharing the interface and class binaries."
   — Published Language = 用 RFC 标准的自定义媒体类型作为生产者和消费者之间的契约。不需要共享类——共享类会把模型污染扩散到跨边界。

3. "We might conclude that [introducing MemberChangeTracker in the Aggregate design] has nothing to do with the Ubiquitous Language of Scrum-based teams. That is true. However, we never expose the MemberChangeTracker outside the Aggregate boundary. It is an implementation detail, and clients will never know it exists. … this is exactly the kind of implementation detail that Pat Helland calls for as he describes how partner relationships are managed in his treatment of scalable, distributed systems that are eventually consistent."
   — 即使 Aggregate 内部为了处理"乱序/重复"的集成事件引入"实现细节"（如 ChangeTracker），只要不暴露在 Aggregate 边界之外，就不破坏 Ubiquitous Language——这是一个有趣的"模型内外分层"姿态。

**对 V2 七节点骨架的可能映射**：
- B3（分解）：Bounded Context 之间的集成是分解后的重组问题——Ch 13 给出四种集成模式（REST / 消息 / 文件 / 共享数据库）。
- B6（权衡）：RPC vs 消息 vs REST 是 B6 的典型架构权衡。
- B7（演化）：集成模式决定了上下文边界的演化路径——自治 vs 紧耦合是演化分叉点。
- B4（抽象）：Published Language 是把领域概念抽象为"中性契约格式"——抽象的最强形式。

**是否构成"新姿态"候选**：中候选。Vernon 的"八大分布式原则"（网络不可靠等）不是新概念，但他把它们明确列出作为"原则 vs 谬误"——这种"显式承认不确定性"姿态对 V2 B5（反馈）/ B6（权衡）有强化意义。但 Ch 13 整体仍在 V2 B3/B4/B6/B7 既有框架内。

---

## 9 章共性总结

读完 9 章，可以从战术建模部分提炼出 Vernon 一以贯之的 4 条核心论断：

**第一，模型先于数据，反思"被数据库思维带偏"**——这是 B2（认识自己）的战术化。Ch 5 警告开发者"每个 Entity 都有 getter/setter 是陷阱"；Ch 6 进一步把 Value 抬到"应尽可能多用"的默认位置；Ch 12 警告"ORM ≠ Repository ≠ DAO，在数据库里塞业务逻辑是 DDD 的反面"。贯穿其中的姿态是：开发者要识别自己被持久化范式绑架的反射动作。

**第二，"克制"是分解的第一原则**——这是 B3（分解）的具象。Ch 9 明确说"Module 在前，Bounded Context 在后"，能用薄边界切就不要用厚边界切；Ch 4 §4 警告"用 REST 资源数决定 Bounded Context 大小会切碎 Ubiquitous Language"；Ch 7 警告"过度使用 Service 会导致贫血模型"——Service 是 last resort。分解的克制度是 Vernon 在多个战术点反复强调的。

**第三，命名即语言，方法即动作**——这是 B1 + B4 的合流。Ch 11 的 Factory Method 不只是为了封装 new，而是为了让"Calendars schedule calendar entries"这条 Ubiquitous Language 里的动词被显式建模；Ch 8 的 Domain Event 用过去式命名（BacklogItemCommitted），把"已发生"作为语法进入模型；Ch 5 的身份生成策略也是把"唯一性"的多种实现显式为可选项。Vernon 一再证明：命名不是装饰，是结构。

**第四，"最终一致性比业务现实更合理"是分布式系统的默认姿态**——这是 B5 + B6 的合流。Ch 8 §8.4 那个"没有计算机时业务也不是立即一致的"洞察；Ch 13 §13.2 列出的"八大分布式原则"；Ch 4 推崇的 Hexagonal + Event-Driven + CQRS 组合——三者都指向同一个姿态：放弃"全局事务 = 唯一正解"的幻想，把自治、最终一致、可恢复视为工程默认。

**关于"新姿态"候选**：9 章没有引入 B1-B7 之外的新维度。但有 3 个值得 V2.4+ 进一步考虑的洞察——(1) "分解的克制"作为 B3 的反模式补充；(2) "命名 = 结构"作为 B1/B4 的强化；(3) "承认业务现实本就不是立即一致的"作为 B2 的新侧面。这三条都可在 V2 既有节点下扩充，无需新增 B8。
