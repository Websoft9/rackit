import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { Chart, TerminalEmulator, Pagination } from '../packages/ui/index'
import { ObjectIdentity, StatusIndicator } from '../packages/components/index'
import patterns from '../docs/product/patterns/pattern-catalog.json'
import catalog from '../docs/product/components/component-catalog.json'
import objects from '../docs/product/objects/object-catalog.json'
import documents from '../apps/docs/.content/pages.json'

test('every pattern resolves object types, controls, decision IDs and registry sources', () => {
  assert.deepEqual(JSON.parse(readFileSync('apps/docs/public/pattern-catalog.json', 'utf8')), patterns)
  assert.equal(new Set(patterns.patterns.map((p) => p.id)).size, 9)
  for (const p of patterns.patterns) {
    assert.ok(
      documents.some((entry) => entry.key === p.id && entry.ruleIds.some((id) => id.startsWith('pattern.'))),
      p.id,
    )
    assert.ok(p.steps.length && p.recovery && p.en && p.zh)
    for (const id of p.objects)
      assert.ok(
        objects.objects.some((o) => o.id === id),
        id,
      )
    for (const name of p.controls)
      assert.ok(
        catalog.available.some((c) => c.name === name),
        name,
      )
  }
  const additions = catalog.available.filter((c) => c.when)
  assert.equal(additions.length, 24)
  for (const c of additions) {
    assert.ok(Reflect.get(patterns.examples, c.name)?.startsWith(`<${c.name}`), c.name)
    assert.ok(
      patterns.patterns.some((p) => p.controls.includes(c.name)),
      c.name,
    )
    const slug = c.name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
    const entry = JSON.parse(readFileSync(`apps/docs/public/r/${slug}.json`, 'utf8'))
    for (const [, dep] of entry.files[0].content.matchAll(/import\(['"]([^'"]+)['"]\)/g)) {
      assert.ok(
        entry.dependencies.some((pkg: string) => {
          const name = pkg.replace(/@\^.*$/, '')
          return dep === name || dep.startsWith(name + '/')
        }),
        dep,
      )
    }
  }
})

test('semantic fallbacks preserve gaps, zeros, stable identity and redacted text', () => {
  const render = renderToStaticMarkup
  const chart = render(
    <Chart
      label="CPU"
      points={[
        { label: 'a', value: 0 },
        { label: 'b', value: null },
      ]}
      unit="%"
    />,
  )
  assert.match(chart, /<td>0<\/td>/)
  assert.match(chart, /<td>Unknown<\/td>/)
  assert.match(
    render(<TerminalEmulator label="Log" output={'\u001b[32m<ok>\u001b[0m'} />),
    />&lt;ok&gt;<\/pre>/,
  )
  assert.equal(render(<Pagination pages={0} page={1} onChange={() => {}} />), '')
  assert.match(
    render(<ObjectIdentity name="db" scope="production" identifier="srv-1" />),
    /production.*srv-1/,
  )
  assert.match(
    render(
      <StatusIndicator
        axis="Runtime"
        label="Running"
        tone="success"
        observation={{ label: '09:41 UTC', dateTime: '2026-05-14T09:41Z', staleLabel: 'Stale' }}
      />,
    ),
    /Stale.*09:41 UTC/,
  )
})
