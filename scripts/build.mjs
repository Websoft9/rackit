import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { registryItems } from './registry.mjs'
import palette from '../packages/tokens/palette.json' with { type: 'json' }
import base from '../packages/tokens/base.json' with { type: 'json' }
const write = (file, text) => writeFileSync(file, text + '\n')
const json = (file, obj) => write(file, JSON.stringify(obj, null, 2))
const read = (p) => readFileSync(p, 'utf8')
const dim = (d) => d.value + d.unit
const lines = (obj, fn) =>
  Object.entries(obj)
    .map(([k, v]) => fn(k, v))
    .join('\n')
const vars = (group, obj) => lines(obj, (k, v) => `  --w9-${group}-${k}: ${v};`)
const css = lines(base, (group, obj) =>
  lines(obj, (key, token) => {
    if (key === '$type') return ''
    const v = token.$value
    const value = Array.isArray(v)
      ? v.join(', ')
      : v.color
        ? [v.offsetX, v.offsetY, v.blur, v.spread].map(dim).join(' ') +
          ` rgb(${v.color.components.map((x) => x * 255).join(' ')} / ${v.color.alpha})`
        : dim(v)
    return `  --w9-${group}-${key}: ${value};`
  }),
)
const colors = Object.fromEntries(
  Object.entries(palette).map(([group, obj]) => [
    group,
    {
      $type: 'color',
      ...Object.fromEntries(
        Object.entries(obj).map(([k, hex]) => [
          k,
          {
            $value: {
              colorSpace: 'srgb',
              components: hex
                .slice(1)
                .match(/../g)
                .map((c) => parseInt(c, 16) / 255),
              hex,
            },
          },
        ]),
      ),
    },
  ]),
)
json('packages/tokens/design.json', { ...base, ...colors })
write(
  'packages/tokens/tokens.css',
  `:root {\n${css}\n${vars('blue', palette.blue)}\n}\n:root, [data-theme="light"] {\n${vars('color', palette.light)}\n}\n[data-theme="dark"] {\n${vars('color', palette.dark)}\n}`,
)
write(
  'packages/styles/tailwind.css',
  `@theme inline {\n${lines(palette.light, (k) => `  --color-w9-${k}: var(--w9-color-${k});`)}\n${lines({ radius: 'radius', text: 'text', space: 'spacing', font: 'font', shadow: 'shadow' }, (group, name) => lines(base[group], (k) => (k === '$type' ? '' : `  --${name}-w9-${k}: var(--w9-${group}-${k});`)))}\n}`,
)
const pub = 'apps/docs/public'
mkdirSync(pub + '/r', { recursive: true })
// Keep Storybook iframe.html query parameters intact in the local static server.
copyFileSync('scripts/serve.json', `${pub}/serve.json`)
copyFileSync('specs/design-rules.json', `${pub}/design-rules.json`)
for (const skill of ['design', 'accessibility', 'marketing', 'dashboard'])
  copyFileSync(`.agents/skills/websoft9-${skill}/SKILL.md`, `${pub}/websoft9-${skill}.md`)
const logo = read('packages/brand/websoft9.svg')
const symbol = logo.slice(logo.indexOf('<linearGradient'), logo.lastIndexOf('</g>'))
write(
  'packages/brand/mark.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 118 128">${symbol}</svg>`,
)
for (const file of ['brand/mark.svg', 'brand/websoft9.svg', 'tokens/tokens.css', 'tokens/design.json'])
  copyFileSync('packages/' + file, pub + '/' + file.split('/')[1])
write(
  `${pub}/theme.css`,
  read('packages/styles/theme.css').replace('@websoft9/tokens/tokens.css', './tokens.css'),
)
for (const pkg of ['ui', 'components', 'blocks'])
  execFileSync(
    'pnpm',
    [
      'exec',
      'tsc',
      `packages/${pkg}/index.tsx`,
      '--declaration',
      '--outDir',
      `packages/${pkg}/dist`,
      '--target',
      'ES2022',
      '--module',
      'ESNext',
      '--moduleResolution',
      'Bundler',
      '--jsx',
      'react-jsx',
      '--skipLibCheck',
      '--strict',
    ],
    { stdio: 'inherit' },
  )
const items = ['ui', 'components', 'blocks'].flatMap(registryItems)
json(
  `${pub}/items.json`,
  items.map((item) => item.name),
)
for (const entry of items)
  json(`${pub}/r/${entry.name}.json`, {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    ...entry,
  })
json(`${pub}/registry.json`, {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'websoft9',
  homepage: 'https://design.websoft9.com',
  items,
})
