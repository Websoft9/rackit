import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, readdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { registryItems } from './registry.mjs'
import palette from '../docs/brand/assets/palette.json' with { type: 'json' }
import base from '../docs/product/foundations/base.json' with { type: 'json' }
import { buildContent } from '../apps/docs/content.mjs'
await buildContent()
const write = (file, text) => writeFileSync(file, text + '\n')
const json = (file, obj) => write(file, JSON.stringify(obj, null, 2))
const read = (p) => readFileSync(p, 'utf8')
const dim = (d) => d.value + d.unit
const lines = (obj, fn) =>
  Object.entries(obj)
    .map(([k, v]) => fn(k, v))
    .join('\n')
const vars = (group, obj) => lines(obj, (k, v) => `  --w9-${group}-${k}: ${v};`)
const { context, ...shared } = base
// Reset every context-sensitive token at each boundary, including nested documentation.
const defaults = {}
for (const overrides of Object.values(context)) {
  for (const [group, tokens] of Object.entries(overrides)) {
    defaults[group] ??= { $type: shared[group].$type }
    for (const key of Object.keys(tokens)) {
      if (!shared[group][key]) throw Error(`Missing shared token: ${group}.${key}`)
      defaults[group][key] = shared[group][key]
    }
  }
}
const modes = Object.fromEntries(
  Object.entries(context).map(([name, overrides]) => [
    name,
    Object.fromEntries(
      Object.entries(defaults).map(([group, tokens]) => [group, { ...tokens, ...overrides[group] }]),
    ),
  ]),
)
const css = (groups) =>
  lines(groups, (group, obj) =>
    lines(obj, (key, token) => {
      if (key === '$type') return ''
      const v = token.$value
      const value =
        typeof v === 'number'
          ? v
          : Array.isArray(v)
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
json('packages/tokens/design.json', { ...shared, context: modes, ...colors })
write(
  'packages/tokens/tokens.css',
  `:root {\n${css(shared)}\n${vars('blue', palette.blue)}\n}\n:root, [data-theme="light"] {\n${vars('color', palette.light)}\n}\n[data-theme="dark"] {\n${vars('color', palette.dark)}\n}\n${lines(modes, (name, groups) => `[data-w9="${name}"] {\n${css(groups)}\n}`)}`,
)
write(
  'packages/styles/tailwind.css',
  `@theme inline {\n${lines(palette.light, (k) => `  --color-w9-${k}: var(--w9-color-${k});`)}\n${lines({ radius: 'radius', text: 'text', space: 'spacing', size: 'spacing', leading: 'leading', font: 'font', shadow: 'shadow' }, (group, name) => lines(base[group], (k) => (k === '$type' ? '' : `  --${name}-w9-${k}: var(--w9-${group}-${k});`)))}\n}`,
)
const pub = 'apps/docs/public'
mkdirSync(pub + '/r', { recursive: true })
// The old download may still exist in checkouts built before the Markdown migration.
rmSync(`${pub}/design-rules.json`, { force: true })
// Keep Storybook iframe.html query parameters intact in the local static server.
copyFileSync('scripts/serve.json', `${pub}/serve.json`)
const catalogs = {}
for (const [name, directory] of Object.entries({
  'component-catalog': 'components',
  'object-catalog': 'objects',
  'pattern-catalog': 'patterns',
})) {
  const file = `${name}.json`
  const source = `docs/product/${directory}/${file}`
  const data = JSON.parse(read(source))
  json(`${pub}/${file}`, data)
  catalogs[name] = { file, version: data.version }
}
const skills = ['design', 'accessibility', 'marketing', 'dashboard', 'icons'].map((skill) => {
  const file = `websoft9-${skill}.md`
  copyFileSync(`.agents/skills/websoft9-${skill}/SKILL.md`, `${pub}/${file}`)
  return file
})
const iconSource = 'docs/brand/assets/icons'
const iconFiles = readdirSync(iconSource).filter((file) => file.endsWith('.svg')).sort()
mkdirSync(`${pub}/icons`, { recursive: true })
const domainIcons = iconFiles.map((file) => {
  copyFileSync(`${iconSource}/${file}`, `${pub}/icons/${file}`)
  return { id: file.replace(/\.svg$/, ''), file, svg: read(`${iconSource}/${file}`).trim() }
})
json('apps/docs/.content/domain-icons.json', domainIcons)
const elementSource = 'docs/brand/assets/elements'
const elementFiles = readdirSync(elementSource).filter((file) => file.endsWith('.svg')).sort()
mkdirSync(`${pub}/elements`, { recursive: true })
const brandElements = elementFiles.map((file) => {
  copyFileSync(`${elementSource}/${file}`, `${pub}/elements/${file}`)
  return { id: file.replace(/\.svg$/, ''), file, svg: read(`${elementSource}/${file}`).trim() }
})
json('apps/docs/.content/brand-elements.json', brandElements)
const diagramSource = 'docs/brand/assets/diagrams'
const diagramFiles = readdirSync(diagramSource).filter((file) => file.endsWith('.svg')).sort()
mkdirSync(`${pub}/diagrams`, { recursive: true })
const brandDiagrams = diagramFiles.map((file) => {
  copyFileSync(`${diagramSource}/${file}`, `${pub}/diagrams/${file}`)
  return { id: file.replace(/\.svg$/, ''), file, svg: read(`${diagramSource}/${file}`).trim() }
})
json('apps/docs/.content/brand-diagrams.json', brandDiagrams)
const logo = read('packages/brand/websoft9.svg')
const symbol = logo
  .slice(logo.indexOf('<linearGradient'), logo.lastIndexOf('</svg>'))
  .trim()
write(
  'packages/brand/mark.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 118 128" shape-rendering="geometricPrecision">${symbol}</svg>`,
)
for (const file of ['brand/mark.svg', 'brand/websoft9.svg', 'tokens/tokens.css', 'tokens/design.json'])
  copyFileSync('packages/' + file, pub + '/' + file.split('/')[1])
write(
  `${pub}/theme.css`,
  read('packages/styles/theme.css').replace('@websoft9/tokens/tokens.css', './tokens.css'),
)
for (const pkg of ['ui', 'components', 'blocks', 'brand'])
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
const brand = await import('../packages/brand/dist/index.js')
const brandVariants = {
  'websoft9-stacked.svg': createElement(brand.Websoft9LogoStacked, {
    width: 380,
    height: 270,
    title: 'Websoft9',
  }),
  'websoft9-wordmark.svg': createElement(brand.Websoft9Wordmark, {
    width: 360,
    height: 66,
    title: 'Websoft9',
  }),
  'websoft9-black.svg': createElement(brand.Websoft9Logo, {
    width: 508,
    height: 128,
    title: 'Websoft9',
    tone: 'black',
  }),
  'websoft9-white.svg': createElement(brand.Websoft9Logo, {
    width: 508,
    height: 128,
    title: 'Websoft9',
    tone: 'white',
  }),
  'mark-black.svg': createElement(brand.Websoft9Mark, {
    width: 118,
    height: 128,
    title: 'Websoft9 symbol',
    tone: 'black',
  }),
  'mark-white.svg': createElement(brand.Websoft9Mark, {
    width: 118,
    height: 128,
    title: 'Websoft9 symbol',
    tone: 'white',
  }),
}
for (const [file, element] of Object.entries(brandVariants)) {
  const svg = `<?xml version="1.0" encoding="utf-8"?>\n${renderToStaticMarkup(element)}`
  write(`packages/brand/${file}`, svg)
  write(`${pub}/${file}`, svg)
}
const brandAssets = ['mark.svg', 'websoft9.svg', ...Object.keys(brandVariants)]
const items = ['ui', 'components', 'blocks'].flatMap((pkg) => registryItems(pkg))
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

const packages = {}
for (const pkg of ['blocks', 'brand', 'components', 'styles', 'tokens', 'ui']) {
  const { name, version } = JSON.parse(read(`packages/${pkg}/package.json`))
  packages[name] = version
}
let source = { commit: null, dirty: null }
try {
  const git = (args) =>
    execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
  if (git(['rev-parse', '--show-prefix']) === '') {
    source = {
      commit: git(['rev-parse', 'HEAD']),
      dirty: Boolean(git(['status', '--porcelain', '--untracked-files=normal'])),
    }
  }
} catch {
  // Source archives can build without Git metadata. The release workflow requires a clean commit.
}
json(`${pub}/release-manifest.json`, {
  version: 1,
  source,
  releaseTag: process.env.WDS_RELEASE_TAG || null,
  packages,
  catalogs,
  assets: [
    'design.json',
    'tokens.css',
    'theme.css',
    ...brandAssets,
    'registry.json',
    ...skills,
    ...iconFiles.map((file) => `icons/${file}`),
    ...elementFiles.map((file) => `elements/${file}`),
    ...diagramFiles.map((file) => `diagrams/${file}`),
  ],
})
