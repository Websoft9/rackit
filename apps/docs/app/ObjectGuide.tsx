'use client'
import { docUrl } from './navigation'

import { useRef, useState } from 'react'
import { Activity, Box, Files, Link2, Server, Users, Workflow } from 'lucide-react'
import { Badge, Button, Field, Input, Select, Table } from '@websoft9/ui'
import model from '../../../docs/product/objects/object-catalog.json'
import controls from '../../../docs/product/components/component-catalog.json'
import translations from '../../../docs/product/objects/objects.zh.json'
import { StateFact as Fact } from './StateFact'
import './objects.css'

type Props = { zh: boolean }
type Axis = keyof typeof model.dimensions
type Group = keyof typeof model.groups
const icons = { Box, Server, Link2, Files, Workflow, Activity, Users }
const byId = new Map(model.objects.map((o) => [o.id, o]))
const fields: Record<string, string[]> = translations.fields
const verbs: Record<string, string> = translations.verbs
const actions: Record<string, string> = translations.actions
const candidates: Record<string, string> = translations.candidates
const kinds: Record<string, string> = {
  entity: '实体',
  value: '值',
  relationship: '关系',
  operation: '操作',
  event: '事件',
}

function Catalog({ zh }: Props) {
  const locale = zh ? 'zh' : 'en'
  const [filter, setFilter] = useState('')
  const [query, setQuery] = useState('')
  const [id, setId] = useState('app-instance')
  const details = useRef<HTMLHeadingElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const results = model.objects.filter(
    (o) =>
      (!filter || o.group === filter) &&
      [o.id, o.en, o.zh, o.kind, kinds[o.kind], o.summary, o.identity, ...fields[o.id]]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  const selected = results.find((o) => o.id === id) ?? results[0]
  function visit(target: string) {
    setFilter('')
    setQuery('')
    setId(target)
    requestAnimationFrame(() => details.current?.focus())
  }
  const family = selected && model.groups[selected.group as Group]
  const Icon = family && icons[family.icon as keyof typeof icons]
  return (
    <>
      <p>
        {zh
          ? '应用与基础设施是两大管理领域。其余五组帮助描述跨领域任务。候选项仍需产品验证。'
          : 'Applications and infrastructure are the two management domains. Five supporting groups describe tasks across them. Candidates need product validation.'}
      </p>
      <div className="w9-grid">
        <Field label={zh ? '搜索对象' : 'Search objects'}>
          {(props) => (
            <Input
              {...props}
              type="search"
              value={query}
              ref={search}
              placeholder={zh ? '服务器、AI、连接器…' : 'Server, AI, connector…'}
              onChange={(e) => setQuery(e.target.value)}
            />
          )}
        </Field>
        <Field label={zh ? '分组' : 'Group'}>
          {(props) => (
            <Select {...props} value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="">{zh ? '全部分组' : 'All groups'}</option>
              {Object.entries(model.groups).map(([key, g]) => (
                <option key={key} value={key}>
                  {g[locale]}
                </option>
              ))}
            </Select>
          )}
        </Field>
      </div>
      <p role="status">
        {zh
          ? `找到 ${results.length} 个对象`
          : `${results.length} matching ${results.length === 1 ? 'object' : 'objects'}`}
      </p>
      {selected ? (
        <div className="obj-browser">
          <Field label={zh ? '对象类型' : 'Object type'}>
            {(props) => (
              <Select {...props} size={10} value={selected.id} onChange={(e) => setId(e.target.value)}>
                {results.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o[locale]}
                  </option>
                ))}
              </Select>
            )}
          </Field>
          <section className="w9-panel obj-info">
            <div className="w9-row">
              <Icon size={18} />
              {family[locale]}
              <Badge tone="muted">{zh ? kinds[selected.kind] : selected.kind}</Badge>
            </div>
            <h2 tabIndex={-1} ref={details} className="w9-title">
              {selected[locale]}
            </h2>
            <code>{selected.id}</code>
            <dl>
              <dt>{zh ? '显示标识' : 'Display identity'}</dt>
              <dd>{zh ? fields[selected.id][0] : selected.identity}</dd>
              <dt>{zh ? '摘要字段' : 'Summary fields'}</dt>
              <dd>{zh ? fields[selected.id][1] : selected.summary}</dd>
              <dt>{zh ? '可选操作（需确认权限）' : 'Possible actions · check permissions'}</dt>
              <dd>{selected.actions.map((action) => (zh ? actions[action] : action)).join(' · ')}</dd>
              <dt>{zh ? '状态维度' : 'State dimensions'}</dt>
              <dd>
                {selected.dimensions.map((d) => model.dimensions[d as Axis][locale]).join(' · ') ||
                  (zh ? '无独立状态' : 'No independent state')}
              </dd>
              <dt>{zh ? '研究依据' : 'Evidence'}</dt>
              <dd>
                {selected.source === 'direction'
                  ? zh
                    ? '候选 · 产品方向'
                    : 'Candidate · product direction'
                  : `AppOS · ${selected.source}`}
              </dd>
            </dl>
            <h3>{zh ? '关联对象' : 'Related objects'}</h3>
            <small>
              {zh
                ? '箭头从来源指向目标，数量指每个来源可关联的目标数。切换对象会清空筛选。'
                : 'Arrows point to the target. Counts are per source. Following a link clears filters.'}
            </small>
            <ul>
              {model.relations
                .filter((r) => r.from === selected.id || r.to === selected.id)
                .map((r) => {
                  const outgoing = r.from === selected.id
                  const other = outgoing ? r.to : r.from
                  const verb = zh ? verbs[r.verb] : r.verb
                  const count =
                    r.count === '0..*'
                      ? zh
                        ? '零或多个'
                        : 'Zero or more'
                      : r.count === '0..1'
                        ? zh
                          ? '零或一个'
                          : 'Zero or one'
                        : zh
                          ? '一个'
                          : 'One'
                  return (
                    <li key={[r.from, r.verb, r.to].join(':')}>
                      <span aria-hidden>
                        {outgoing ? '→' : '←'} {verb}
                      </span>
                      <span className="obj-spoken">
                        {byId.get(r.from)![locale]} {verb} {byId.get(r.to)![locale]}.
                      </span>
                      <button type="button" onClick={() => visit(other)}>
                        {byId.get(other)![locale]}
                      </button>
                      <small>{count}</small>
                    </li>
                  )
                })}
            </ul>
          </section>
        </div>
      ) : (
        <Button
          variant="outline"
          onClick={() => {
            setQuery('')
            setFilter('')
            search.current?.focus()
          }}
        >
          {zh ? '清空筛选' : 'Clear filters'}
        </Button>
      )}
      <div className="w9-row">
        <a href="/object-catalog.json" download>
          {zh ? '下载对象目录' : 'Download object catalog'} (JSON)
        </a>
        <a href="/product/objects/views/">{zh ? '比较对象视图' : 'Compare views'} →</a>
      </div>
    </>
  )
}

