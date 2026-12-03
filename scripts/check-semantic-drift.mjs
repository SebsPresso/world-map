#!/usr/bin/env node
/**
 * check-semantic-drift.mjs
 *
 * 补 check-deadlinks / check-frontmatter 查不出的四类。
 * 死链只验「目标存在」；这四类验「目标还在讲同一件事」或「引用本身是不是假的」。
 *
 * 检查项：
 *   A 硬编码行号引用   —— `path.md:744` 指向的文件已不足该行 ⇒ 引用悬空
 *   B 折叠率           —— <details> 区占正文比例超阈 ⇒ 主干可能被标成可选
 *   C 编号定义唯一性   —— 裸判据编号（A-1…D-1）必须有且仅有一处定义源
 *   D 判据检验状态     —— 判据页必须登记检验状态（含分母），否则记「未登记」
 *
 * 退出码：0 通过（可含警告） · 1 有错误
 *
 * 纪律（来自本项目 PITFALLS 96）：任何自动报数在使用前必须先在已知阳性上灌测。
 * `node scripts/check-semantic-drift.mjs --selftest` 跑内置阳性/阴性用例。
 */

import { readFileSync, existsSync, readdirSync, writeFileSync, mkdtempSync, mkdirSync, rmSync } from 'node:fs'
import { join, resolve, relative, dirname, extname } from 'node:path'
import { tmpdir } from 'node:os'
import { createHash } from 'node:crypto'

const ROOT = process.cwd()
const EXCLUDE = /(^|\/)(\.tmp|node_modules|dist|\.vitepress|cache)\//
const toPosix = value => value.replace(/\\/g, '/')
const isExcludedPath = value => EXCLUDE.test(toPosix(value))

// ── 工具 ──────────────────────────────────────────────────────────────
function walk(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (isExcludedPath(join(dir, e.name))) continue
    const p = join(dir, e.name)
    if (e.isDirectory()) walk(p, out)
    else if (extname(p) === '.md') out.push(p)
  }
  return out
}

function stripFrontmatter(text) {
  const normalized = text.replace(/\r\n/g, '\n')
  const m = normalized.match(/^---\n[\s\S]*?\n---\n/)
  return m ? { front: m[0], body: normalized.slice(m[0].length) } : { front: '', body: normalized }
}

const rel = p => toPosix(relative(ROOT, p))

// ── A 硬编码行号引用 ──────────────────────────────────────────────────
// 形如 `foo/bar.md:744` 或 (foo/bar.md:744)。只认真正像路径的那个。
const LINENO_REF = /((?:[\w.-]+\/)*[\w.-]+\.md):(\d+)/g

// Historical audit quotations may refer to a dated immutable snapshot.
// An explicit map is scoped to its report; missing or altered snapshots fail closed.
function historicalReferences(front) {
  const match = front.match(/^line_reference_map:\s*([^\n]+)$/m)
  if (!match) return new Map()
  const mappingPath = resolve(ROOT, match[1].trim())
  if (relative(ROOT, mappingPath).startsWith('..')) throw new Error('Historical reference map must stay in the repository')
  const mapping = JSON.parse(readFileSync(mappingPath, 'utf8'))
  const out = new Map()
  for (const [alias, entry] of Object.entries(mapping.references)) {
    const snapshot = resolve(ROOT, entry.path)
    if (relative(ROOT, snapshot).startsWith('..') || !entry.path.endsWith('.txt')) throw new Error(`Invalid snapshot: ${entry.path}`)
    const text = readFileSync(snapshot, 'utf8').replace(/\r\n/g, '\n')
    if (createHash('sha256').update(text, 'utf8').digest('hex') !== entry.sha256) throw new Error(`Snapshot hash changed: ${entry.path}`)
    out.set(alias, { path: entry.path, n: text.split('\n').length })
  }
  return out
}

