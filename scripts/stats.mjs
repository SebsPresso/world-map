#!/usr/bin/env node
/**
 * World Map · 文档统计脚本
 * ============================
 *
 * 输出 wiki 当前的文档数 / 状态 / 主题分布
 * 用于 CI 的"概览报告"步骤
 */

import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, sep, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const ROOT = join(dirname(__filename), '..')

function walk(dir, fileList = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (full.includes('node_modules') || full.includes('.git')) continue
    if (full.includes(`${sep}drafts${sep}`)) continue
    if (full.includes(`${sep}meta${sep}source${sep}`)) continue
    const stat = statSync(full)
    if (stat.isDirectory()) {
      walk(full, fileList)
    } else if (name.endsWith('.md')) {
      fileList.push(full)
    }
  }
  return fileList
}

function parseFrontmatter(content) {
  if (!content.startsWith('---')) return null
  const rest = content.slice(3)
  const endIdx = rest.indexOf('\n---')
  if (endIdx === -1) return null
  const yamlText = rest.slice(0, endIdx)
  const fm = {}
  for (const line of yamlText.split('\n')) {
    const m = line.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*:\s*(.*)$/)
    if (m) {
      let value = m[2].trim()
      if ((value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1)
      }
      fm[m[1]] = value
    }
  }
  return fm
}

function main() {
  const files = walk(ROOT)
  const stats = {
    total: files.length,
    byStatus: {},
    byLayer: {},
    byType: {},
    totalLines: 0,
    totalBytes: 0,
  }

  for (const file of files) {
    const rel = relative(ROOT, file)
    if (rel === 'README.md') continue

    const content = readFileSync(file, 'utf-8')
    const fm = parseFrontmatter(content)

    stats.totalLines += content.split('\n').length
    stats.totalBytes += Buffer.byteLength(content, 'utf-8')

    if (fm) {
      stats.byStatus[fm.status || 'unknown'] = (stats.byStatus[fm.status || 'unknown'] || 0) + 1
      stats.byLayer[fm.layer || 'unknown'] = (stats.byLayer[fm.layer || 'unknown'] || 0) + 1
      stats.byType[fm.type || 'unknown'] = (stats.byType[fm.type || 'unknown'] || 0) + 1
    } else {
      stats.byStatus['no-frontmatter'] = (stats.byStatus['no-frontmatter'] || 0) + 1
    }
  }

  console.log('\n========================================')
  console.log('World Map · 文档统计报告')
  console.log('========================================\n')
  console.log(`总文档数：${stats.total}`)
  console.log(`总行数：${stats.totalLines.toLocaleString()}`)
  console.log(`总字节：${(stats.totalBytes / 1024).toFixed(1)} KB\n`)

  console.log('状态分布：')
  for (const [k, v] of Object.entries(stats.byStatus).sort()) {
    console.log(`  ${k.padEnd(20)} ${v}`)
  }
  console.log('')

  console.log('层级分布：')
  for (const [k, v] of Object.entries(stats.byLayer).sort()) {
    console.log(`  ${k.padEnd(20)} ${v}`)
  }
  console.log('')

  console.log('类型分布：')
  for (const [k, v] of Object.entries(stats.byType).sort()) {
    console.log(`  ${k.padEnd(20)} ${v}`)
  }
  console.log('')
}

main()