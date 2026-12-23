import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import model from '../specs/object-catalog.json'
import guidance from '../specs/design-rules.json'
import components from '../specs/component-catalog.json'
import translations from '../apps/docs/app/rules.zh.json'
import chinese from '../apps/docs/app/objects.zh.json'

test('object reference edition covers all fields, actions, relationships and candidates', () => {
  assert.deepEqual(new Set(Object.keys(chinese.fields)), new Set(model.objects.map((o) => o.id)))
  for (const pair of Object.values(chinese.fields))
    assert.ok(pair.length === 2 && pair.every((text) => text.trim()))
  for (const action of model.objects.flatMap((o) => o.actions))
    assert.ok(Object.hasOwn(chinese.actions, action), action)
  for (const edge of model.relations) assert.ok(Object.hasOwn(chinese.verbs, edge.verb), edge.verb)
  for (const c of components.available.filter((item) => item.when))
    assert.ok(Object.hasOwn(chinese.candidates, c.name), c.name)
})

test('object catalog: source, public copy, domains, evidence and rule IDs agree', () => {
  assert.equal(model.version, 1)
  assert.equal(model.sourceLocale, 'en')
  assert.deepEqual(JSON.parse(readFileSync('apps/docs/public/object-catalog.json', 'utf8')), model)
  const research = readFileSync(model.reference.research, 'utf8')
  assert.ok(research.includes(model.reference.revision))
  const groups = Object.entries(model.groups)
  assert.deepEqual(
    groups
      .filter(([, g]) => g.role === 'domain')
      .map(([id]) => id)
      .sort(),
    Object.keys(guidance.positioning.domains).sort(),
  )
  assert.deepEqual(new Set(model.objects.map((o) => o.group)), new Set(Object.keys(model.groups)))
  for (const [id, group] of groups) {
    assert.ok(group.en && group.zh && ['domain', 'support'].includes(group.role), id)
    assert.ok(
      ['Box', 'Server', 'Link2', 'Files', 'Workflow', 'Activity', 'Users'].includes(group.icon),
      id,
    )
  }
  assert.deepEqual(
    model.rules.slice().sort(),
    guidance.guides
      .map((r) => r.id)
      .filter((id) => id.startsWith('object.'))
      .sort(),
  )
  for (const id of model.rules) assert.ok(Object.hasOwn(translations, id), id)
  for (const item of model.objects) {
    assert.match(item.id, /^[a-z]+(-[a-z]+)*$/)
    assert.ok(item.en && item.zh && item.identity && item.summary && item.actions.length, item.id)
    assert.ok(['entity', 'value', 'relationship', 'operation', 'event'].includes(item.kind), item.id)
    assert.ok(research.includes('| `' + item.source + '` |'), item.source)
    if (item.kind === 'operation') assert.deepEqual(item.dimensions, ['operation'])
    for (const axis of item.dimensions) assert.ok(Object.hasOwn(model.dimensions, axis), axis)
  }
  for (const c of components.available) if (c.priority) assert.match(c.priority, /^P[012]$/)
})

test('relationships: unique IDs, valid edges, optional hosting and reverse coverage', () => {
  const ids = new Set(model.objects.map((o) => o.id))
  assert.equal(ids.size, model.objects.length)
  const connected = new Set<string>()
  const edges = new Set<string>()
  for (const { from, verb, to, count } of model.relations) {
    const key = `${from} ${verb} ${to}`
    assert.ok(ids.has(from) && ids.has(to) && verb.trim() && !edges.has(key), key)
    assert.ok(['1', '0..1', '0..*'].includes(count), key)
    edges.add(key)
    connected.add(from)
    connected.add(to)
  }
  assert.deepEqual(connected, ids)
  for (const to of ['server', 'platform-account'])
    assert.equal(model.relations.find((r) => r.from === 'app-instance' && r.to === to)?.count, '0..*')
  assert.ok(edges.has('deployment produces release'))
  assert.ok(edges.has('app-instance depends on service-instance'))
})

test('observation vocabulary keeps runtime, connectivity, health and execution independent', () => {
  const values = new Set<string>()
  for (const axis of Object.values(model.dimensions)) {
    assert.ok(axis.en && axis.zh && axis.values.includes('Unknown'))
    assert.equal(axis.values.length, new Set(axis.values).size)
    for (const value of axis.values) values.add(value)
  }
  assert.deepEqual(values, new Set(Object.keys(model.states)))
  for (const [name, state] of Object.entries(model.states)) {
    assert.ok(
      state.zh && ['primary', 'muted', 'success', 'warning', 'danger'].includes(state.tone),
      name,
    )
    if (Object.hasOwn(guidance.terms, name)) assert.equal(state.zh, Reflect.get(guidance.terms, name))
  }
  assert.ok(model.dimensions.runtime.values.includes('Running'))
  assert.ok(!model.dimensions.runtime.values.includes('Failed'))
  assert.ok(model.dimensions.operation.values.includes('Failed'))
  assert.ok(!model.dimensions.connectivity.values.includes('Stopped'))
  assert.ok(!model.objects.find((o) => o.id === 'app-instance')!.dimensions.includes('operation'))
})
