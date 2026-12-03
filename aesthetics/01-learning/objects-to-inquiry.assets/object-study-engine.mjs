function validateIds(ids) {
  if (!Array.isArray(ids) || ids.length === 0 ||
      ids.some(id => typeof id !== 'string' || id.trim() === '') ||
      new Set(ids).size !== ids.length) {
    throw new TypeError('比较内容需要非空且不重复的身份')
  }
}

export function createBoundaryState(ids) {
  validateIds(ids)
  return { ids: [...ids], wholeOpen: false, openParts: [] }
}

export function toggleWholeBoundary(state) {
  return { ...state, wholeOpen: !state.wholeOpen }
}

export function toggleBoundaryPart(state, id) {
  if (!state.ids.includes(id)) throw new RangeError('窗口不存在')
  const selected = new Set(state.openParts)
  if (selected.has(id)) selected.delete(id)
  else selected.add(id)
  return { ...state, openParts: state.ids.filter(value => selected.has(value)) }
}

export function createTimeState(ids) {
  validateIds(ids)
  return {
    ids: [...ids], round: 0,
    ordered: { remaining: [...ids], removed: [] },
    selected: { remaining: [...ids], removed: [] },
    history: []
  }
}

export function canAdvanceTime(state) {
  return state.ordered.remaining.length > 0 && state.selected.remaining.length > 0
}

export function advanceTime(state, selectedId) {
  if (!canAdvanceTime(state) || !state.selected.remaining.includes(selectedId)) {
    throw new RangeError('本轮需要选择尚未移走的内容')
  }
  const orderedId = state.ordered.remaining[0]
  return {
    ids: [...state.ids], round: state.round + 1,
    ordered: {
      remaining: state.ordered.remaining.slice(1),
      removed: [...state.ordered.removed, orderedId]
    },
    selected: {
      remaining: state.selected.remaining.filter(id => id !== selectedId),
      removed: [...state.selected.removed, selectedId]
    },
    history: [...state.history, { round: state.round + 1, orderedId, selectedId }]
  }
}

export function resetTimeState(state) {
  return createTimeState(state.ids)
}
