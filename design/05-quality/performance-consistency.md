---
title: Performance Consistency（性能一致性）—— 行为的稳定可预期
type: concept
layer: L2
group: quality
status: mature
confidence: ★★★★★
source: IDDD Ch 10 Aggregates + 控制论 Ch 6 协调 + SE@G Ch 24 CD + EDM Ch 6 Deterministic Streaming
last_updated: 2026-06-23
related:
  - /design/05-quality/trilemma/
  - /design/05-quality/observability/
  - /design/05-quality/maintainability/
  - /worldview/wonder-02-emergence-action/
---

# Performance Consistency（性能一致性）—— 行为的稳定可预期

> 解决什么问题：**系统行为"时快时慢、时有时无"= 用户不可预期、业务不可依赖**——
> 性能一致性 = 在不同负载、不同时间、不同输入下，系统行为**稳定可预期**。
> 不是"系统最快"，是**"系统在所有情况下行为都一致"**——
> 一致性比绝对性能更重要 = 业务能依赖 = 用户能信任。

## 它是什么

**Performance Consistency（性能一致性）** 是 L2 设计层的核心质量属性——指**系统在各种条件下的行为稳定性**。

**性能一致性的 3 个维度**：

| 维度 | 含义 | 衡量指标 |
|---|---|---|
| **延迟一致性（Latency Consistency）** | P50/P95/P99 延迟稳定 | 延迟分布的方差 |
| **吞吐一致性（Throughput Consistency）** | 处理能力稳定 | 吞吐波动范围 |
| **错误一致性（Error Consistency）** | 错误率稳定 | 错误率波动范围 |

**为什么一致性比绝对性能更重要**：

```
系统 A：平均延迟 50ms，但 P99 = 5000ms（5 秒）
系统 B：平均延迟 100ms，P99 = 150ms（稳定）

用户视角：
  系统 A = "有时候很快，有时候卡死" = 不可预期 = 不可信任
  系统 B = "稳定 100ms" = 可预期 = 可信任
```

> IDDD Ch 10（Vernon）原话：
> "**Eventually consistent systems must be designed with attention to user experience. Inconsistency that is visible to users erodes trust.**"
>
> 控制论 Ch 4 §4.8（钱学森）：
> "**静差反比例于系统的放大系数。片面追求某一个高指标会使其他性能受影响。**"
>
> 性能一致性的本质 = 控制论的"系统行为稳定性"——系统行为波动 = 控制不稳。

**V2 视角**（V2.7 B6 段 4 三难 + B5 段 3 反馈）：
性能一致性 = **对业务的不变承诺**——
承诺 P99 < 200ms = 业务能基于此设计（前端超时、批次大小、并发度）。
承诺时好时坏 = 业务必须按最坏情况设计 = 系统利用率下降 = 成本上升。
**一致性是 CAP 中 A 的工程化**——可用性不只是"在线"，是"行为稳定"。

## 关键属性

| 属性 | 值/含义 |
|---|---|
| **延迟稳定** | P99 / P95 / P50 的差距小（不是只 P50 好） |
| **吞吐稳定** | 处理能力不因负载波动剧烈 |
| **错误一致** | 错误率稳定（不出现错误率尖峰） |
| **可预期** | 用户能预测系统行为 |
| **可扩展** | 负载增加时性能优雅下降（不是悬崖式） |
| **优雅降级** | 过载时部分功能可用，不是全挂 |
| **反模式** | 平均延迟好但 P99 极差 / 错误率随负载波动 / 过载即全挂 |
| **判错标志** | 用户报"系统时好时坏" / P99 >> P50 / 错误率随负载上升 |

## 怎么用

### 场景 1：理解延迟分布（不是平均值）

```python
# ❌ 平均延迟 = 误导
平均延迟 = 100ms  ← 这不代表 99% 的请求都是 100ms

# ✅ 延迟分布 = 真实情况
P50 = 80ms    ← 50% 的请求 < 80ms
P95 = 200ms   ← 95% 的请求 < 200ms
P99 = 2000ms  ← 1% 的请求 > 2000ms（异常）
P999 = 30000ms ← 0.1% 的请求 > 30 秒（极异常）

# 性能一致性 = P99 / P50 的比值
# 比值越大 = 越不一致
# 比值越小 = 越一致
```

**性能一致性的核心指标**：

| 指标 | 含义 | 健康值 |
|---|---|---|
| **P50** | 中位数（典型请求） | < 业务期望的 50% |
| **P95** | 95% 请求 | < 业务期望 |
| **P99** | 99% 请求（长尾） | < 业务期望的 2 倍 |
| **P99 / P50** | 一致性比率 | < 5（理想 < 2） |
| **错误率** | 错误请求比例 | < SLO 阈值 |
| **错误率波动** | 错误率方差 | 小 |

