import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import ui from '../packages/ui/package.json' with { type: 'json' }

const root = resolve('dist', `websoft9-design-system-${ui.version}`)
const { pnpm } = JSON.parse(readFileSync('dist/consumer/package.json', 'utf8'))
const { catalogs } = JSON.parse(readFileSync('apps/docs/out/release-manifest.json', 'utf8'))
execFileSync('tar', ['-czf', `${root}-site.tar.gz`, '-C', 'apps/docs/out', '.'])
execFileSync('tar', [
  '-czf',
  `${root}-packages.tar.gz`,
  'LICENSE',
  'README.md',
  'specs',
  'docs',
  '.agents',
  '-C',
  resolve('apps/docs/out'),
  'release-manifest.json',
  ...Object.values(catalogs).map(({ file }) => file),
  '-C',
  resolve('dist/consumer'),
  'package.json',
  ...Object.values(pnpm.overrides).map((value) => value.slice('file:'.length)),
])