// 把 `foo/bar.md` 或裸 `bar.md` 解析成站内文件。
// 先精确匹配仓库相对路径；再按路径后缀 / 文件名匹配。
// **同名歧义时不猜**——本项目实测过两份 `situation-index.md`
// 和六份 `brand-vi-appreciating-method*`，按 basename 归并会造出假冲突（PITFALLS 3）。
function resolveRef(refKey, index, fromFile) {
  const norm = refKey.replace(/^\.\//, '')
  if (index.has(norm)) return { path: norm, ...index.get(norm) }
  const relDir = dirname(rel(fromFile))
  const joined = normalizeJoin(relDir, norm)
  if (index.has(joined)) return { path: joined, ...index.get(joined) }
  // 后缀匹配：唯一才认
  const cands = [...index.keys()].filter(k => k === norm || k.endsWith('/' + norm))
  if (cands.length === 1) return { path: cands[0], ...index.get(cands[0]) }
  return null // 0 个（不是站内）或 >1 个（歧义，不猜）
}

function normalizeJoin(dir, p) {
  const parts = (dir ? dir.split('/') : []).concat(p.split('/'))
  const out = []
  for (const s of parts) {
    if (s === '.' || s === '') continue
    if (s === '..') out.pop(); else out.push(s)
  }
  return out.join('/')
}

function checkLineNoRefs(files, index) {
  const hits = []
  const ambiguous = new Set()
  for (const f of files) {
    const { front, body } = stripFrontmatter(readFileSync(f, 'utf8'))
    const historical = historicalReferences(front)
    for (const line of body.split('\n')) {
      for (const m of line.matchAll(LINENO_REF)) {
        const [, target, num] = m
        const hit = historical.get(target) || resolveRef(target, index, f)
        if (!hit) { if (index.size) ambiguous.add(target); continue }
        if (Number(num) > hit.n) {
          hits.push({ from: rel(f), ref: `${hit.path}:${num}`, actual: hit.n, delta: Number(num) - hit.n })
        }
      }
    }
  }
  return { hits, ambiguous }
}

// ── B 折叠率 ───────────────────────────────────────────────────────────
// ⚠️ 折叠本身不是缺陷。一个 206 行的查找表折起来是对的；
// 一个承载知识的散文块折起来是「把主干标成可选」。
// 因此按**折叠区的链接密度**区分：
//   lookup 型（多数行含链接/表行）→ 折叠是设计，报为「合规」
//   prose  型（多数行是散文）      → 折叠在藏知识，按占比报 warn/fail
const FOLD_WARN = 0.30
const FOLD_FAIL = 0.60
const LOOKUP_LINE = /^\s*([-*]|\d+\.)\s|^\|.*\||\]\(/

function checkFolds(files) {
  const rows = []
  for (const f of files) {
    const { body } = stripFrontmatter(readFileSync(f, 'utf8'))
    const lines = body.split('\n')
    if (!lines.length) continue
    let inside = false, blocks = 0
    const inner = []
    for (const ln of lines) {
      if (/^<details/.test(ln)) { inside = true; blocks++; continue }
      if (/<\/details>/.test(ln)) {
        inside = false
        continue
      }
      if (inside) inner.push(ln)
    }
    if (!blocks) continue
    const substantive = inner.filter(l => l.trim() && !/^\s*$/.test(l))
    if (!substantive.length) continue
    const lookupish = substantive.filter(l => LOOKUP_LINE.test(l)).length
    const lookupRatio = lookupish / substantive.length
    const folded = inner.length + blocks * 2
    const ratio = folded / lines.length
    rows.push({
      file: rel(f), ratio, blocks, total: lines.length, folded,
      inner: substantive.length, lookupRatio,
      kind: lookupRatio >= 0.6 ? 'lookup' : 'prose',
    })
  }
  rows.sort((a, b) => b.ratio - a.ratio)
  return rows
}

// ── C 编号定义唯一性 ───────────────────────────────────────────────────
// 判据编号只在这一套体系里定义过。定义形态：<p id="a-1-…" 或 ### A-1 或 #### A-1
const CRIT_ID = /^([A-D])-(\d)$/
const DEF_P = /<p id="([a-d])-(\d+)-/g
const DEF_H = /^#{2,4}\s+([A-D])-(\d+)\b/gm

function checkIdUniqueness(files) {
  const defs = new Map() // 'A-1' -> [定义文件…]
  for (const f of files) {
    const { body } = stripFrontmatter(readFileSync(f, 'utf8'))
    for (const m of body.matchAll(DEF_P)) defs.set(`${m[1].toUpperCase()}-${m[2]}`, [...(defs.get(`${m[1].toUpperCase()}-${m[2]}`) ?? []), rel(f)])
    for (const m of body.matchAll(DEF_H)) defs.set(`${m[1]}-${m[2]}`, [...(defs.get(`${m[1]}-${m[2]}`) ?? []), rel(f)])
  }
  const dup = []
  for (const [id, where] of defs) if (new Set(where).size > 1) dup.push({ id, where: [...new Set(where)] })
  return { total: defs.size, dup: dup.sort((a, b) => a.id.localeCompare(b.id)) }
}

// ── D 判据检验状态 ─────────────────────────────────────────────────────
// 判据页必须在 frontmatter 里登记检验状态，并带分母；否则记「未登记」。
//
// 判据页按【规则】发现，不写死文件名列表：
//   meta/brand-vi-research/ 下，文件名匹配 criteria 或 guardrails 的 .md。
// 写死的列表会悄悄过期 —— 新建判据页时不改这里，检查器就当它不存在，
// 而报告仍显示「N/N 已登记」，看上去一切正常。
const CRITERIA_DIR = 'meta/brand-vi-research'
const CRITERIA_NAME_RE = /(criteria|guardrails)/i

function criteriaPages(dir = CRITERIA_DIR) {
  const abs = resolve(dir)
  if (!existsSync(abs)) return []
  return readdirSync(abs)
    .filter(f => f.endsWith('.md') && CRITERIA_NAME_RE.test(f))
    .sort()
    .map(f => join(abs, f))
}
const STATUS_RE = /^verification_status:\s*(.+)$/m

function checkCriteriaStatus() {
  const rows = []
  for (const abs of criteriaPages()) {
    if (!existsSync(abs)) { rows.push({ page: rel(abs), state: '缺文件' }); continue }
    const { front } = stripFrontmatter(readFileSync(abs, 'utf8'))
    const m = front.match(STATUS_RE)
    rows.push({ page: rel(abs), state: m ? m[1].trim() : '未登记' })
  }
  return rows
}

// ── 自测（PITFALLS 96：报数之前先在已知阳性上灌测） ─────────────────────
const FMD = (title) => `---\ntitle: ${title}\n---\n`
function tmpPage(name, content) {
  const d = mkdtempSync(join(tmpdir(), 'sd-'))
  const p = join(d, name)
  writeFileSync(p, content)
  return p
}

function selftest() {
  mkdirSync(join(ROOT, '.tmp'), { recursive: true })
  const openTag = '<details><summary>x</summary>'
  const closeTag = '<' + '/details>'

  const cases = [
    ['历史行号 · LF与CRLF快照一致且越界仍失败',
      () => {
        const d = mkdtempSync(join(ROOT, '.tmp', 'history-ref-'))
        const snapshot = join(d, 'old.md.txt')
        const mapFile = join(d, 'map.json')
        const report = join(d, 'audit.md')
        const bytes = Buffer.from('old\n'.repeat(10))
        writeFileSync(snapshot, bytes)
        writeFileSync(mapFile, JSON.stringify({ references: { 'old.md': { path: rel(snapshot), sha256: createHash('sha256').update(bytes).digest('hex') } } }))
        const header = `---\nline_reference_map: ${rel(mapFile)}\n---\n`
        try {
          writeFileSync(report, header + 'old.md:7\nold.md:50\n')
          const hits = checkLineNoRefs([report], new Map()).hits
          writeFileSync(snapshot, bytes.toString('utf8').replace(/\n/g, '\r\n'))
          const windowsHits = checkLineNoRefs([report], new Map()).hits
          return hits.length === 1 && hits[0].actual === 11 && hits[0].delta === 39 &&
            JSON.stringify(hits) === JSON.stringify(windowsHits)
        } finally { rmSync(d, { recursive: true, force: true }) }
      }, true],
    ['历史行号 · 快照被改动时拒绝使用',
      () => {
        const d = mkdtempSync(join(ROOT, '.tmp', 'history-hash-'))
        const snapshot = join(d, 'old.md.txt')
        const mapFile = join(d, 'map.json')
        writeFileSync(snapshot, 'changed')
        writeFileSync(mapFile, JSON.stringify({ references: { 'old.md': { path: rel(snapshot), sha256: '0'.repeat(64) } } }))
        try {
          try { historicalReferences(`line_reference_map: ${rel(mapFile)}\n`); return false }
          catch (error) { return error.message.includes('Snapshot hash changed') }
        } finally { rmSync(d, { recursive: true, force: true }) }
      }, true],
    ['跨平台排除 · Windows与POSIX的缓存及依赖路径均排除',
      () => [
        'C:\\repo\\node_modules\\pkg\\README.md',
        'C:\\repo\\.tmp\\runtime\\README.md',
        '/repo/node_modules/pkg/README.md',
        '/repo/.tmp/runtime/README.md',
        '/repo/.vitepress/dist/page.md',
      ].every(isExcludedPath), true],
    ['跨平台排除 · 正文与相似目录名仍参与检查',
      () => [
        'C:\\repo\\aesthetics\\index.md',
        '/repo/meta/cache-policy/index.md',
        '/repo/meta/node_modules-notes/index.md',
      ].every(p => !isExcludedPath(p)), true],
    ['跨平台换行 · CRLF状态与正文和LF解析一致',
      () => {
        const lf = '---\nverification_status: "未经检验 0/3"\n---\n正文\n'
        const a = stripFrontmatter(lf)
        const b = stripFrontmatter(lf.replace(/\n/g, '\r\n'))
        return a.front === b.front && a.body === b.body &&
          STATUS_RE.test(b.front) && b.body === '正文\n'
      }, true],
    ['A 行号引用 · 阳性：引用行号超出目标行数',
      () => {
        const target = tmpPage('target.md', FMD('t') + 'x\n'.repeat(10))
        const referer = tmpPage('ref.md', FMD('r') + `见 ${rel(target)}:744\n`)
        const index = new Map([[rel(target), { n: 10 }], [rel(referer), { n: 99 }]])
        const { hits } = checkLineNoRefs([referer], index)
        return hits.length === 1 && hits[0].delta === 734
      }, true],
    ['A 行号引用 · 阳性(裸文件名)：唯一后缀匹配应能解析',
      () => {
        const target = tmpPage('uniq.md', FMD('u') + 'x\n'.repeat(5))
        const referer = tmpPage('ref.md', FMD('r') + '见 uniq.md:744\n')
        const index = new Map([[rel(target), { n: 5 }], [rel(referer), { n: 99 }]])
        const { hits } = checkLineNoRefs([referer], index)
        return hits.length === 1
      }, true],
    ['A 行号引用 · 阴性(同名歧义)：两份同名不应被判死',
      () => {
        const a = tmpPage('dup.md', FMD('a') + 'x\n'.repeat(3))
        const d = mkdtempSync(join(tmpdir(), 'sd2-'))
        const b = join(d, 'dup.md'); writeFileSync(b, FMD('b') + 'x\n'.repeat(3))
        const referer = tmpPage('ref.md', FMD('r') + '见 dup.md:744\n')
        const index = new Map([[rel(a), { n: 3 }], [rel(b), { n: 3 }], [rel(referer), { n: 99 }]])
        const { hits } = checkLineNoRefs([referer], index)
        return hits.length === 0
      }, true],
    ['A 行号引用 · 阴性：引用行号在范围内',
      () => {
        const a = tmpPage('a.md', FMD('a') + 'x')
        return checkLineNoRefs([a], new Map([[rel(a), { n: 900 }]])).hits.length === 0
      }, true],
    ['B 折叠 · 阳性(散文型)：高折叠散文应触发 fail 档',
      () => {
        const p = tmpPage('t.md', FMD('t') + openTag + '\n' +
          ('这是一段承载知识的散文，不是查找表。\n'.repeat(30)) + closeTag + '\n')
        const r = checkFolds([p])
        return r.length === 1 && r[0].kind === 'prose' && r[0].ratio > FOLD_FAIL
      }, true],
    ['B 折叠 · 阳性(查找表型)：高折叠链接表不应判 fail',
      () => {
        const p = tmpPage('t.md', FMD('t') + openTag + '\n' +
          ('- [条目](/x#a)\n'.repeat(60)) + closeTag + '\n')
        const r = checkFolds([p])
        return r.length === 1 && r[0].kind === 'lookup'
      }, true],
    ['B 折叠 · 阴性：无折叠块不应报',
      () => {
        const p = tmpPage('t.md', FMD('t') + '正文\n'.repeat(30))
        return checkFolds([p]).length === 0
      }, true],
    ['C 编号 · 阳性：同一定义出现在两文件应判重',
      () => {
        const a = tmpPage('a.md', FMD('a') + '<p id="a-1-·-x"><strong>A-1</strong></p>\n')
        const b = tmpPage('b.md', FMD('b') + '<p id="a-1-·-x"><strong>A-1</strong></p>\n')
        const r = checkIdUniqueness([a, b])
        return r.dup.length === 1 && r.dup[0].where.length === 2
      }, true],
    ['C 编号 · 阴性：唯一定义不判重',
      () => {
        const a = tmpPage('a.md', FMD('a') + '<p id="a-1-·-x"><strong>A-1</strong></p>\n')
        return checkIdUniqueness([a]).dup.length === 0
      }, true],
    ['D 发现规则 · 阳性：新建的 criteria/guardrails 页应被自动收编',
      () => {
        const d = mkdtempSync(join(tmpdir(), 'sd-d-'))
        const names = ['zzz-new-criteria.md', 'zzz-guardrails.md', 'zzz-plain-notes.md']
        for (const n of names) writeFileSync(join(d, n), FMD(n))
        try {
          const found = criteriaPages(d).map(f => toPosix(f).split('/').pop())
          return found.join(',') === 'zzz-guardrails.md,zzz-new-criteria.md'
        } finally { rmSync(d, { recursive: true, force: true }) }
      }, true],
    ['D 发现规则 · 阴性：非判据页不应被收编',
      () => {
        const d = mkdtempSync(join(tmpdir(), 'sd-d-'))
        writeFileSync(join(d, 'zzz-plain-notes.md'), FMD('x'))
        try { return criteriaPages(d).length === 0 }
        finally { rmSync(d, { recursive: true, force: true }) }
      }, true],
    ['D 发现规则 · 阳性：真实仓库应收编到全部判据页（防悄悄过期）',
      () => {
        const found = criteriaPages()
        return found.length >= 4 && found.length === new Set(found).size
      }, true],
    ['E 挂载 · 阴性：真实仓库三档应对齐（不得误报）',
      () => checkCapabilityMounts().length === 0, true],
    ['E 挂载 · 阳性：登记表有而活文件缺，应被抓到',
      () => {
        const d = mkdtempSync(join(tmpdir(), 'sd-e-'))
        const reg = join(d, 'reg.md')
        // 登记表要求 B-1 与 C-9；活文件只挂 B-1 ⇒ C-9 缺失应被抓
        writeFileSync(reg, '| `x-cap` 研究 | `B-1` | | `C-9` |\n')
        writeFileSync(join(d, 'x-cap.md'),
          FMD('t') + '## 正文\n\n> **判据挂载**：`B-1`\n\n## 下\n')
        try {
          const r = checkCapabilityMounts(d, reg)
          return r.some(i => i.issue.includes('C-9'))
        } finally { rmSync(d, { recursive: true, force: true }) }
      }, true],
    ['E 挂载 · 阳性：分母 0 的编号缺「禁挂」标记，应被抓到',
      () => {
        const d = mkdtempSync(join(tmpdir(), 'sd-e2-'))
        const reg = join(d, 'reg.md')
        writeFileSync(reg, '| `x-cap` 研究 | `B-1` | | `C-9` |\n')
        // 挂了 C-9 但旁边没写「禁挂」
        writeFileSync(join(d, 'x-cap.md'),
          FMD('t') + '## 正文\n\n> **判据挂载**：`B-1` 与 `C-9`\n\n## 下\n')
        try {
          return checkCapabilityMounts(d, reg).some(i => i.issue.includes('禁挂'))
        } finally { rmSync(d, { recursive: true, force: true }) }
      }, true],
    ['E 挂载 · 阳性：低置信编号缺「低置信」标记，应被抓到',
      () => {
        const d = mkdtempSync(join(tmpdir(), 'sd-e3-'))
        const reg = join(d, 'reg.md')
        writeFileSync(reg, '| `x-cap` 研究 | `B-1` | `D-1` | |\n')
        writeFileSync(join(d, 'x-cap.md'),
          FMD('t') + '## 正文\n\n> **判据挂载**：`B-1` 与 `D-1`\n\n## 下\n')
        try {
          return checkCapabilityMounts(d, reg).some(i => i.issue.includes('低置信'))
        } finally { rmSync(d, { recursive: true, force: true }) }
      }, true],
    ['E 挂载 · 阴性：无「判据挂载」行应被跳过而非误判为对齐',
      () => {
        const d = mkdtempSync(join(tmpdir(), 'sd-e4-'))
        const reg = join(d, 'reg.md')
        writeFileSync(reg, '| `other-cap` 研究 | `B-1` | | |\n')
        writeFileSync(join(d, 'x-cap.md'), FMD('t') + '## 正文\n\n没有挂载行\n')
        try {
          return checkCapabilityMounts(d, reg).length === 0
        } finally { rmSync(d, { recursive: true, force: true }) }
      }, true],
  ]
  let pass = 0
  for (const [name, fn, expect] of cases) {
    let got
    try { got = fn() } catch (e) { got = `异常：${e.message}` }
    const ok = got === expect
    if (ok) pass++
    console.log(`  ${ok ? '✅' : '❌'} ${name}${ok ? '' : `（期望 ${expect}，实得 ${got}）`}`)
  }
  console.log(`\n自测 ${pass}/${cases.length} 通过`)
  return pass === cases.length
}

// ── E 能力挂载三档对齐 ─────────────────────────────────────────────────
// 能力文件里写「判据挂载」，登记表里写同一组编号。两者会漂移——
// skeleton-connections.md 已有前例：登记表落后于活文件，落差的正是被实证
// 会自我关闭的 A-4。本项验双向一致，且验两处纪律标记是否跟过去：
//   ⚠️ 低置信的编号旁必须有「低置信」
//   ❌ 禁挂（触发组数 0）的编号旁必须有「禁挂」
const CAP_DIR = 'aesthetics/brand-capabilities'
const CAP_REGISTRY = 'meta/brand-vi-research/capability-wiring.md'

function capRegistry(rp = join(ROOT, CAP_REGISTRY)) {
  if (!existsSync(rp)) return null
  const rows = new Map()
  for (const line of readFileSync(rp, 'utf8').split('\n')) {
    const m = line.match(/^\|\s*`([a-z-]+)`\s+[^|]+\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|/)
    if (!m) continue
    const ids = s => (s.match(/`([ABCD]-\d)`/g) || []).map(x => x.replace(/`/g, ''))
    rows.set(m[1], { ok: ids(m[2]), low: ids(m[3]), no: ids(m[4]) })
  }
  return rows
}

function checkCapabilityMounts(dir = join(ROOT, CAP_DIR), rp = join(ROOT, CAP_REGISTRY)) {
  const rows = capRegistry(rp)
  const out = []
  if (!rows) return [{ cap: '(登记表缺失)', issue: '缺 capability-wiring.md' }]
  if (!existsSync(dir)) return []
  for (const f of readdirSync(dir).filter(x => x.endsWith('.md') && x !== 'index.md')) {
    const cap = f.replace(/\.md$/, '')
    if (!rows.has(cap)) continue
    const s = readFileSync(join(dir, f), 'utf8')
    const blk = s.match(/> \*\*判据挂载\*\*：([\s\S]*?)(?=\n\n|\n##\s)/)
    const exp = rows.get(cap)
    if (!blk) { out.push({ cap, issue: '无「判据挂载」行' }); continue }
    const body = blk[1]
    for (const id of [...exp.ok, ...exp.low, ...exp.no]) {
      if (!body.includes(id)) out.push({ cap, issue: `登记表有 ${id}，活文件未挂` })
    }
    for (const id of exp.no) {
      const i = body.indexOf(id)
      if (i >= 0 && !body.slice(i, i + 160).includes('禁挂')) {
        out.push({ cap, issue: `${id} 分母为 0，旁缺「禁挂」标记` })
      }
    }
    for (const id of exp.low) {
      const i = body.indexOf(id)
      if (i >= 0 && !body.slice(i, i + 160).includes('低置信')) {
        out.push({ cap, issue: `${id} 分母仅 2，旁缺「低置信」标记` })
      }
    }
  }
  return out
}

// ── main ──────────────────────────────────────────────────────────────
function main() {
  if (process.argv.includes('--selftest')) {
    console.log('\n自测（已知阳性/阴性各一组）\n')
    process.exit(selftest() ? 0 : 1)
  }

  const files = walk(ROOT)
  const index = new Map(files.map(f => [rel(f), { n: readFileSync(f, 'utf8').split('\n').length }]))

  console.log('='.repeat(64))
  console.log('World Map · 语义漂移与判据状态扫描')
  console.log('='.repeat(64))
  console.log(`扫描文件：${files.length} 个 .md\n`)

  const errors = []
  const warns = []

  // A
  const { hits: lineNo, ambiguous } = checkLineNoRefs(files, index)
  console.log(`【A】硬编码行号引用：${lineNo.length} 处悬空（有效分母 ${files.length} 个文件）`)
  for (const h of lineNo.slice(0, 12)) {
    console.log(`  ✗ ${h.from} → ${h.ref}（目标只有 ${h.actual} 行，超出 ${h.delta}）`)
    errors.push({ kind: 'A', ...h })
  }
  if (lineNo.length > 12) console.log(`  … 另 ${lineNo.length - 12} 处`)
  if (ambiguous.size) {
    console.log(`  ⚠️ ${ambiguous.size} 个引用目标无法唯一定位（同名歧义或非站内），已跳过不判：`)
    console.log(`     ${[...ambiguous].slice(0, 6).join(' · ')}${ambiguous.size > 6 ? ' …' : ''}`)
  }
  console.log('')

  // B
  const folds = checkFolds(files)
  const proseFolds = folds.filter(r => r.kind === 'prose')
  const totalFolded = folds.reduce((s, r) => s + r.folded, 0)
  const totalLines = folds.reduce((s, r) => s + r.total, 0)
  console.log(`【B】折叠区：${folds.length}/${files.length} 个文件含折叠块，合计 ` +
    `${totalFolded}/${totalLines} 行 = ${(totalFolded / totalLines * 100).toFixed(1)}%`)
  console.log(`    按内容分型：查找表型（折了是对的）${folds.length - proseFolds.length} 个 · ` +
    `散文型（折了是在藏知识）${proseFolds.length} 个`)
  for (const r of folds.slice(0, 8)) {
    const pct = (r.ratio * 100).toFixed(1)
    const detail = r.kind === 'lookup'
      ? `查找表型（链接行占 ${(r.lookupRatio * 100).toFixed(0)}%）· 折叠是设计`
      : `${r.ratio >= FOLD_FAIL ? '✗' : '!'} 散文型 · ${pct}%（${r.folded}/${r.total} 行，${r.blocks} 块）`
    console.log(`  ${r.kind === 'lookup' ? '·' : (r.ratio >= FOLD_FAIL ? '✗' : '!')} ${r.file} — ${detail}`)
  }
  for (const r of proseFolds.filter(r => r.ratio >= FOLD_WARN && r.ratio < FOLD_FAIL)) warns.push({ kind: 'B', ...r })
  for (const r of proseFolds.filter(r => r.ratio >= FOLD_FAIL)) errors.push({ kind: 'B', ...r })
  if (!proseFolds.some(r => r.ratio >= FOLD_WARN)) console.log('  ✅ 无「散文被折成可选」的越阈文件')
  console.log('')

  // C
  const ids = checkIdUniqueness(files)
  console.log(`【C】判据编号定义源：共识别 ${ids.total} 个编号，重复定义 ${ids.dup.length} 个`)
  for (const d of ids.dup) {
    console.log(`  ✗ ${d.id} 在 ${d.where.length} 处被定义：${d.where.join(' · ')}`)
    errors.push({ kind: 'C', ...d })
  }
  if (!ids.dup.length) console.log('  ✅ 每个编号只有一个定义源')
  console.log('')

  // D
  const st = checkCriteriaStatus()
  const unreg = st.filter(r => r.state === '未登记' || r.state === '缺文件')
  console.log(`【D】判据页检验状态：${st.length - unreg.length}/${st.length} 已登记`)
  for (const r of st) console.log(`  ${r.state === '未登记' || r.state === '缺文件' ? '!' : '·'} ${r.page}：${r.state}`)
  if (unreg.length) console.log(`  ⚠️ ${unreg.length} 页未登记 verification_status`)
  console.log('')

  // E
  const capIssues = checkCapabilityMounts()
  console.log(`【E】能力挂载三档对齐：${capIssues.length === 0 ? '一致' : capIssues.length + ' 处不一致'}`)
  for (const c of capIssues) console.log(`  ! ${c.cap} — ${c.issue}`)
  if (!capIssues.length) console.log('  ✅ 活文件与登记表逐档一致，禁挂/低置信标记均在位')
  console.log('')

  console.log('-'.repeat(64))
  console.log(`错误 ${errors.length} · 警告 ${warns.length}`)
  if (!errors.length && !warns.length) console.log('\n✅ 全部通过')
  else if (!errors.length) console.log('\n⚠️ 有警告，无错误')
  process.exit(errors.length ? 1 : 0)
}

main()
