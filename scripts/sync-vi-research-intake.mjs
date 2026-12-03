#!/usr/bin/env node
// Snapshot peer research without changing its working files or treating drafts as results.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, statSync, existsSync } from 'node:fs'
import { resolve, dirname, basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = resolve(process.argv[2] || '/tmp/vi-agents')
const output = resolve(root, 'meta/aesthetics-research/vi-intake.assets')
const manifestPath = resolve(output, 'manifest.json')
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : { schema_version: 1, sources: [] }
mkdirSync(output, { recursive: true })
const capturedAt = new Date().toISOString()
const evidenceFiles = ['IDENTITY.tsv', 'SPREAD-VERDICTS.tsv', 'ACCEPTANCE.tsv', 'CATEGORY-INDEX.tsv', 'DAMAGE-PAIRS.tsv', 'GOOD-SAMPLES.tsv', 'JURISDICTION.tsv', 'MOTHER-LINKS.tsv', 'PAGE-COUNT.tsv', 'VERSION-DIFF.tsv']
const processFiles = ['PITFALLS.md', 'QUEUE.md', 'PITFALLS-INDEX.md', 'SITUATION-INDEX.md']
const selectedNames = process.argv.slice(3)
const files = readdirSync(source).filter(name => (/^(REPORT-|SEALED-).*\.md$/.test(name) || [...processFiles, ...evidenceFiles].includes(name)) && (!selectedNames.length || selectedNames.includes(name))).sort()
for (const name of files) {
  const path = resolve(source, name)
  let bytes, modified
  for (let attempt = 0; attempt < 3; attempt++) {
    const before = statSync(path)
    bytes = readFileSync(path)
    const after = statSync(path)
    if (before.size === after.size && before.mtimeMs === after.mtimeMs) { modified = after.mtime.toISOString(); break }
  }
  if (!modified) throw new Error(`Source is still changing; retry intake later: ${name}`)
  const hash = createHash('sha256').update(bytes).digest('hex')
  const filename = `${basename(name).replace(/\.(md|tsv)$/, '')}-${hash.slice(0, 12)}.txt`
  const previous = manifest.sources.find(item => item.name === name)
  if (!existsSync(resolve(output, filename))) writeFileSync(resolve(output, filename), bytes)
  const kind = name.startsWith('REPORT-') ? '报告' : name.startsWith('SEALED-') ? '封存预判' : evidenceFiles.includes(name) ? '证据数据' : '过程记录'
  const text = bytes.toString('utf8')
  const partial = kind === '报告' && (/状态：进行中|本文件是骨架|分析段落待补/.test(text.slice(0, 600)) || (name === 'REPORT-AUDIT.md' && /阶段性/.test(text.slice(0, 600))))
  const record = { name, kind, state: partial ? '开头自标分段或未完成，内容范围需阅读' : kind === '报告' ? '已落盘，证据范围见正文' : kind === '封存预判' ? '预判，不是研究结果' : kind === '证据数据' ? '研究者记录，采纳范围见回流页' : '过程档案，不作为独立证据', filename, sha256: hash, bytes: bytes.length, source_modified_at: modified, captured_at: capturedAt, history: previous?.history || [] }
  if (previous && previous.sha256 !== hash) record.history.push({ filename: previous.filename, sha256: previous.sha256, captured_at: previous.captured_at })
  const index = manifest.sources.findIndex(item => item.name === name)
  if (index < 0) manifest.sources.push(record)
  else {
    if (previous.sha256 === hash) record.captured_at = previous.captured_at
    manifest.sources[index] = record
  }
}
manifest.last_checked_at = capturedAt
manifest.last_checked_names = files
manifest.source_directory = source
manifest.sources.sort((a, b) => a.name.localeCompare(b.name))
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
console.log(JSON.stringify({ captured_at: capturedAt, reports: manifest.sources.filter(item => item.kind === '报告').length, predictions: manifest.sources.filter(item => item.kind === '封存预判').length, process_records: manifest.sources.filter(item => item.kind === '过程记录').length, evidence_data: manifest.sources.filter(item => item.kind === '证据数据').length, total_bytes: manifest.sources.reduce((sum, item) => sum + item.bytes, 0) }))