const servers = [
  { id: 'srv-17', scope: 'production', name: 'db-02', region: 'eu-west-1' },
  { id: 'srv-24', scope: 'staging', name: 'db-02', region: 'us-east-1' },
]
function Views({ zh }: Props) {
  const [id, choose] = useState(servers[0].id)
  const item = servers.find((s) => s.id === id)!
  const identity = `${item.name} · ${item.scope}`
  return (
    <>
      <p>
        {zh
          ? '两个工作空间都有名为 db-02 的服务器。切换选择，对照列表、卡片与详情。'
          : 'Two workspaces have a server called db-02. Change the selection and compare the list, card and detail.'}
      </p>
      <Field label={zh ? '选择服务器' : 'Select server'}>
        {(props) => (
          <Select {...props} value={id} onChange={(e) => choose(e.target.value)}>
            {servers.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} · {s.scope} · {s.id}
              </option>
            ))}
          </Select>
        )}
      </Field>
      <div className="obj-flow" role="status">
        <Table
          label={zh ? '服务器列表' : 'Server list'}
          columns={zh ? ['服务器', '标识符', '区域'] : ['Server', 'ID', 'Region']}
          rows={[[identity, item.id, item.region]]}
        />
        <div className="w9-grid">
          <article className="w9-panel">
            <div className="w9-row">
              <Server size={18} />
              <strong>{identity}</strong>
            </div>
            <p>
              <code>{item.id}</code> · {item.region}
            </p>
          </article>
          <section className="w9-panel">
            <h2 className="w9-title">{zh ? '服务器详情' : 'Server details'}</h2>
            <p>{identity}</p>
            <code>{item.id}</code>
            <p>
              {zh ? '区域' : 'Region'} · {item.region}
            </p>
          </section>
        </div>
      </div>
      <a href="/product/objects/relations/">{zh ? '查看对象关系' : 'Explore relationships'} →</a>
    </>
  )
}

