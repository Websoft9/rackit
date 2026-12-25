import { useEffect, useRef, useState } from 'react'
import {
  Activity,
  ArrowUpRight,
  Boxes,
  CircleCheck,
  CirclePause,
  CircleX,
  Plus,
  Search,
  Server,
  Store,
  X,
} from 'lucide-react'
import { Alert, Button, ConfirmDialog, Field, Input, Select, Table } from '@websoft9/ui'
import { LogViewer, ResourceUsage } from '@websoft9/components'
import {
  AppIcon,
  names,
  Status,
  templates,
  Wordmark,
  type AppName,
  type PageProps,
  type State,
} from './Shared'
import shared from '../../.content/shared.json'
import { StateFact } from '../StateFact'

const { terms } = shared

const hosts = ['web-01', 'db-02', 'tools-03']
type Instance = {
  id: string
  name: AppName
  host: string
  state: State
  cpu: number | null
  lastUpdate?: { version: string; time: string; result: 'Failed' | 'Succeeded' }
  time: string
}
const initial: Instance[] = [
  { id: 'blog', name: 'WordPress', host: hosts[0], state: 'Running', cpu: 12, time: '09:48' },
  {
    id: 'orders',
    name: 'PostgreSQL',
    host: hosts[1],
    state: 'Running',
    cpu: 32,
    time: '09:42',
    lastUpdate: { version: '18', time: '09:41', result: 'Failed' },
  },
  { id: 'files', name: 'Nextcloud', host: hosts[0], state: 'Failed', cpu: null, time: '09:37' },
  { id: 'cache', name: 'Redis', host: hosts[1], state: 'Running', cpu: 0, time: '09:20' },
  { id: 'source', name: 'GitLab', host: hosts[2], state: 'Stopped', cpu: null, time: '08:55' },
  { id: 'workflows', name: 'n8n', host: hosts[2], state: 'Running', cpu: 8, time: '08:32' },
]
const filters = ['All', 'Running', 'Stopped', 'Failed'] as const
const symbols = [Boxes, CircleCheck, CirclePause, CircleX]
const clock = () => new Date().toISOString().slice(11, 19)

