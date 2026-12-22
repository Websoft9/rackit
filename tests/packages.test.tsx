import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { Alert, Button, Checkbox, Field, Textarea } from '../packages/ui/index'
import { ResourceUsage, DeploymentStatus, LogViewer } from '../packages/components/index'
import palette from '../packages/tokens/palette.json'
import guidance from '../specs/design-rules.json'
test('design rules are bilingual, unique and distributed with the registry', () => {
  const read = (name: string) => readFileSync('apps/docs/public/' + name, 'utf8')
  assert.deepEqual(JSON.parse(read('design-rules.json')), guidance)
  assert.equal(guidance.version, 1)
  const components = new Set<string>(JSON.parse(read('items.json')))
  const ids = new Set<string>()
  assert.ok(guidance.rules.length)
  for (const rule of [...guidance.rules, ...guidance.guides]) {
    if ('component' in rule) assert.ok(components.has(rule.component), rule.component)
    else assert.ok(rule.page.trim())
    assert.ok(rule.id.trim() && !ids.has(rule.id), rule.id)
    ids.add(rule.id)
    for (const field of [rule.when, rule.action, rule.check]) {
      assert.ok(field.en.trim() && field.zh.trim(), rule.id)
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
  for (const colors of [palette.light, palette.dark])
    for (const key of ['ink', 'primary', 'success', 'warning', 'danger', 'muted'] as const) {
      const r = lum(colors[key]) / lum(colors.surface)
      assert.ok(Math.max(r, 1 / r) >= 4.5, key)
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
