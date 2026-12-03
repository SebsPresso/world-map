import test from 'node:test'
import assert from 'node:assert/strict'

const engine = await import('../aesthetics/01-learning/objects-to-inquiry.assets/object-study-engine.mjs')
  .catch(error => {
    if (error.code === 'ERR_MODULE_NOT_FOUND') return {}
    throw error
  })

function requireEngine() {
  assert.equal(typeof engine.createTimeState, 'function', '物件比较引擎尚未实现')
}

test('选择性开启只改变指定窗口，整体开合不改变窗口选择', () => {
  requireEngine()
  const initial = engine.createBoundaryState(['start', 'material', 'question'])
  const first = engine.toggleBoundaryPart(initial, 'material')
  const second = engine.toggleBoundaryPart(first, 'question')
  const closed = engine.toggleBoundaryPart(second, 'material')
  assert.deepEqual(closed.openParts, ['question'])
  const whole = engine.toggleWholeBoundary(closed)
  assert.equal(whole.wholeOpen, true)
  assert.deepEqual(whole.openParts, ['question'])
  assert.deepEqual(initial.openParts, [])
  assert.throws(() => engine.toggleBoundaryPart(whole, 'unknown'), RangeError)
})

test('同一轮双方各移走一条，留存与移走区完整分割原始内容', () => {
  requireEngine()
  let state = engine.createTimeState(['a', 'b', 'c', 'd'])
  for (const chosen of ['d', 'b', 'a', 'c']) {
    const prior = state
    state = engine.advanceTime(state, chosen)
    assert.equal(state.ordered.removed.length, prior.ordered.removed.length + 1)
    assert.equal(state.selected.removed.length, prior.selected.removed.length + 1)
    for (const side of [state.ordered, state.selected]) {
      assert.deepEqual([...side.remaining, ...side.removed].sort(), ['a', 'b', 'c', 'd'])
      assert.equal(new Set([...side.remaining, ...side.removed]).size, 4)
    }
    assert.equal(prior.round + 1, state.round)
  }
  assert.deepEqual(state.ordered.removed, ['a', 'b', 'c', 'd'])
  assert.deepEqual(state.selected.removed, ['d', 'b', 'a', 'c'])
  assert.equal(state.history.length, 4)
})

test('无效或已移走的选择不推进任一侧，也不修改旧记录', () => {
  requireEngine()
  const initial = engine.createTimeState(['a', 'b', 'c'])
  const state = engine.advanceTime(initial, 'b')
  const snapshot = structuredClone(state)
  assert.throws(() => engine.advanceTime(state, 'b'), RangeError)
  assert.throws(() => engine.advanceTime(state, 'missing'), RangeError)
  assert.deepEqual(state, snapshot)
  assert.equal(initial.round, 0)
  assert.deepEqual(initial.ordered.removed, [])
})

test('结束后不能继续移走，重置整组开始新比较并保留旧状态', () => {
  requireEngine()
  const finished = engine.advanceTime(engine.createTimeState(['a']), 'a')
  assert.equal(engine.canAdvanceTime(finished), false)
  assert.throws(() => engine.advanceTime(finished, 'a'), RangeError)
  const fresh = engine.resetTimeState(finished)
  assert.equal(engine.canAdvanceTime(fresh), true)
  assert.equal(fresh.round, 0)
  assert.deepEqual(fresh.ordered.remaining, ['a'])
  assert.deepEqual(fresh.history, [])
  assert.equal(finished.history.length, 1)
})

test('内容以稳定身份区分，重复或空身份不能建立比较', () => {
  requireEngine()
  assert.throws(() => engine.createTimeState(['a', 'a']), TypeError)
  assert.throws(() => engine.createBoundaryState(['a', '']), TypeError)
  assert.throws(() => engine.createTimeState([]), TypeError)
})
