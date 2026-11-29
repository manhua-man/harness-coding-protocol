#!/usr/bin/env node
// Check local relative Markdown links under the supplied directory.

import fs from 'node:fs'
import path from 'node:path'

const docsDir = path.resolve(process.argv[2] || 'docs')

if (!fs.existsSync(docsDir) || !fs.statSync(docsDir).isDirectory()) {
  console.error(`Documentation directory does not exist: ${docsDir}`)
  process.exit(1)
}

const markdownLink = /\[[^\]\n]+\]\([ \t]*(?:<([^>\r\n]+)>|([^\s)]+))(?:[ \t]+(?:"[^"]*"|'[^']*'|\([^)]*\)))?[ \t]*\)/g
let filesChecked = 0
let errors = 0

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
console.log(`Checked ${filesChecked} Markdown files, ${errors} broken relative links.`)
process.exitCode = errors ? 1 : 0
