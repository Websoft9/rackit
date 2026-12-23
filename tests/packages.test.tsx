import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { Alert, Button, Checkbox, Field, Textarea } from '../packages/ui/index'
import { ResourceUsage, DeploymentStatus, LogViewer } from '../packages/components/index'
import palette from '../packages/tokens/palette.json'
import guidance from '../specs/design-rules.json'
import catalog from '../specs/component-catalog.json'
import design from '../packages/tokens/design.json'
import base from '../packages/tokens/base.json'

test('context tokens resolve from shared defaults and agree with CSS and Tailwind', () => {
  const css = readFileSync('packages/tokens/tokens.css', 'utf8')
  const utilities = readFileSync('packages/styles/tailwind.css', 'utf8')
  assert.deepEqual(Object.keys(design.context).sort(), Object.keys(guidance.contexts).sort())
  for (const name of Object.keys(design.context) as (keyof typeof design.context)[]) {
    const mode = design.context[name]
    const block = css.split(`[data-w9="${name}"] {`)[1].split('}')[0]
    for (const group of Object.keys(design.context.product) as (keyof typeof mode)[]) {
      const overrides = new Map(Object.entries(base.context[name]).map(([k, v]) => [k, v]))
      const source = { ...base[group], ...overrides.get(group) }
      assert.deepEqual(Object.keys(mode[group]), Object.keys(design.context.product[group]))
      for (const [key, token] of Object.entries(mode[group])) {
        if (typeof token === 'string') continue
        assert.deepEqual(token, Reflect.get(source, key))
        const value = token.$value
        const variable = `--w9-${group}-${key}`
        assert.ok(
          block.includes(
            `${variable}: ${typeof value === 'number' ? value : value.value + value.unit};`,
          ),
          variable,
        )
        assert.ok(utilities.includes(`var(${variable})`), variable)
      }
    }
  }
})