### 场景 2：避免"长尾问题"（Tail Latency）

```python
# ❌ 长尾来源 1：共享资源竞争
async def get_order(order_id):
    # 共享连接池——某些请求排队
    with db_pool.connection() as conn:
        return conn.execute("SELECT * FROM orders WHERE id = %s", order_id)

# ✅ 解决：连接池隔离
async def get_order(order_id):
    with order_db_pool.connection() as conn:  # 独立连接池
        return conn.execute(...)

# ❌ 长尾来源 2：缓存击穿
async def get_product(product_id):
    cached = cache.get(product_id)
    if cached is None:
        # 多个请求同时打到 DB（缓存击穿）
        data = db.query(...)
        cache.set(product_id, data)
        return data
    return cached

# ✅ 解决：singleflight（只让一个请求打 DB）
from asyncio import Lock

_locks = {}

async def get_product(product_id):
    cached = cache.get(product_id)
    if cached is not None:
        return cached
    
    if product_id not in _locks:
        _locks[product_id] = Lock()
    async with _locks[product_id]:
        cached = cache.get(product_id)  # 双重检查
        if cached is not None:
            return cached
        data = await db.query(...)
        cache.set(product_id, data)
        return data
```

**长尾的常见来源**：
1. **共享资源竞争**——连接池 / 锁 / 队列
2. **缓存击穿**——热点 key 失效瞬间所有请求打到 DB
3. **GC 停顿**——JVM / Go runtime 偶发停顿
4. **慢查询**——某些查询意外慢（无索引 / 大表扫描）
5. **网络抖动**——TCP 重传 / DNS 延迟

### 场景 3：错误率随负载的稳定性

```yaml
# 理想：负载 ↑ → 错误率稳定（直到容量上限）
负载:    100   500   1000   1500   2000   2500
错误率:  0.1%  0.1%  0.1%   0.1%   0.1%  ↑5%  ← 优雅降级

# ❌ 反模式：负载 ↑ → 错误率雪崩
负载:    100   500   1000   1500   2000   2500
错误率:  0.1%  0.1%  0.1%   1%    20%   80%  ← 雪崩

# 优雅降级的设计
load_shedding:
  # 1. 限流（保护核心功能）
  rate_limit: 1000 qps per service
  
  # 2. 降级（非核心功能降级）
  degrade:
    - feature: recommendation
      when: load > 0.8
      action: return_default
  
  # 3. 熔断（依赖故障时快速失败）
  circuit_breaker:
    error_threshold: 5%
    timeout: 30s
```

**优雅降级的 3 个机制**：

| 机制 | 作用 | 时机 |
|---|---|---|
| **限流（Rate Limit）** | 保护系统不被打爆 | 负载接近容量上限 |
| **降级（Degradation）** | 牺牲非核心保核心 | 核心功能受影响 |
| **熔断（Circuit Breaker）** | 快速失败避免雪崩 | 依赖故障 |

### 场景 4：一致性 vs 性能的权衡

```python
# 场景：库存查询
# 方案 A：强一致（实时查 DB）
def check_stock_strict(product_id):
    return db.query("SELECT stock FROM products WHERE id = %s", product_id)
# P99 = 50ms，强一致，但每次都打 DB

# 方案 B：最终一致（缓存 + 异步刷新）
def check_stock_eventual(product_id):
    cached = redis.get(f"stock:{product_id}")
    if cached:
        return cached  # P99 = 1ms（缓存）
    return db.query(...)  # 缓存缺失时打 DB
# P99 = 1ms，但可能读到旧库存（最终一致）

# 选择 = 看业务容忍度
# 电商下单场景：可容忍最终一致（库存短暂超卖后补偿）
# 金融交易场景：必须强一致（余额不能错）
```

**CAP 视角的一致性权衡**：

|| 维度 | 强一致 | 最终一致 |
|---|---|---|---|
| **延迟** | 高（每次打 DB） | 低（缓存优先） |
| **可用性** | 低（DB 故障即不可用） | 高（缓存继续服务） |
| **正确性** | 高 | 低（短暂不一致） |
| **适用** | 金融、订单状态 | 浏览、推荐、统计 |

**V2 B6 权衡视角**——一致性不是"全要 / 全不要"，是**业务容忍度决定选哪个**。

### 场景 5：异步 + 队列 = 削峰填谷

