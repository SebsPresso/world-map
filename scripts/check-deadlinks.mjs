#!/usr/bin/env node
/**
 * World Map · 死链扫描脚本
 * ============================
 *
 * 比 vitepress build 快：直接 grep + 字符串匹配，不做完整构建
 * 适用于 PR 检查和提交前快速反馈
 *
 * 检查范围：所有 .md 文件中的 [text](path) 链接
 * 忽略范围：
 *   - http(s):// 外部链接
 *   - # 锚点
 *   - meta/ai-collaboration/drafts/
 *   - notes/
 *   - meta/source-engineering/（V2 时期的"AI 蒸馏器"产物，srcExclude，本身不入 build）
 *   - v1-classic/（V1 阶段的"经典控制论层"，V2.0 决策已被 v2-principles/ 替代）
 *
 * 退出码：
 *   0 = 全部通过
 *   1 = 有死链
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, relative, resolve, dirname, isAbsolute, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const ROOT = join(dirname(__filename), '..')

// ============================
// 工具
// ============================

/**
 * 递归收集所有 .md 文件
 */
function walk(dir, fileList = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (name === '.tmp') continue // Temporary research tools and sources are not wiki pages.
    if (full.includes('node_modules') || full.includes('.git')) continue
    if (full.includes(`${sep}drafts${sep}`)) continue
    if (full.includes(`${sep}notes${sep}`)) continue
    if (full.includes(`${sep}meta${sep}source-engineering${sep}`)) continue
    const stat = statSync(full)
    if (stat.isDirectory()) {
      walk(full, fileList)
    } else if (name.endsWith('.md')) {
      fileList.push(full)
    }
  }
  return fileList
}

/**
 * 收集所有已存在的页面路径（用于检查链接是否存在）
 * 返回 Map<normalized-path, file>
 */
function buildPageIndex(files) {
  const index = new Map()
  for (const file of files) {
    const rel = relative(ROOT, file).replace(/\\/g, '/')

    // 1. 文件路径形式：l1-modeling/01-overview/relations.md
    const noExt = rel.replace(/\.md$/, '')
    index.set(`/${noExt}`, file)
    index.set(`/${noExt}/`, file)

    // 2. index.md 的特殊形式：l1-modeling/01-overview == l1-modeling/01-overview/index
    if (noExt.endsWith('/index')) {
      const dir = noExt.replace(/\/index$/, '')
      index.set(`/${dir}`, file)
      index.set(`/${dir}/`, file)
    }
  }
  return index
}

/**
 * 提取 markdown 中的所有本地链接
 * 返回 [{text, href, line}]
 */
function extractLocalLinks(content) {
  const links = []
  const lines = content.split('\n')

  lines.forEach((line, idx) => {
    const lineNum = idx + 1

    // 跳过 fenced code block 行（``` 包裹）
    if (line.trim().startsWith('```')) return

    // 去掉行内代码（`...`），里面如果有 `[text](href)` 不应该被当作链接
    // 用状态机处理反引号配对
    let processedLine = ''
    let inInlineCode = false
    for (let i = 0; i < line.length; i++) {
      if (line[i] === '`') {
        inInlineCode = !inInlineCode
        processedLine += '\x00'  // 用占位符替换反引号
      } else {
        processedLine += inInlineCode ? '\x00' : line[i]
      }
    }

    // 匹配 [text](href)，但排除 [text](http://...) 和 [text](#anchor)
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g
    let m
    while ((m = linkRegex.exec(processedLine)) !== null) {
      const [, text, href] = m
      // 跳过外部链接
      if (/^https?:\/\//.test(href)) continue
      // 跳过纯锚点
      if (href.startsWith('#')) continue
      // 跳过 mailto
      if (href.startsWith('mailto:')) continue
      // 跳过占位符链接（含 \x00 表示原本在行内代码里）
      if (text.includes('\x00') || href.includes('\x00')) continue
      // 跳过模板占位符（/path/, /your-page/, /example/ 等）
      // 范式文档里用这些路径作为"示例链接"，故意指向不存在的页面
      if (/^\/(path|your-[\w-]+|example[\w-]*|xxx[\w-]*|placeholder[\w-]*)\/?$/i.test(href)) continue
      // 跳过 v1-classic/ 引用（V1 已被 V2 替代，引用保留为历史指针）
      if (href.startsWith('/v1-classic/') || href === '/v1-classic/') continue
      // 去掉查询参数和锚点
      const cleanHref = href.split('#')[0].split('?')[0]
      if (!cleanHref) continue  // 只有锚点
      links.push({ text, href: cleanHref, originalHref: href, line: lineNum })
    }
  })

  return links
}

/**
 * 解析相对路径为绝对路径，并检查目标是否存在
 */
function resolveTarget(fromFile, href) {
  // 处理以 / 开头的绝对路径（相对于 ROOT）
  if (href.startsWith('/')) {
    // 移除开头的 / 和结尾的 /
    const pathPart = href.replace(/^\/+/, '').replace(/\/+$/, '')
    // 尝试 .md 后缀
    const candidates = [
      join(ROOT, `${pathPart}.md`),
      join(ROOT, pathPart, 'index.md'),
      join(ROOT, pathPart),
      join(ROOT, 'public', pathPart),  // VitePress 将 public/ 静态资源映射到站点根路径
    ]
    for (const c of candidates) {
      if (existsSync(c)) return c
    }
    return null
  }

  // 相对路径：相对于当前文件所在目录
  const fromDir = dirname(fromFile)
  const candidates = [
    resolve(fromDir, href),
    resolve(fromDir, `${href}.md`),
    resolve(fromDir, href, 'index.md'),
  ]
  for (const c of candidates) {
    if (existsSync(c)) return c
  }
  return null
}

// ============================
// 主流程
// ============================

function main() {
  const files = walk(ROOT)
  const pageIndex = buildPageIndex(files)

  const deadLinks = []
  let totalLinks = 0
  let checked = 0

  for (const file of files) {
    const rel = relative(ROOT, file)
    const content = readFileSync(file, 'utf-8')
    const links = extractLocalLinks(content)

    if (links.length === 0) continue
    checked++

    for (const link of links) {
      totalLinks++
      const target = resolveTarget(file, link.href)
      if (!target) {
        deadLinks.push({
          from: rel,
          href: link.originalHref,
          text: link.text,
          line: link.line,
        })
      }
    }
  }

  // ============================
  // 输出
  // ============================
  console.log('\n========================================')
  console.log('World Map · 死链扫描报告')
  console.log('========================================\n')
  console.log(`扫描文件：${files.length} 个 .md`)
  console.log(`含链接的文件：${checked}`)
  console.log(`总链接数：${totalLinks}\n`)

  if (deadLinks.length === 0) {
    console.log(`✅ 零死链\n`)
    process.exit(0)
  }

  console.log(`❌ 发现 ${deadLinks.length} 个死链`)
  console.log('────────────────────────────')
  for (const d of deadLinks) {
    console.log(`  ${d.from}:${d.line}  [${d.text}](${d.href})`)
  }
  console.log('')
  console.log('请修复上述死链，或确认是否需要保留（极少数情况下是合理的占位链接）。\n')
  process.exit(1)
}

main()
