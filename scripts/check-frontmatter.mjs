#!/usr/bin/env node
/**
 * World Map · frontmatter 校验脚本
 * =====================================
 *
 * 检查范围：所有 wiki 正文（l1-l5 / themes / meta/ writing-style 等）
 * 必填字段：title / type / layer / group / status
 * 校验范围：
 *   1. YAML frontmatter 存在 + 解析成功
 *   2. 必填字段非空
 *   3. type 枚举合法
 *   4. layer 枚举合法
 *   5. status 枚举合法
 *   6. 标题与 H1 一致（去 # 前缀）
 *
 * 排除：
 *   - meta/ai-collaboration/drafts/（草稿区）
 *   - meta/source/（AI 工作台）
 *   - v2-principles/（V2 骨架独立生长，老 schema 不适用）
 *   - meta/v2-*.md / meta/v2.*.md（V2 元文档）
 *   - README.md
 *
 * 退出码：
 *   0 = 全部通过
 *   1 = 有违规
 */

import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dirname } from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const ROOT = join(__dirname, '..')

// ============================
// 配置
// ============================
const REQUIRED_FIELDS = ['title', 'type', 'layer', 'group', 'status']

const VALID_TYPE = [
  'overview',      // 概览 / 索引
  'concept',       // 概念页（升格成熟）
  'case',          // 案例页
  'stub',          // 占位 stub（待升格）
  'structure',     // 控制结构（00-structures/）
  'theme',         // 业务主题（themes/）
  'meta',          // 元文档
  'attitude',      // V2 骨架（attitudes/）
  'worldview',     // V3 骨架（worldview/）
]

const VALID_LAYER = [
  // 5 个主题案例库（按软件工程生命周期切）
  'modeling', 'design', 'implementation', 'operation', 'evolution',
  // 三入口（V5：基石 - navbar 入口 - sidebar 层次）
  'aesthetics',      // 美学入口
  'brand-design',    // 商业任务中的品牌设计
  'thought',         // 思想入口
  // 跨层
  'cross-layer',
  // 元层
  'meta',
  // V2 骨架（attitudes/，作为 V3 工程层特化保留）
  'attitudes',
  // V3 骨架（worldview/，完整世界观姿态骨架）
  'worldview',
  // 旧枚举（保留兼容，不再使用）
  'L1', 'L2', 'L3', 'L4', 'L5',
]

const VALID_STATUS = [
  'mature',      // 成熟方法论
  'stub',        // 占位待升格
  'draft',       // 草稿（极少用，主要在 drafts/）
  'archived',    // 归档
]

// ============================
// 工具
// ============================

/**
 * 极简 YAML 解析（仅支持本项目用的简单 frontmatter）
 * 不依赖 yaml 包，避免新增依赖
 */
function parseYaml(text) {
  const lines = text.split('\n')
  const result = {}
  let currentKey = null
  let currentArray = null

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (line.trim() === '' || line.trim().startsWith('#')) continue

    // 数组项（以 - 开头）
    if (line.match(/^\s+-\s+/)) {
      if (currentArray) {
        currentArray.push(parseValue(line.replace(/^\s+-\s+/, '')))
      }
      continue
    }

    // 顶层键值
    const match = line.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*:\s*(.*)$/)
    if (match) {
      const [, key, rawValue] = match
      const value = rawValue.trim()
      if (value === '') {
        // 可能是数组开始
        currentKey = key
        currentArray = []
        result[key] = currentArray
      } else {
        currentKey = key
        currentArray = null
        result[key] = parseValue(value)
      }
    }
  }

  return result
}

function parseValue(raw) {
  // 去除行内注释
  let v = raw.replace(/\s+#.*$/, '').trim()
  // 去除包裹引号
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    v = v.slice(1, -1)
  }
  return v
}

/**
 * 提取 markdown 文件的 frontmatter + 正文
 * 返回 { frontmatter: object|null, body: string, error: string|null }
 */
function extractFrontmatter(content) {
  // Windows checkout 使用 CRLF；先统一换行，避免 YAML 键值被行尾 \r 漏掉。
  content = content.replace(/\r\n?/g, '\n')
  // frontmatter 必须以 --- 起首（首字符就是 ---）
  if (!content.startsWith('---')) {
    return { frontmatter: null, body: content, error: 'NO_FRONTMATTER' }
  }

  // 找第二个 ---
  const rest = content.slice(3)
  const endIdx = rest.indexOf('\n---')
  if (endIdx === -1) {
    return { frontmatter: null, body: content, error: 'UNCLOSED_FRONTMATTER' }
  }

  const yamlText = rest.slice(0, endIdx)
  const body = rest.slice(endIdx + 4).replace(/^\n/, '')

  let frontmatter
  try {
    frontmatter = parseYaml(yamlText)
  } catch (e) {
    return { frontmatter: null, body, error: `YAML_PARSE_ERROR: ${e.message}` }
  }

  return { frontmatter, body, error: null }
}

/**
 * 检查标题与正文 H1 是否一致
 * 返回 {mismatch, h1, reason}
 */
