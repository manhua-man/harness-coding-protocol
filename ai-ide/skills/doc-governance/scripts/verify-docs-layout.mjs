#!/usr/bin/env node
// Check local relative Markdown links (and optional readability) under the supplied directory.

import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const flags = new Set(args.filter((a) => a.startsWith('--')))
const positional = args.filter((a) => !a.startsWith('--'))
const docsDir = path.resolve(positional[0] || 'docs')
const checkReadability = flags.has('--check-readability')
const warnReadability = flags.has('--readability-warn')

const MAX_PROSE_CHARS = 260
const MAX_LIST_ITEM_CHARS = 360
const MAX_TABLE_CELL_CHARS = 180

if (!fs.existsSync(docsDir) || !fs.statSync(docsDir).isDirectory()) {
  console.error(`Documentation directory does not exist: ${docsDir}`)
  process.exit(1)
}

const markdownLink = /\[[^\]\n]+\]\([ \t]*(?:<([^>\r\n]+)>|([^\s)]+))(?:[ \t]+(?:"[^"]*"|'[^']*'|\([^)]*\)))?[ \t]*\)/g
let filesChecked = 0
let errors = 0
let readabilityWarnings = 0

function stripLinksForLength(text) {
  return text.replace(/\[([^\]\n]+)\]\([^)]+\)/g, '$1')
}

function checkReadabilityLine(file, index, line) {
  const trimmed = line.trim()
  if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('>') || /^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
    return
  }

  const relFile = path.relative(process.cwd(), file)
  const report = (msg) => {
    readabilityWarnings++
    console.warn(`${relFile}:${index + 1}: [readability] ${msg}`)
    if (checkReadability) errors++
  }

  if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
    if (/^\|[\s:|-]+\|$/.test(trimmed)) return
    const cells = trimmed.slice(1, -1).split('|')
    for (const cell of cells) {
      const len = stripLinksForLength(cell.trim()).length
      if (len > MAX_TABLE_CELL_CHARS) {
        report(`table cell too wide (${len} > ${MAX_TABLE_CELL_CHARS} chars); move long text outside table`)
        break
      }
    }
    return
  }

  const isList = /^([-*+]|\d+\.)\s+/.test(trimmed)
  const plainLen = stripLinksForLength(trimmed).length
  if (isList) {
    if (plainLen > MAX_LIST_ITEM_CHARS) {
      report(`list item too dense (${plainLen} > ${MAX_LIST_ITEM_CHARS} chars); split into sub-bullets`)
    }
  } else if (plainLen > MAX_PROSE_CHARS) {
    report(`paragraph wall of text (${plainLen} > ${MAX_PROSE_CHARS} chars); break into short paragraphs or bullets`)
  }
}

function checkDirectory(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      checkDirectory(entryPath)
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      checkFile(entryPath)
    }
  }
}

function checkFile(file) {
  filesChecked++
  let fence = null
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/)

  for (const [index, line] of lines.entries()) {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line)
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) {
        fence = null
      }
      continue
    }
    if (marker) {
      fence = marker[1]
      continue
    }

    if (checkReadability || warnReadability) {
      checkReadabilityLine(file, index, line)
    }

    for (const match of line.matchAll(markdownLink)) {
      const target = match[1] ?? match[2]
      if (target.startsWith('#') || target.startsWith('/') || /^[a-z][\w+.-]*:/i.test(target)) {
        continue
      }

      const relativePath = target.split('#', 1)[0]
      let decodedPath
      try {
        decodedPath = decodeURIComponent(relativePath)
      } catch {
        decodedPath = relativePath
      }
      if (!fs.existsSync(path.resolve(path.dirname(file), decodedPath))) {
        console.error(`${path.relative(process.cwd(), file)}:${index + 1}: broken link to ${target}`)
        errors++
      }
    }
  }
}

checkDirectory(docsDir)
const summary = `Checked ${filesChecked} Markdown files, ${errors} errors` +
  (checkReadability || warnReadability ? `, ${readabilityWarnings} readability warnings.` : '.')
console.log(summary)
process.exitCode = errors ? 1 : 0
