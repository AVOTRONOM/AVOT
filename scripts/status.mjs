#!/usr/bin/env node
/**
 * scripts/status.mjs
 *
 * Walks the packages/ directory and prints a summary of each module's
 * status. Useful for quickly seeing what's live, building, planned.
 *
 * Usage: node scripts/status.mjs
 */
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(fileURLToPath(import.meta.url), '..', '..', 'packages')

const STATUS_COLORS = {
  LIVE: '\x1b[32m',      // green
  BUILDING: '\x1b[33m',  // yellow
  PLANNED: '\x1b[2m',    // dim
  SOON: '\x1b[31m',      // red
}
const RESET = '\x1b[0m'
const BOLD = '\x1b[1m'

async function main() {
  const dirs = await readdir(ROOT, { withFileTypes: true })
  const modules = []

  for (const dirent of dirs) {
    if (!dirent.isDirectory()) continue
    const indexPath = join(ROOT, dirent.name, 'src', 'index.ts')
    try {
      const content = await readFile(indexPath, 'utf-8')
      const numMatch = content.match(/number:\s*'(\d+)'/)
      const nameMatch = content.match(/name:\s*'([^']+)'/)
      const statusMatch = content.match(/status:\s*'([^']+)'/)

      if (numMatch && nameMatch && statusMatch) {
        modules.push({
          num: numMatch[1],
          name: nameMatch[1],
          status: statusMatch[1],
          dir: dirent.name,
        })
      }
    } catch {
      // No index.ts — skip
    }
  }

  modules.sort((a, b) => a.num.localeCompare(b.num))

  console.log(`\n${BOLD}AVOTRONOM module status${RESET}\n`)
  for (const m of modules) {
    const color = STATUS_COLORS[m.status] ?? ''
    const padNum = m.num.padEnd(3)
    const padName = m.name.padEnd(28)
    const padStatus = m.status.padEnd(10)
    console.log(`  ${padNum}  ${padName}  ${color}${padStatus}${RESET}  ${m.dir}/`)
  }

  const live = modules.filter(m => m.status === 'LIVE').length
  const total = modules.length
  console.log(`\n  ${BOLD}${live} of ${total} modules live${RESET}\n`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
