import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
const { items } = JSON.parse(readFileSync('apps/docs/public/registry.json', 'utf8'))
const files = items.map((item) => {
  const pkg = { 'registry:ui': 'ui', 'registry:component': 'components', 'registry:block': 'blocks' }[
    item.type
  ]
  const dir = `packages/${pkg}/node_modules/.wds-check`
  mkdirSync(dir, { recursive: true })
  const path = `${dir}/${item.name}.tsx`
  writeFileSync(path, item.files[0].content)
  return path
})
execFileSync(
  'pnpm',
  [
    'exec',
    'tsc',
    ...files,
    '--noEmit',
    '--strict',
    '--noUnusedLocals',
    '--target',
    'ES2022',
    '--module',
    'ESNext',
    '--moduleResolution',
    'Bundler',
    '--jsx',
    'react-jsx',
    '--skipLibCheck',
  ],
  { stdio: 'inherit' },
)
console.log(`${items.length} registry items checked`)
