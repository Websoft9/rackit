import { execFileSync, spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { isDeepStrictEqual } from 'node:util'

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' })
const generated = [
  'packages/tokens/design.json',
  'packages/tokens/tokens.css',
  'packages/styles/tailwind.css',
  'packages/brand/mark.svg',
  'packages/brand/websoft9-stacked.svg',
  'packages/brand/websoft9-wordmark.svg',
  'packages/brand/websoft9-black.svg',
  'packages/brand/websoft9-white.svg',
  'packages/brand/mark-black.svg',
  'packages/brand/mark-white.svg',
]
git('ls-files', '--error-unmatch', '--', ...generated)
const drift = git('diff', '--name-only', 'HEAD', '--', ...generated).trim()
if (drift) {
  console.error(
    `Generated assets differ from HEAD:\n${drift}\nRun pnpm prepare:site and commit the regenerated files with their sources.`,
  )
  process.exit(1)
}
console.log('governance.release: generated assets match the committed files')

const [base] = process.argv.slice(2)
if (!base) process.exit(0)
const ancestor = git('merge-base', 'HEAD', base).trim()
const entries = git('diff', '--name-status', '--no-renames', '-z', ancestor, 'HEAD').split('\0')
const changed = new Set()
const affected = new Set()
for (let index = 0; index + 1 < entries.length; index += 2) {
  const [status, path] = entries.slice(index, index + 2)
  changed.add(path)
  const entry = /^packages\/(blocks|brand|components|styles|tokens|ui)\/(.+)$/.exec(path)
  if (!entry || !/\.(tsx?|m?js|css|svg|json)$/.test(entry[2])) continue
  if (entry[2] === 'package.json' && status === 'M') {
    const { version: oldVersion, ...before } = JSON.parse(git('show', `${ancestor}:${path}`))
    const { version: newVersion, ...after } = JSON.parse(git('show', `HEAD:${path}`))
    // Changesets version PRs consume their notes and update version metadata.
    if (isDeepStrictEqual(before, after)) continue
  }
  affected.add(`@websoft9/${entry[1]}`)
}
if (!affected.size) {
  console.log('governance.change: no public package source changes in this PR')
  process.exit(0)
}

const directory = mkdtempSync(join(tmpdir(), 'wds-changesets-'))
try {
  const output = join(directory, 'plan.json')
  const plan = spawnSync(
    'pnpm',
    ['exec', 'changeset', 'status', `--since=${ancestor}`, `--output=${output}`],
    {
      stdio: 'inherit',
    },
  )
  if (plan.error) throw plan.error
  if (plan.status === 0) {
    const { changesets } = JSON.parse(readFileSync(output, 'utf8'))
    for (const { id, releases } of changesets) {
      if (!changed.has(`.changeset/${id}.md`)) continue
      for (const { name } of releases) affected.delete(name)
    }
  }
  if (affected.size) {
    console.error(`governance.change: add or update a changeset for ${[...affected].join(', ')}`)
    process.exitCode = 1
  } else {
    console.log('governance.change: changed packages are named in this PR’s changesets')
  }
} finally {
  rmSync(directory, { recursive: true })
}