function Relations({ zh }: Props) {
  const [hosted, setHosted] = useState(false)
  const [server, setServer] = useState('web-01')
  const [account, setAccount] = useState('team-east')
  const target = hosted ? account : server
  return (
    <>
      <h2 className="w9-title">Atlas · {zh ? '示例 AI 应用' : 'Sample AI application'}</h2>
      <div className="w9-grid">
        <Field label={zh ? '托管方式' : 'Hosting model'}>
          {(props) => (
            <Select
              {...props}
              value={hosted ? 'saas' : 'self'}
              onChange={(e) => setHosted(e.target.value === 'saas')}
            >
              <option value="self">{zh ? '自托管' : 'Self-hosted'}</option>
              <option value="saas">SaaS</option>
            </Select>
          )}
        </Field>
        <Field label={hosted ? (zh ? '平台账号' : 'Platform account') : zh ? '服务器' : 'Server'}>
          {(props) => (
            <Select
              {...props}
              value={target}
              onChange={(e) => (hosted ? setAccount : setServer)(e.target.value)}
            >
              {(hosted ? ['team-east', 'team-west'] : ['web-01', 'web-02']).map((x) => (
                <option key={x}>{x}</option>
              ))}
            </Select>
          )}
        </Field>
      </div>
      <section className="w9-panel" role="status">
        <h3>
          {hosted ? (zh ? '连接账号' : 'Connect an account') : zh ? '部署实例' : 'Deploy an instance'}
        </h3>
        <p>
          {hosted
            ? zh
              ? `Atlas 使用 ${account}。应用由提供商运行，无需选择服务器。`
              : `Atlas uses ${account}. The provider operates the app. No customer server is required.`
            : zh
              ? `Atlas 运行于 ${server}，依赖向量数据库 vectors。`
              : `Atlas runs on ${server} and depends on the vectors database.`}
        </p>
        <strong>{zh ? '反向查看影响范围' : 'Reverse lookup'}</strong>
        <p>
          {target} → Atlas ·{' '}
          {hosted
            ? zh
              ? '解除连接仅移除关联。'
              : 'Disconnecting removes the link only.'
            : zh
              ? '维护服务器前，检查依赖该主机的应用。'
              : 'Review dependent apps before maintaining this host.'}
        </p>
      </section>
      <a href="/product/objects/states/">{zh ? '查看独立状态' : 'Explore independent states'} →</a>
    </>
  )
}