function checkTitleConsistency(frontmatter, body) {
  const fmTitle = (frontmatter.title || '').trim()
  if (!fmTitle) return { mismatch: false }

  // 找第一个 # 开头的行（必须是 H1，不能是 ## 或 ###）
  const lines = body.split('\n')
  let h1 = null
  for (const line of lines) {
    const m = line.match(/^#\s+(.+)$/)
    if (m) {
      h1 = m[1].trim()
      break
    }
  }

  if (!h1) return { mismatch: false }  // 没 H1 不强制要求一致
  if (h1 === fmTitle) return { mismatch: false }

  return { mismatch: true, h1, reason: `TITLE_MISMATCH: frontmatter="${fmTitle}" vs H1="# ${h1}"` }
}

/**
 * 递归扫描目录
 */
function walk(dir, fileList = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (name === '.tmp') continue // Temporary research tools and sources are not wiki pages.
    // 跳过排除目录
if (full.includes('node_modules') || full.includes('.git')) continue
    if (full.includes(`${sep}drafts${sep}`)) continue
    if (full.includes(`${sep}meta${sep}source${sep}`)) continue
    if (full.includes(`${sep}notes${sep}`)) continue
    if (full.includes(`${sep}book${sep}`)) continue
    if (full.includes(`${sep}reports${sep}`)) continue
    const stat = statSync(full)
    if (stat.isDirectory()) {
      walk(full, fileList)
    } else if (name.endsWith('.md')) {
      // V2 元文档豁免（meta/v2-*.md / meta/v2.*.md）
      const rel = relative(ROOT, full)
      if (rel.startsWith(`meta${sep}v2-`) || rel.startsWith(`meta${sep}v2.`)) continue
      fileList.push(full)
    }
  }
  return fileList
}

// ============================
// 主流程
// ============================

function main() {
  const files = walk(ROOT)
  const errors = []
  const warnings = []
  let checked = 0

  for (const file of files) {
    const rel = relative(ROOT, file)
    // 跳过 README（项目级，不属于 wiki 正文）
    if (rel === 'AGENTS.md' || rel === 'README.md' || rel.endsWith(`${sep}README.md`)) continue

    // index.md 也参与校验（但 frontmatter 字段可能不完整，作为 warning）
    const content = readFileSync(file, 'utf-8')
    const { frontmatter, body, error } = extractFrontmatter(content)

    if (error === 'NO_FRONTMATTER') {
      warnings.push(`${rel}: 无 frontmatter（index.md 或概览页可豁免）`)
      continue
    }
    if (error === 'UNCLOSED_FRONTMATTER' || (error && error.startsWith('YAML_PARSE_ERROR'))) {
      errors.push(`${rel}: ${error}`)
      continue
    }

    checked++

    // 必填字段
    for (const field of REQUIRED_FIELDS) {
      if (!frontmatter[field]) {
        errors.push(`${rel}: 缺少必填字段 "${field}"`)
      }
    }

    // 枚举校验
    if (frontmatter.type && !VALID_TYPE.includes(frontmatter.type)) {
      errors.push(`${rel}: type="${frontmatter.type}" 不合法（必须是 ${VALID_TYPE.join('|')}）`)
    }
    if (frontmatter.layer && !VALID_LAYER.includes(frontmatter.layer)) {
      errors.push(`${rel}: layer="${frontmatter.layer}" 不合法（必须是 ${VALID_LAYER.join('|')}）`)
    }
    if (frontmatter.status && !VALID_STATUS.includes(frontmatter.status)) {
      errors.push(`${rel}: status="${frontmatter.status}" 不合法（必须是 ${VALID_STATUS.join('|')}）`)
    }

    // 标题一致性（emoji 差异视为 warning 而非 error——某些 index.md 用 emoji 区分层级）
    const titleCheck = checkTitleConsistency(frontmatter, body)
    if (titleCheck.mismatch) {
      // 提取 emoji + variation selector + ZWJ 后再比较
      const stripEmoji = s => s
        .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}\u{FE00}-\u{FE0F}\u{200D}]/gu, '')
        .trim()
      const h1 = titleCheck.h1
      if (stripEmoji(frontmatter.title || '') === stripEmoji(h1)) {
        // 只是 emoji 差异，记为 warning
        warnings.push(`${rel}: title 含 emoji 差异（frontmatter="${frontmatter.title}" vs H1="${h1}"）`)
      } else {
        errors.push(`${rel}: ${titleCheck.reason}`)
      }
    }
  }

  // ============================
  // 输出
  // ============================
  console.log('\n========================================')
  console.log('World Map · frontmatter 校验报告')
  console.log('========================================\n')
  console.log(`检查文件总数：${files.length}`)
  console.log(`校验详情：${checked} 个 .md 文件\n`)

  if (warnings.length > 0) {
    console.log(`⚠️  警告（${warnings.length}）`)
    console.log('────────────────────────────')
    for (const w of warnings) console.log(`  ${w}`)
    console.log('')
  }

  if (errors.length > 0) {
    console.log(`❌ 错误（${errors.length}）`)
    console.log('────────────────────────────')
    for (const e of errors) console.log(`  ${e}`)
    console.log('')
    console.log('校验失败，请修复上述问题。')
    process.exit(1)
  }

  console.log(`✅ 全部通过（${checked} 个文件）\n`)
  process.exit(0)
}

main()