test('component catalog covers registry exports and keeps candidates separate', () => {
  const read = (file: string) => JSON.parse(readFileSync(`apps/docs/public/${file}`, 'utf8'))
  assert.deepEqual(read('component-catalog.json'), catalog)
  assert.equal(catalog.version, 1)
  const names = new Set<string>()
  for (const item of [...catalog.available, ...catalog.candidates]) {
    assert.ok(item.name.trim() && !names.has(item.name), item.name)
    names.add(item.name)
    assert.ok(Object.hasOwn(catalog.ownership, item.category), item.name)
    assert.ok(item.provider.trim(), item.name)
  }
  for (const item of catalog.candidates as { name: string; when: string }[]) {
    assert.ok(item.when.trim(), item.name)
    assert.ok(!('package' in item), item.name)
  }
  const expected = catalog.available.map((item) => {
    assert.ok(item.use.trim(), item.name)
    const name = item.name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
    const entry = read(`r/${name}.json`)
    assert.match(entry.files[0].content, new RegExp(`export (function|const) ${item.name}\\b`))
    const pkg = item.category === 'brand' ? 'blocks' : item.category === 'domain' ? 'components' : 'ui'
    assert.equal(item.package, `@websoft9/${pkg}`, item.name)
    assert.equal(entry.type, `registry:${pkg.replace(/s$/, '')}`, item.name)
    if (item.category === 'primitive')
      assert.ok(
        entry.dependencies
          .map((name: string) => name.replace(/@\^.*$/, ''))
          .includes(item.provider === 'React Aria' ? 'react-aria-components' : 'radix-ui'),
        item.name,
      )
    if (item.category === 'integration')
      assert.ok(
        entry.dependencies.some((name: string) => !name.startsWith('@websoft9/')),
        item.name,
      )
    return name
  })
  assert.deepEqual(expected.sort(), read('items.json').sort())
})
test('English design rules are unique and distributed with the registry', () => {
  const read = (name: string) => readFileSync('apps/docs/public/' + name, 'utf8')
  assert.deepEqual(JSON.parse(read('design-rules.json')), guidance)
  assert.equal(guidance.version, 2)
  assert.equal(guidance.sourceLocale, 'en')
  const components = new Set<string>(JSON.parse(read('items.json')))
  const ids = new Set<string>()
  assert.ok(guidance.rules.length)
  for (const rule of [...guidance.rules, ...guidance.guides]) {
    if ('component' in rule) assert.ok(components.has(rule.component), rule.component)
    else assert.ok(rule.page.trim())
    assert.ok(rule.id.trim() && !ids.has(rule.id), rule.id)
    ids.add(rule.id)
    for (const field of [rule.when, rule.action, rule.check]) {
      assert.ok(field.trim() && !/\p{Script=Han}/u.test(field), rule.id)
    }
  }
})
test('context checks resolve to guides', () => {
  const ids = new Set(guidance.guides.map((guide) => guide.id))
  for (const context of Object.values(guidance.contexts))
    for (const id of context.review) assert.ok(ids.has(id), id)
})
test('field associations, native options and alert urgency', () => {
  const html = renderToStaticMarkup(
    <Field label="Notes" id="notes" hint="Keep short" error="Too long" required>
      {(props) => <Textarea {...props} rows={2} />}
    </Field>,
  )
  for (const text of [
    'for="notes"',
    'id="notes"',
    'aria-describedby="notes-hint notes-error"',
    'aria-invalid="true"',
    'required=""',
    'rows="2"',
  ])
    assert.ok(html.includes(text), text)
  assert.match(renderToStaticMarkup(<Checkbox label="Backup" disabled defaultChecked />), /checked=""/)
  assert.match(renderToStaticMarkup(<Alert title="Saved" />), /role="status"/)
  assert.match(renderToStaticMarkup(<Alert title="Failed" tone="danger" />), /role="alert"/)
})
test('semantic contrast in both themes', () => {
  function lum(hex: string) {
    return hex
      .slice(1)
      .match(/../g)!
      .reduce((sum, part, i) => {
        const s = parseInt(part, 16) / 255
        return (
          sum + [0.2126, 0.7152, 0.0722][i] * (s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4)
        )
      }, 0.05)
  }
  assert.deepEqual(Object.keys(palette.light).sort(), Object.keys(palette.dark).sort())
  for (const colors of [palette.light, palette.dark]) {
    function contrast(a: string, b: string) {
      const x = lum(a) + 0.05
      const y = lum(b) + 0.05
      return Math.max(x, y) / Math.min(x, y)
    }
    for (const tone of ['primary', 'danger'] as const) {
      for (const state of ['', '-hover', '-active'] as const)
        assert.ok(contrast(colors[`${tone}${state}`], colors[`on-${tone}`]) >= 4.5, tone + state)
    }
    assert.ok(contrast(colors.log, colors['on-log']) >= 4.5)
    for (const bg of [colors.surface, colors.wash]) {
      assert.ok(contrast(colors.primary, bg) >= 3)
      assert.ok(contrast(colors.control, bg) >= 3)
    }
    for (const key of ['ink', 'primary', 'success', 'warning', 'danger', 'muted'] as const) {
      const r = lum(colors[key]) / lum(colors.surface)
      assert.ok(Math.max(r, 1 / r) >= 4.5, key)
    }
  }
})
test('button composition, labels, bounds and text escaping', () => {
  assert.match(
    renderToStaticMarkup(
      <Button asChild>
        <a href="/">Home</a>
      </Button>,
    ),
    /^<a /,
  )
  assert.match(renderToStaticMarkup(<DeploymentStatus status="Failed" />), /Failed/)
  assert.match(renderToStaticMarkup(<ResourceUsage value={121} label="CPU" />), /100%/)
  assert.match(renderToStaticMarkup(<LogViewer lines={['<b>log</b>']} />), /&lt;b&gt;/)
})
test('registry and skill exports', () => {
  const read = (name: string) => readFileSync('apps/docs/public/' + name, 'utf8')
  const registry = JSON.parse(read('registry.json'))
  assert.ok(registry.items.length >= 21)
  for (const item of registry.items) {
    const data = JSON.parse(read(`r/${item.name}.json`))
    assert.equal(data.name, item.name)
    assert.ok(data.files[0].content.includes('export '))
  }
  for (const id of ['design', 'accessibility', 'dashboard', 'marketing'])
    assert.ok(read(`websoft9-${id}.md`).includes(`name: websoft9-${id}\n`))
})

test('governance.release: manifest versions and paths match the distributed assets', () => {
  const read = (file: string) => readFileSync(file, 'utf8')
  const manifest = JSON.parse(read('apps/docs/public/release-manifest.json'))
  assert.equal(manifest.version, 1)
  assert.deepEqual(
    manifest.packages,
    Object.fromEntries(
      ['blocks', 'brand', 'components', 'styles', 'tokens', 'ui'].map((pkg) => {
        const { name, version } = JSON.parse(read(`packages/${pkg}/package.json`))
        return [name, version]
      }),
    ),
  )
  assert.deepEqual(Object.keys(manifest.catalogs).sort(), [
    'component-catalog',
    'design-rules',
    'object-catalog',
    'pattern-catalog',
  ])
  for (const [name, value] of Object.entries(manifest.catalogs)) {
    const file = `${name}.json`
    const source = read(`specs/${file}`)
    assert.deepEqual(value, { file, version: JSON.parse(source).version })
    assert.equal(read(`apps/docs/public/${file}`), source)
  }
  for (const [name, source] of Object.entries({
    'design.json': 'packages/tokens/design.json',
    'tokens.css': 'packages/tokens/tokens.css',
    'mark.svg': 'packages/brand/mark.svg',
    'websoft9.svg': 'packages/brand/websoft9.svg',
    'websoft9-design.md': '.agents/skills/websoft9-design/SKILL.md',
  })) {
    assert.ok(manifest.assets.includes(name), name)
    assert.equal(read(`apps/docs/public/${name}`), read(source), name)
  }
  for (const asset of manifest.assets) assert.ok(read(`apps/docs/public/${asset}`).length, asset)
})