```python
# 异步处理（请求即时返回，处理异步进行）
@app.post("/orders")
async def place_order(cmd: PlaceOrderCommand):
    # 1. 校验 + 入库（同步，必需）
    order = Order.create(cmd)
    order_repo.save(order)
    
    # 2. 发到消息队列（异步，立即返回）
    await message_queue.publish(OrderCreated(order.id, order.items))
    
    # 3. 返回（用户立即拿到订单 ID）
    return OrderResponse(order_id=order.id, status="processing")
```

**异步处理的一致性优势**：
- 请求处理时间 = 入库时间（毫秒级，稳定）
- 下游处理 = 异步消费（削峰填谷）
- 用户体验 = 立即响应
- 系统负载 = 平滑曲线（不是尖峰）

### 场景 6：性能基准测试（Performance Baseline）

```python
# Locust 性能测试
from locust import HttpUser, task, between

class OrderUser(HttpUser):
    wait_time = between(1, 3)
    
    @task
    def place_order(self):
        self.client.post("/orders", json={
            "customer_id": "cus-123",
            "items": [{"product_id": "SKU-001", "quantity": 1}]
        })
    
    @task(2)
    def get_order(self):
        self.client.get("/orders/ord-001")

# 运行：locust -f perf_test.py --users 1000 --spawn-rate 100
# 验证：
#   - P99 < 200ms（一致性指标）
#   - 错误率 < 0.1%
#   - 错误率不随用户数上升
```

**性能测试的 3 个关键场景**：
1. **稳态测试**——正常负载下行为稳定
2. **峰值测试**——大促 / 流量高峰下优雅降级
3. **过载测试**——超出容量时系统如何失败

## 常见误区

1. **"性能 = 平均延迟"**——错。**性能一致性 = P99 / P50 比值**，平均延迟会掩盖长尾
2. **"快就行"**——错。快 + 不一致 = 不可预期。**稳定比绝对快更重要**
3. **"过载保护 = 拒绝请求"**——错。**优雅降级 = 部分功能可用**，不是全拒
4. **"强一致总是好"**——错。强一致 = 性能差 + 可用性低。**业务容忍度决定选哪个**
5. **"缓存一定快"**——错。缓存击穿 / 雪崩会让缓存"瞬间失效"。**缓存需要保护机制**
6. **"性能优化 = 加机器"**——半对。横向扩展能解决吞吐，但解决不了延迟一致性。**先优化单服务，再扩**
7. **"一次性性能测试 = 持续性能"**——错。**性能是持续测出来的**，不是一次性测出来的
8. **"P99 没用"**——错。**P99 = 1% 的用户体验**。P99 差 = 100 个用户里有 1 个会骂

## 关键洞察

> **性能一致性比绝对性能更重要**——
> 业务能依赖的 = 一致的承诺，不是"有时快有时慢"。
>
> 控制论 Ch 4 §4.6："**系统的稳定性... 与其平均值无关，而与极端值有关。**"
> 性能一致性 = 控制论意义上的"稳定性"在软件工程里的具象。
>
> **V2 B6 权衡的典型案例**——
> 一致性 vs 性能 vs 成本 = 经典三难。
> 强一致 + 低延迟 + 低成本 三者不可兼得。
> 选择 = 看业务在哪一维不可妥协。
>
> **V2 B5 反馈的工程含义**——
> 性能指标（P99 / P95 / 错误率）就是系统的"反馈信号"。
> 反馈信号稳定 = 系统行为稳定 = 系统可控。
>
> **判断性能一致性的 5 个标准**：
> 1. **P99 / P50 < 5**（一致性比率合理）
> 2. **错误率波动 < 1%**（稳定性）
> 3. **过载时优雅降级**（不是雪崩）
> 4. **业务承诺可达成**（P99 < 业务期望）
> 5. **性能有 baseline + 持续测试**（不是一次性）
>
> **性能一致性的核心 = 让用户能预测系统行为**——
> "现在 100ms 等一会" 比 "有时 10ms 有时 5 秒" 更让用户信任。

## 相关链接

- [Trilemma](/design/05-quality/trilemma.md)——性能 / 一致性 / 成本的权衡矩阵
- [Observability](/design/05-quality/observability.md)——性能指标的可观测
- [Maintainability](/design/05-quality/maintainability.md)——性能优化的代码可维护性
- [[V3 涌现作为] · 权衡](/worldview/wonder-02-emergence-action.md)——一致性 vs 性能 vs 成本的取舍
- [[V3 涌现作为] · 反馈](/worldview/wonder-02-emergence-action.md)——性能指标 = 系统的反馈信号
- [L4 SLO](/operation/02-monitoring/slo.md)——性能一致性的 SLO 表达