function States({ zh }: Props) {
  const [connected, setConnected] = useState(true)
  const [retried, retry] = useState(false)
  const reset = useRef<HTMLButtonElement>(null)
  return (
    <>
      <p>
        {zh
          ? '版本 18 的健康检查失败。版本 17 仍在运行。试着断开观测连接或模拟重试。'
          : 'Release 18 failed its health check. Release 17 is still running. Disconnect the observer or simulate a retry.'}
      </p>
      <div className="w9-row">
        <Button variant="outline" onClick={() => setConnected(!connected)}>
          {connected
            ? zh
              ? '断开观测连接'
              : 'Disconnect observer'
            : zh
              ? '重新连接'
              : 'Reconnect observer'}
        </Button>
        <Button
          disabled={!connected || retried}
          onClick={() => {
            retry(true)
            reset.current?.focus()
          }}
        >
          {zh ? '模拟重试' : 'Simulate retry'}
        </Button>
        <Button
          ref={reset}
          variant="ghost"
          onClick={() => {
            retry(false)
            setConnected(true)
          }}
        >
          {zh ? '重置' : 'Reset'}
        </Button>
      </div>
      {!connected && !retried && <p>{zh ? '重新连接后才能重试。' : 'Reconnect before retrying.'}</p>}
      {retried && (
        <p>
          {zh
            ? '重试已成功。等待确认激活版本。'
            : 'Retry succeeded. Awaiting confirmation of release activation.'}
        </p>
      )}
      <div role="status" className="obj-flow">
        <div className="w9-grid">
          <section className="w9-panel obj-flow">
            <strong>orders · PostgreSQL 17</strong>
            <Fact axis="runtime" value="Running" zh={zh} />
            <Fact axis="health" value="Healthy" zh={zh} />
            <small>
              {connected
                ? zh
                  ? '已观测'
                  : 'Observed'
                : zh
                  ? '已过期 · 上次观测'
                  : 'Stale · last observation'}{' '}
              · 09:42 UTC
            </small>
          </section>
          <section className="w9-panel obj-flow">
            <strong>db-02</strong>
            <Fact axis="connectivity" value={connected ? 'Connected' : 'Disconnected'} zh={zh} />
            <small>{zh ? '示例观测连接' : 'Sample observation link'}</small>
          </section>
        </div>
        <section className="w9-panel obj-flow">
          <strong>deploy-42 · {zh ? '更新到' : 'Update to'} 18</strong>
          <div>
            09:41 UTC · #1 · {zh ? '健康检查' : 'Health check'}
            <Fact axis="operation" value="Failed" zh={zh} />
          </div>
          {retried && (
            <div>
              09:45 UTC · #2 · {zh ? '健康检查' : 'Health check'}
              <Fact axis="operation" value="Succeeded" zh={zh} />
            </div>
          )}
        </section>
      </div>
      <Table
        label={zh ? '状态词汇' : 'State vocabulary'}
        columns={zh ? ['维度', '可用值'] : ['Dimension', 'Allowed values']}
        rows={Object.values(model.dimensions).map((axis) => [
          axis[zh ? 'zh' : 'en'],
          axis.values.map((v) => (zh ? model.states[v as keyof typeof model.states].zh : v)).join(' · '),
        ])}
      />
    </>
  )
}

function Gaps({ zh }: Props) {
  return (
    <>
      <p>
        {zh
          ? 'AppOS 提供任务证据。以下组件已在 WDS 工作区实现，按原评估优先级排列。使用前请核对安装版本。'
          : 'AppOS supplies task evidence. The workspace now implements the following controls, grouped by original review priority. Check your installed version.'}
      </p>
      <a href={`https://github.com/Websoft9/AppOS/tree/${model.reference.revision}/web/src`}>
        AppOS · {model.reference.revision.slice(0, 7)} ↗
      </a>
      <h2 className="w9-title">{zh ? '现有组件' : 'Available controls'}</h2>
      <p>
        {controls.available
          .filter((c) => c.package === '@websoft9/ui')
          .map((c) => c.name)
          .join(' · ')}
      </p>
      <h2 className="w9-title">{zh ? '已实现的候选组件' : 'Implemented candidates'}</h2>
      {['P0', 'P1', 'P2', ''].map((priority) => (
        <details key={priority} className="w9-panel" open={priority === 'P0'}>
          <summary>{priority || (zh ? '待排序' : 'Unranked')}</summary>
          <dl>
            {controls.available
              .filter((c) => c.when && (c.priority ?? '') === priority)
              .map((c) => (
                <div key={c.name}>
                  <dt>
                    <a href={docUrl(c.name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase())}>
                      {c.name}
                    </a>
                  </dt>
                  <dd>{zh ? candidates[c.name] : c.when}</dd>
                </div>
              ))}
          </dl>
        </details>
      ))}
      <a href="/component-catalog.json" download>
        {zh ? '下载组件目录' : 'Download component catalog'} (JSON)
      </a>
    </>
  )
}

export function ObjectGuide({ page, zh }: { page: string; zh: boolean }) {
  const examples: Record<string, typeof Catalog> = {
    'object-catalog': Catalog,
    'object-views': Views,
    'object-relations': Relations,
    'object-states': States,
    'object-gaps': Gaps,
  }
  const Example = examples[page]
  return (
    <div className="obj-flow obj-guide" data-w9="product">
      <Example zh={zh} />
    </div>
  )
}