export function Applications({ t, zh }: PageProps & { zh: boolean }) {
  const [rows, setRows] = useState(initial)
  const [events, record] = useState<(Instance & { deleted?: boolean })[]>(initial)
  const [view, setView] = useState('apps')
  const [query, search] = useState('')
  const [filter, filterBy] = useState<(typeof filters)[number]>('All')
  const [host, chooseHost] = useState('')
  const [selected, select] = useState('')
  const [deploying, form] = useState(false)
  const [name, pick] = useState<AppName>(names[0])
  const [server, setServer] = useState(hosts[0])
  const [id, rename] = useState('')
  const [error, invalid] = useState(false)
  const [removed, remove] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const detail = useRef<HTMLHeadingElement>(null)
  const deploy = useRef<HTMLButtonElement>(null)
  const actions = useRef(new Map<string, HTMLButtonElement>())
  const timers = useRef(new Set<number>())
  const active = rows.find((row) => row.id === selected)
  const matches = rows.filter(
    (row) =>
      (!host || host === row.host) &&
      (filter === 'All' || row.state === filter) &&
      [row.name, row.id, row.host].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  )
  const tabs = [
    ['apps', t('Applications', '应用'), Boxes],
    ['servers', t('Servers', '服务器'), Server],
    ['events', t('Activity', '活动记录'), Activity],
  ] as const
  function reset() {
    search('')
    filterBy('All')
    chooseHost('')
  }
  function openForm(app: AppName) {
    pick(app)
    rename('')
    invalid(false)
    form(true)
    select('')
    remove('')
    setServer(host || hosts[0])
  }
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('app')
    const app = names.find((n) => n === requested)
    if (app) openForm(app)
    const pending = timers.current
    return () => pending.forEach((timer) => window.clearTimeout(timer))
  }, [])
  useEffect(() => {
    if (deploying) input.current?.focus()
    else if (selected) detail.current?.focus()
  }, [deploying, selected])
  function update(item: Instance, state: State) {
    const next = { ...item, state, cpu: state === 'Running' ? 8 : null, time: clock() }
    setRows((list) => [next, ...list.filter((row) => row.id !== item.id)])
    record((list) => [next, ...list])
    remove('')
    if (state === 'Deploying') {
      const timer = window.setTimeout(() => {
        timers.current.delete(timer)
        update(next, 'Running')
      }, 1500)
      timers.current.add(timer)
    }
  }
  function close() {
    const target = actions.current.get(selected) ?? deploy.current
    form(false)
    select('')
    target?.focus()
  }
  function changeView(key: string) {
    setView(key)
    select('')
    form(false)
    remove('')
    reset()
    requestAnimationFrame(() => heading.current?.focus())
  }
  const failed = t('Health check failed', '健康检查失败')
  const status = (row: Instance) => (
    <div className="ref-status">
      <Status state={row.state} t={t} />
      {row.state === 'Failed' && (
        <small>
          {failed} · {row.time} UTC
        </small>
      )}
    </div>
  )
  const identity = (row: Instance) => (
    <div className="ref-identity">
      <AppIcon name={row.name} />
      <div>
        <strong>{row.name}</strong>
        <small>
          {row.id} · v{templates[row.name].version}
        </small>
      </div>
    </div>
  )
  const meter = (row: Instance) =>
    row.cpu === null ? (
      <span>CPU · {t('Unknown', '未知')}</span>
    ) : (
      <ResourceUsage label="CPU" value={row.cpu} />
    )
  const manage = (row: Instance) => (
    <Button
      variant="outline"
      ref={(node) => {
        if (node) actions.current.set(row.id, node)
        else actions.current.delete(row.id)
      }}
      aria-label={`${t('Manage', '管理')} ${row.name} · ${row.id}`}
      onClick={() => {
        form(false)
        select(row.id)
        remove('')
        detail.current?.focus()
      }}
    >
      {t('Manage', '管理')}
    </Button>
  )
  return (
    <div className="ref-console" data-w9="product">
      <div className="ref-rail">
        <Wordmark />
        <nav aria-label={t('Workspace', '工作区')}>
          {tabs.map(([key, label, Icon]) => (
            <Button
              variant="ghost"
              key={key}
              aria-current={key === view ? 'page' : undefined}
              onClick={() => changeView(key)}
            >
              <Icon size={18} />
              {label}
            </Button>
          ))}
        </nav>
        <a href="/landing/#catalog">
          <Store size={18} />
          {t('App catalog', '应用目录')}
          <ArrowUpRight size={15} />
        </a>
      </div>
      <main className="ref-work">
        <div className="ref-heading">
          <div>
            <small>{t('Demo workspace / Cloud', '演示工作区 / 云资源')}</small>
            <h1 ref={heading} tabIndex={-1}>
              {tabs.find((tab) => tab[0] === view)?.[1]}
            </h1>
          </div>
          {view === 'apps' && (
            <Button ref={deploy} onClick={() => openForm(names[0])}>
              <Plus size={17} />
              {t('Deploy app', '部署应用')}
            </Button>
          )}
        </div>
        {view === 'servers' ? (
          <div className="w9-grid">
            {hosts.map((h) => (
              <section className="w9-panel ref-flow" key={h}>
                <Server />
                <h2 className="w9-title">{h}</h2>
                <Button
                  variant="outline"
                  aria-label={`${t('View apps', '查看应用')} · ${h}`}
                  onClick={() => {
                    changeView('apps')
                    chooseHost(h)
                  }}
                >
                  {t('View apps', '查看应用')} ({rows.filter((r) => r.host === h).length})
                </Button>
              </section>
            ))}
          </div>
        ) : view === 'events' ? (
          <section className="w9-panel">
            <Table
              label={t('Activity', '活动记录')}
              columns={[t('App', '应用'), t('Status', '状态'), 'UTC']}
              rows={events.map((e) => [
                identity(e),
                e.deleted ? t('Deleted', '已删除') : status(e),
                e.time,
              ])}
            />
          </section>
        ) : (
          <>
            <div className="ref-metrics">
              {filters.map((key, i) => {
                const Icon = symbols[i]
                return (
                  <button
                    key={key}
                    aria-pressed={filter === key}
                    onClick={() => {
                      filterBy(key)
                      select('')
                    }}
                  >
                    <Icon size={18} />
                    {key === 'All' ? t('All apps', '全部应用') : t(key, terms[key])}
                    <strong>{rows.filter((r) => key === 'All' || r.state === key).length}</strong>
                  </button>
                )
              })}
            </div>
            {removed && <Alert title={t(`Deleted ${removed}`, `已删除 ${removed}`)} tone="success" />}
            {deploying && (
              <form
                className="w9-panel ref-flow"
                noValidate
                onSubmit={(e) => {
                  e.preventDefault()
                  if (!/^[a-z][a-z0-9-]{0,29}$/.test(id) || rows.some((r) => r.id === id)) {
                    invalid(true)
                    input.current?.focus()
                    return
                  }
                  reset()
                  form(false)
                  select(id)
                  update(
                    { name, id, host: server, state: 'Deploying', cpu: null, time: clock() },
                    'Deploying',
                  )
                }}
              >
                <h2 className="w9-title">{t('Configure deployment', '配置部署')}</h2>
                <div className="w9-grid">
                  <Field label={t('App', '应用')}>
                    {(props) => (
                      <Select {...props} value={name} onChange={(e) => pick(e.target.value as AppName)}>
                        {names.map((n) => (
                          <option key={n} value={n}>
                            {n} {templates[n].version}
                          </option>
                        ))}
                      </Select>
                    )}
                  </Field>
                  <Field
                    label={t('Instance name', '实例名称')}
                    required
                    hint={t(
                      'Start with a lowercase letter. Use up to 30 lowercase letters, numbers or hyphens.',
                      '以小写字母开头，最多 30 个小写字母、数字或连字符。',
                    )}
                    error={
                      error
                        ? t('Enter a valid, unused name.', '请输入符合规则且未使用的名称。')
                        : undefined
                    }
                  >
                    {(props) => (
                      <Input
                        {...props}
                        ref={input}
                        value={id}
                        placeholder="my-app"
                        onChange={(e) => {
                          rename(e.target.value)
                          invalid(false)
                        }}
                      />
                    )}
                  </Field>
                  <Field label={t('Server', '服务器')}>
                    {(props) => (
                      <Select {...props} value={server} onChange={(e) => setServer(e.target.value)}>
                        {hosts.map((h) => (
                          <option key={h}>{h}</option>
                        ))}
                      </Select>
                    )}
                  </Field>
                </div>
                <div className="w9-row">
                  <Button type="submit">{t('Simulate deployment', '模拟部署')}</Button>
                  <Button variant="outline" onClick={close}>
                    {t('Cancel', '取消')}
                  </Button>
                </div>
              </form>
            )}
            {active && (
              <section className="w9-panel ref-flow">
                <div className="ref-heading">
                  <h2 className="w9-title" ref={detail} tabIndex={-1}>
                    {active.name} · {active.id}
                  </h2>
                  <Button variant="ghost" aria-label={t('Close details', '关闭详情')} onClick={close}>
                    <X size={18} />
                  </Button>
                </div>
                <div className="w9-row" role="status">
                  <StateFact axis="runtime" value={active.state} zh={zh} />
                  {(active.state === 'Failed' || active.state === 'Deploying') && (
                    <StateFact
                      axis="operation"
                      value={active.state === 'Failed' ? 'Failed' : 'In progress'}
                      zh={zh}
                    />
                  )}
                  <code>{active.host}</code>
                  {meter(active)}
                </div>
                {active.lastUpdate && (
                  <div className="w9-panel ref-flow">
                    <strong>
                      {t('Last update', '上次更新')} · {active.lastUpdate.version}
                    </strong>
                    <StateFact axis="operation" value={active.lastUpdate.result} zh={zh} />
                    {active.lastUpdate.result === 'Failed' && (
                      <p>
                        {failed} · {active.lastUpdate.time} UTC ·{' '}
                        {t(
                          `Check the logs before retrying. Release ${templates[active.name].version} is still active.`,
                          `重试前请检查日志。当前使用的版本仍为 ${templates[active.name].version}。`,
                        )}
                      </p>
                    )}
                  </div>
                )}
                {active.state === 'Failed' && (
                  <Alert
                    tone="warning"
                    title={t('The app did not respond in time.', '应用未及时响应。')}
                  >
                    {t(
                      'The server is available. Retry with the same settings.',
                      '服务器可用，请使用原有配置重试。',
                    )}
                  </Alert>
                )}
                <LogViewer
                  lines={[
                    ...(active.lastUpdate?.result === 'Failed'
                      ? [
                          `${active.lastUpdate.time} UTC · ${active.id} · ${active.lastUpdate.version} · ${failed}`,
                        ]
                      : []),
                    `${active.time} UTC · ${active.host} · ${active.id} · ${active.state === 'Failed' ? failed : t(active.state, terms[active.state])}`,
                  ]}
                />
                {active.state !== 'Deploying' && (
                  <div className="w9-row">
                    <Button
                      onClick={() => {
                        reset()
                        detail.current?.focus()
                        update(active, active.state === 'Running' ? 'Stopped' : 'Deploying')
                      }}
                    >
                      {active.state === 'Running'
                        ? t('Stop app', '停止应用')
                        : active.state === 'Failed'
                          ? t('Retry deployment', '重试部署')
                          : t('Start app', '启动应用')}
                    </Button>
                    <ConfirmDialog
                      title={t(
                        `Delete ${active.name} · ${active.id}?`,
                        `删除 ${active.name} · ${active.id}？`,
                      )}
                      description={t(
                        'This removes this instance and its sample data from the demo. Other apps and the server stay intact.',
                        '此操作将移除该实例及其示例数据，不影响其他应用和服务器。',
                      )}
                      trigger={<Button variant="danger">{t('Delete app', '删除应用')}</Button>}
                      cancelLabel={t('Cancel', '取消')}
                      confirmLabel={t('Delete app', '删除应用')}
                      onConfirm={() => {
                        const index = matches.findIndex((r) => r.id === active.id)
                        const next = matches[index + 1] ?? matches[index - 1]
                        setRows((list) => list.filter((r) => r.id !== active.id))
                        record((list) => [{ ...active, time: clock(), deleted: true }, ...list])
                        select('')
                        remove(active.id)
                        requestAnimationFrame(() =>
                          (actions.current.get(next?.id) ?? deploy.current)?.focus(),
                        )
                      }}
                    />
                  </div>
                )}
              </section>
            )}
            <section className="ref-list w9-panel">
              <div className="ref-filters">
                <label>
                  <Search size={16} />
                  <Input
                    type="search"
                    aria-label={t('Search apps', '搜索应用')}
                    placeholder={t('Search apps or instances', '搜索应用或实例')}
                    value={query}
                    onChange={(e) => {
                      search(e.target.value)
                      select('')
                    }}
                  />
                </label>
                <Select
                  aria-label={t('Filter by server', '按服务器筛选')}
                  value={host}
                  onChange={(e) => {
                    chooseHost(e.target.value)
                    select('')
                  }}
                >
                  <option value="">{t('All servers', '全部服务器')}</option>
                  {hosts.map((h) => (
                    <option key={h}>{h}</option>
                  ))}
                </Select>
              </div>
              {matches.length ? (
                <Table
                  label={t('Applications', '应用')}
                  columns={[
                    t('Application', '应用'),
                    t('Server', '服务器'),
                    t('Status', '状态'),
                    'CPU',
                    t('Actions', '操作'),
                  ]}
                  rows={matches.map((row) => [
                    identity(row),
                    row.host,
                    status(row),
                    meter(row),
                    manage(row),
                  ])}
                />
              ) : (
                <div className="ref-empty" role="status">
                  <p>
                    {rows.length
                      ? t('No matching applications', '没有匹配的应用')
                      : t('No applications yet', '尚无应用')}
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      if (rows.length) {
                        reset()
                        heading.current?.focus()
                      } else openForm(names[0])
                    }}
                  >
                    {rows.length
                      ? t('Clear filters', '清除筛选')
                      : t('Deploy your first app', '部署首个应用')}
                  </Button>
                </div>
              )}
              <div className="ref-count" role="status">
                {t(
                  `${matches.length} of ${rows.length} applications`,
                  `${matches.length} / ${rows.length} 个应用`,
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  )
}
