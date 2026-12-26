'use client'
import { docUrl } from './navigation'
import { useEffect, useRef, useState } from 'react'
import { Activity, Ellipsis, Server } from 'lucide-react'
import {
  Accordion,
  Alert,
  Breadcrumb,
  Button,
  Chart,
  Checkbox,
  CodeEditor,
  Collapsible,
  Combobox,
  ConfirmDialog,
  DataTable,
  DatePicker,
  DropdownMenu,
  Field,
  Input,
  Pagination,
  Popover,
  ScrollArea,
  Select,
  Separator,
  Sheet,
  Skeleton,
  Switch,
  TerminalEmulator,
  Tooltip,
  VirtualList,
} from '@websoft9/ui'
import {
  ObjectIdentity,
  ObjectPicker,
  OperationTimeline,
  StatusIndicator,
  TimeRangeSelector,
} from '@websoft9/components'
import patternCatalog from '../../../docs/product/patterns/pattern-catalog.json'
import componentCatalog from '../../../docs/product/components/component-catalog.json'
import translations from '../../../docs/product/objects/objects.zh.json'
import './patterns.css'

type Copy = (en: string, zh: string) => string
type Props = { t: Copy; zh: boolean; locale: string; focus?: string }
const { patterns, examples: usage } = patternCatalog
const { available } = componentCatalog
const records = ['web-01', 'db-02', 'worker-03', 'edge-04', 'dev-05', 'cache-06'].map((name, i) => ({
  id: `srv-${i + 1}`,
  name,
  region: i % 2 ? 'eu-west-1' : 'us-east-1',
  cpu: [12, 32, 0, 7, 21, 15][i],
}))
const regions = [
  { id: 'east', label: 'us-east-1' },
  { id: 'west', label: 'eu-west-1' },
]
const initialConfig = '{\n  "version": "18",\n  "replicas": 2\n}'
const sampleLogs = Array.from({ length: 500 }, (_, i) => ({
  id: String(i + 1),
  text: `#${i + 1} · web-01 · HTTP ${i % 17 === 0 ? 503 : 200}`,
}))
const points = [0, 12, null, 34, 18, 22, 0, null, 12, 24].map((value, i) => ({
  label: `2026-05-${String(i + 1).padStart(2, '0')}`,
  value,
}))

function useSimulation() {
  const [busy, setBusy] = useState(false)
  const timer = useRef<number | null>(null)
  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    },
    [],
  )
  return {
    busy,
    run: (done: () => void) => {
      if (timer.current !== null) return
      setBusy(true)
      timer.current = window.setTimeout(() => {
        timer.current = null
        setBusy(false)
        done()
      }, 850)
    },
  }
}

function Collection({ t }: Props) {
  const [query, search] = useState('')
  const [page, go] = useState(1)
  const [selection, select] = useState<string[]>([])
  const [error, fail] = useState(false)
  const [review, show] = useState(false)
  const { busy, run } = useSimulation()
  const rows = records.filter((row) =>
    [row.name, row.region].join(' ').includes(query.trim().toLowerCase()),
  )
  const refresh = () => run(() => fail(false))
  return (
    <>
      <div className="w9-row">
        <Input
          type="search"
          value={query}
          aria-label={t('Search servers', '搜索服务器')}
          placeholder={t('Name or region', '名称或区域')}
          onChange={(e) => {
            search(e.target.value)
            go(1)
          }}
        />
        <Tooltip content={t('Keep filters and selected IDs', '保留筛选条件和选中项')}>
          <Button variant="outline" disabled={busy} onClick={refresh}>
            {t('Refresh', '刷新')}
          </Button>
        </Tooltip>
        <DropdownMenu
          label={t('List actions', '列表操作')}
          trigger={
            <Button variant="outline" aria-label={t('More actions', '更多操作')}>
              <Ellipsis size={16} />
            </Button>
          }
          items={[
            {
              id: 'clear',
              label: t('Clear selection', '清空选择'),
              disabled: !selection.length,
              onSelect: () => {
                select([])
                show(false)
              },
            },
            {
              id: 'error',
              label: t('Simulate load error', '模拟加载失败'),
              disabled: busy,
              onSelect: () => fail(true),
            },
          ]}
        />
      </div>
      {busy ? (
        <Skeleton label={t('Refreshing servers', '正在刷新服务器')} />
      ) : error ? (
        <Alert tone="danger" title={t('Server list unavailable', '服务器列表不可用')}>
          <Button onClick={refresh}>{t('Retry', '重试')}</Button>
        </Alert>
      ) : (
        <>
          <DataTable
            label={t('Servers', '服务器')}
            rows={rows}
            page={page}
            pageSize={3}
            columns={[
              { id: 'name', label: t('Server', '服务器'), value: (r) => r.name },
              { id: 'region', label: t('Region', '区域'), value: (r) => r.region },
              { id: 'cpu', label: 'CPU', value: (r) => r.cpu, render: (r) => `${r.cpu}%` },
            ]}
            selected={selection}
            onSelectionChange={select}
            selectionLabel={t('Select', '选择')}
            rowLabel={(row) => row.name}
            empty={t(
              'No matches. Clear the search to see all servers.',
              '没有匹配项。清空搜索以查看全部服务器。',
            )}
          />
          <Pagination
            page={page}
            pages={Math.ceil(rows.length / 3)}
            onChange={go}
            previous={t('Previous', '上一页')}
            next={t('Next', '下一页')}
            label={t('Server pages', '服务器分页')}
          />
        </>
      )}
      <Button
        variant="outline"
        disabled={!selection.length}
        onClick={() => show(!review)}
        aria-expanded={review && selection.length > 0}
      >
        {t('Review selection', '检查已选项')} ({selection.length})
      </Button>
      {review && selection.length > 0 && (
        <div className="w9-panel" role="status">
          {records
            .filter((row) => selection.includes(row.id))
            .map((row) => (
              <ObjectIdentity key={row.id} name={row.name} scope={row.region} identifier={row.id} />
            ))}
        </div>
      )}
    </>
  )
}

function Detail({ t, focus, zh }: Props) {
  const [open, setOpen] = useState(false)
  const [label, save] = useState('Primary database')
  const [draft, edit] = useState(label)
  return (
    <>
      <Breadcrumb
        label={t('Resource path', '资源路径')}
        items={[
          {
            label: t('Servers', '服务器'),
            href: '/product/patterns/resource-collection/',
          },
          { label: 'db-02' },
        ]}
      />
      <div className="w9-row">
        <ObjectIdentity icon={<Server />} name="db-02" scope="production" identifier="srv-17" />
        <Separator vertical decorative />
        <span>{label}</span>
      </div>
      <Sheet
        title={t('Edit db-02', '编辑 db-02')}
        closeLabel={t('Close', '关闭')}
        trigger={<Button>{t('Edit label', '编辑标签')}</Button>}
        open={open}
        onOpenChange={(next) => {
          edit(label)
          setOpen(next)
        }}
      >
        <form
          className="w9-flow"
          onSubmit={(e) => {
            e.preventDefault()
            if (draft.trim()) {
              save(draft.trim())
              setOpen(false)
            }
          }}
        >
          <Field label={t('Label', '标签')} required>
            {(p) => <Input {...p} value={draft} onChange={(e) => edit(e.target.value)} />}
          </Field>
          <div className="w9-row">
            <Button type="submit" disabled={!draft.trim()}>
              {t('Save', '保存')}
            </Button>
            <Button variant="outline" onClick={() => setOpen(false)}>
              {t('Cancel', '取消')}
            </Button>
          </div>
        </form>
      </Sheet>
      <Separator />
      <Accordion
        defaultValue={focus === 'ScrollArea' ? 'events' : 'apps'}
        items={[
          {
            id: 'apps',
            label: t('Dependent apps', '依赖此主机的应用'),
            content: <ObjectIdentity name="PostgreSQL" scope="production" identifier="orders" />,
          },
          {
            id: 'events',
            label: t('Activity history', '活动记录'),
            content: (
              <ScrollArea height={130} label={t('Recent checks', '最近检查')}>
                {Array.from({ length: 20 }, (_, i) => (
                  <div key={i}>
                    09:{59 - i} UTC · db-02 · {t('Checked', '已检查')}
                  </div>
                ))}
              </ScrollArea>
            ),
          },
        ]}
      />
    </>
  )
}

function Creation({ t, locale, focus }: Props) {
  const [name, setName] = useState('web-01')
  const [region, setRegion] = useState<string | null>('west')
  const [date, setDate] = useState<string | null>('2026-05-14')
  const [invalid, setInvalid] = useState(false)
  const [saved, save] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  if (saved)
    return (
      <>
        <Alert tone="success" title={t('Sample server created', '已创建示例服务器')}>
          {name} · {regions.find((r) => r.id === region)?.label} · {date}
        </Alert>
        <Button
          autoFocus
          onClick={() => {
            save(false)
            requestAnimationFrame(() => input.current?.focus())
          }}
        >
          {t('Edit example', '编辑示例')}
        </Button>
      </>
    )
  return (
    <form
      className="w9-flow"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        if (!name.trim() || records.some((row) => row.name === name.trim())) {
          setInvalid(true)
          input.current?.focus()
          return
        }
        if (region) save(true)
      }}
    >
      <Field
        label={t('Server name', '服务器名称')}
        hint={t('The sample name web-01 is taken.', '示例名称 web-01 已被占用。')}
        error={invalid ? t('Choose an unused name.', '请选择未使用的名称。') : undefined}
        required
      >
        {(p) => (
          <Input
            {...p}
            ref={input}
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setInvalid(false)
            }}
          />
        )}
      </Field>
      <Combobox
        locale={locale}
        label={t('Region', '区域')}
        items={regions}
        value={region}
        onChange={setRegion}
        empty={t('No regions', '没有区域')}
        required
      />
      <Collapsible label={t('Advanced settings', '高级设置')} defaultOpen={focus === 'DatePicker'}>
        <DatePicker
          label={t('Maintenance date', '维护日期')}
          locale={locale}
          value={date}
          onChange={setDate}
        />
      </Collapsible>
      {!region && <span>{t('Select a region to continue.', '请选择区域。')}</span>}
      <Button type="submit" disabled={!region}>
        {t('Create server', '创建服务器')}
      </Button>
    </form>
  )
}

function Selection({ t, locale }: Props) {
  const [saas, hosted] = useState(false)
  const [server, setServer] = useState<string | null>('srv-1')
  const [account, setAccount] = useState<string | null>('acct-1')
  const [extra, add] = useState<{ name: string; id: string; scope: string }[]>([])
  const [open, setOpen] = useState(false)
  const [draft, edit] = useState('')
  const [bound, bind] = useState('')
  const items = saas
    ? [{ id: 'acct-1', scope: 'SaaS', name: 'Atlas' }]
    : [
        ...records.map((r) => ({
          id: r.id,
          name: r.name,
          scope: r.region,
          unavailable: r.cpu === 0 ? t('Reserved', '已预留') : undefined,
        })),
        ...extra,
      ]
  const value = saas ? account : server
  return (
    <>
      <Checkbox
        label={t('Use a SaaS account', '使用 SaaS 账号')}
        checked={saas}
        onChange={(e) => {
          hosted(e.target.checked)
          bind('')
        }}
      />
      <ObjectPicker
        key={`${saas}-${extra.length}`}
        locale={locale}
        label={saas ? t('Platform account', '平台账号') : t('Server', '服务器')}
        items={items}
        value={value}
        onChange={(v) => {
          ;(saas ? setAccount : setServer)(v)
          bind('')
        }}
        empty={t('No matches', '没有匹配项')}
      />
      <div className="w9-row">
        {!saas && (
          <Popover
            title={t('New reference', '新引用')}
            open={open}
            onOpenChange={(v) => {
              setOpen(v)
              edit('')
            }}
            trigger={<Button variant="outline">{t('Add server', '添加服务器')}</Button>}
            closeLabel={t('Cancel', '取消')}
          >
            <form
              className="w9-flow"
              onSubmit={(e) => {
                e.preventDefault()
                if (!draft.trim()) return
                const id = `local-${extra.length + 1}`
                add([...extra, { name: draft.trim(), id, scope: 'local' }])
                setServer(id)
                bind('')
                setOpen(false)
              }}
            >
              <Field label={t('New server name', '新服务器名称')}>
                {(p) => <Input {...p} value={draft} onChange={(e) => edit(e.target.value)} />}
              </Field>
              <Button type="submit" disabled={!draft.trim()}>
                {t('Create and select', '创建并选择')}
              </Button>
            </form>
          </Popover>
        )}
        <Button disabled={!value} onClick={() => bind(items.find((i) => i.id === value)?.name ?? '')}>
          {t('Bind reference', '绑定引用')}
        </Button>
      </div>
      {bound && (
        <p role="status">
          {t('Bound to', '已绑定')} {bound} · {value}
        </p>
      )}
    </>
  )
}

function Connection({ t }: Props) {
  const [enabled, setEnabled] = useState(true)
  const [target, choose] = useState('offline')
  const [at, observed] = useState('')
  const { busy, run } = useSimulation()
  const online = target === 'online'
  return (
    <>
      <label className="w9-row">
        <Switch
          checked={enabled}
          onCheckedChange={setEnabled}
          disabled={busy}
          aria-label={t('Enable connector', '启用连接器')}
        />
        {t('Enable connector', '启用连接器')}
      </label>
      <Field label={t('Sample endpoint', '示例端点')}>
        {(p) => (
          <Select
            {...p}
            value={target}
            disabled={busy}
            onChange={(e) => {
              choose(e.target.value)
              observed('')
            }}
          >
            <option value="offline">archive.example.invalid</option>
            <option value="online">demo.example.invalid</option>
          </Select>
        )}
      </Field>
      <div role="status" className="w9-flow">
        <StatusIndicator
          axis={t('Configuration', '配置')}
          label={enabled ? t('Enabled', '已启用') : t('Disabled', '已禁用')}
          tone={enabled ? 'success' : 'muted'}
        />
        <StatusIndicator
          axis={t('Connectivity', '连接状态')}
          label={
            busy
              ? t('Testing…', '测试中……')
              : !at
                ? t('Unknown', '未知')
                : online
                  ? t('Connected', '已连接')
                  : t('Disconnected', '已断开')
          }
          tone={busy || !at ? 'muted' : online ? 'success' : 'warning'}
          observation={at && !busy ? { dateTime: at, label: `${at.slice(11, 19)} UTC` } : undefined}
        />
      </div>
      {at && !online && !busy && (
        <Alert tone="warning" title={t('No response from archive', '归档端点无响应')}>
          {t('Select the demo endpoint and test again.', '请选择 demo 端点并重试。')}
        </Alert>
      )}
      <Button disabled={busy} onClick={() => run(() => observed(new Date().toISOString()))}>
        {t('Test connection', '测试连接')}
      </Button>
    </>
  )
}

function Deploy({ t }: Props) {
  const [text, edit] = useState(initialConfig)
  const [error, fail] = useState(false)
  const [review, setReview] = useState<{ version: string; replicas: number } | null>(null)
  const [done, finish] = useState(false)
  const reviewTarget = useRef<HTMLParagraphElement>(null)
  const reviewButton = useRef<HTMLButtonElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const { busy, run } = useSimulation()
  function validate() {
    try {
      const config = JSON.parse(text)
      if (
        typeof config?.version === 'string' &&
        /^\d+(\.\d+)*$/.test(config.version) &&
        Number.isInteger(config.replicas) &&
        config.replicas >= 1 &&
        config.replicas <= 5 &&
        Object.keys(config).length === 2
      ) {
        setReview(config)
        requestAnimationFrame(() => reviewTarget.current?.focus())
        return
      }
    } catch {
      /* Show a localized validation message. */
    }
    fail(true)
  }
  return (
    <>
      <ObjectIdentity name="PostgreSQL" identifier="orders" scope="db-02" />
      {!review ? (
        <>
          <CodeEditor
            label={t('Configuration (JSON)', '配置（JSON）')}
            value={text}
            onChange={(s) => {
              edit(s)
              fail(false)
            }}
          />
          {error && (
            <Alert tone="danger" title={t('Check the JSON', '请检查 JSON')}>
              {t(
                'Use only a numeric version string and an integer replicas count from 1 to 5.',
                '仅使用数字版本字符串 version 和 1 至 5 的整数 replicas。',
              )}
            </Alert>
          )}
          <Button ref={reviewButton} onClick={validate}>
            {t('Review deployment', '检查部署')}
          </Button>
        </>
      ) : (
        <>
          <p tabIndex={-1} ref={reviewTarget}>
            {t('Target release', '目标版本')} {review.version} · {t('Replicas', '副本')}{' '}
            {review.replicas}
          </p>
          <p>
            {t(
              'Updating orders may interrupt access. Only this demo changes.',
              '更新 orders 可能中断访问。操作仅影响本地演示。',
            )}
          </p>
          <div role="status" tabIndex={-1} ref={progress}>
            {busy
              ? t('Deploying…', '部署中……')
              : done
                ? t('Sample deployment completed', '模拟部署已完成')
                : t('Awaiting confirmation', '等待确认')}
          </div>
          <div className="w9-row">
            <Button
              variant="outline"
              disabled={busy}
              onClick={() => {
                setReview(null)
                finish(false)
                requestAnimationFrame(() => reviewButton.current?.focus())
              }}
            >
              {t('Return to draft', '返回草稿')}
            </Button>
            {!done && (
              <Button
                disabled={busy}
                onClick={() => {
                  progress.current?.focus()
                  run(() => finish(true))
                }}
              >
                {t('Confirm deployment', '确认部署')}
              </Button>
            )}
          </div>
        </>
      )}
    </>
  )
}

function Monitor({ t, locale, focus }: Props) {
  const [range, choose] = useState<{ preset: string; dates: { start: string; end: string } | null }>({
    preset: focus === 'DateRangePicker' ? 'custom' : 'all',
    dates: { start: '2026-05-05', end: '2026-05-10' },
  })
  const data = points.filter(
    (p) =>
      range.preset === 'all' ||
      (range.preset === 'recent'
        ? p.label >= '2026-05-07'
        : range.dates && p.label >= range.dates.start && p.label <= range.dates.end),
  )
  return (
    <>
      <TimeRangeSelector
        locale={locale}
        label={t('Sample interval (UTC)', '示例区间（UTC）')}
        value={range}
        onChange={choose}
        options={[
          { id: 'all', label: t('May 1–10, 2026', '2026 年 5 月 1–10 日') },
          { id: 'recent', label: t('Last four days', '最后四天') },
        ]}
        customLabel={t('Custom range', '自定义区间')}
        datesLabel={t('Dates', '日期')}
      />
      {data.length ? (
        <Chart
          label="CPU · web-01"
          points={data}
          unit="%"
          axis={t('Date (UTC)', '日期（UTC）')}
          tableLabel={t('View data', '查看数据')}
          unknown={t('Unknown', '未知')}
        />
      ) : (
        <p role="status">
          {t('No readings. Select dates in May 1–10, 2026.', '没有读数。请选择 2026 年 5 月 1–10 日。')}
        </p>
      )}
      <Separator />
      <strong>{t('Request history · sample log', '请求历史 · 示例日志')}</strong>
      <VirtualList
        label={t('Requests', '请求')}
        items={sampleLogs}
        showAll={t('Show all 500 entries', '显示全部 500 条')}
        windowed={t('Window rows', '切换到虚拟列表')}
        render={(r) => <code>{r.text}</code>}
      />
      <TerminalEmulator
        label={t('Read-only diagnostic output', '只读诊断输出')}
        transcript={t('Transcript', '文字记录')}
        rows={4}
        cols={48}
        output={'web-01 · HTTP\n\x1b[32m200 OK\x1b[0m\n\x1b[33m503 Service unavailable\x1b[0m'}
      />
    </>
  )
}

function Recovery({ t }: Props) {
  const [port, edit] = useState('443')
  const [history, append] = useState([false])
  const { busy, run } = useSimulation()
  const done = history.at(-1)
  const progress = useRef<HTMLDivElement>(null)
  return (
    <>
      <StatusIndicator axis="orders · PostgreSQL 17" label={t('Running', '运行中')} tone="success" />
      <OperationTimeline
        label={t('Deployment attempts', '部署尝试')}
        attempts={history.map((ok, i) => {
          const time = new Date(Date.UTC(2026, 4, 10, 9, 40 + i)).toISOString()
          return {
            id: String(i),
            label: `#${i + 1} · ${t('Bind port', '绑定端口')}`,
            dateTime: time,
            time: time.slice(11, 16) + ' UTC',
            outcome: {
              axis: t('Operation', '操作'),
              label: ok ? t('Succeeded', '成功') : t('Failed', '失败'),
              tone: ok ? 'success' : 'danger',
            },
            detail: !ok && <p>{t('Port 443 is in use. Try 8443.', '端口 443 已占用，请尝试 8443。')}</p>,
          }
        })}
      />
      {!done && (
        <Field label={t('Port', '端口')}>
          {(p) => (
            <Input
              {...p}
              type="number"
              value={port}
              disabled={busy}
              onChange={(e) => edit(e.target.value)}
            />
          )}
        </Field>
      )}
      <div role="status" ref={progress} tabIndex={-1}>
        {busy
          ? t('Retrying…', '重试中……')
          : done
            ? t('Check activation before switching releases.', '切换版本前请确认激活状态。')
            : null}
      </div>
      {done ? (
        <Button
          variant="outline"
          onClick={() => {
            append([false])
            edit('443')
          }}
        >
          {t('Reset', '重置')}
        </Button>
      ) : (
        <Button
          disabled={busy || !Number.isInteger(Number(port)) || +port < 1 || +port > 65535}
          onClick={() => {
            progress.current?.focus()
            run(() => append([...history, +port !== 443]))
          }}
        >
          {t('Retry deployment', '重试部署')}
        </Button>
      )}
    </>
  )
}

function Removal({ t }: Props) {
  const [targets, setTargets] = useState(['orders', 'cache'])
  const reset = useRef<HTMLButtonElement>(null)
  const buttons = useRef(new Map<string, HTMLButtonElement>())
  const [last, removed] = useState('')
  return (
    <>
      {targets.map((id, i) => (
        <div key={id} className="w9-panel w9-row">
          <ObjectIdentity name={id} scope="production" identifier={`app-${id}`} />
          <ConfirmDialog
            title={t(`Delete ${id} in production?`, `删除生产环境中的 ${id}？`)}
            description={t(
              'This permanently removes the sample instance and its local data. The server and backups remain.',
              '将永久删除示例实例和本地数据，服务器与备份将保留。',
            )}
            trigger={
              <Button
                variant="danger"
                ref={(el) => {
                  if (el) buttons.current.set(id, el)
                  else buttons.current.delete(id)
                }}
              >
                {t('Delete', '删除')} {id}
              </Button>
            }
            cancelLabel={t('Cancel', '取消')}
            confirmLabel={t('Delete app', '删除应用')}
            onConfirm={() => {
              const next = targets[i + 1] ?? targets[i - 1]
              setTargets(targets.filter((v) => v !== id))
              removed(id)
              requestAnimationFrame(() => (buttons.current.get(next) ?? reset.current)?.focus())
            }}
          />
        </div>
      ))}
      <div role="status">{last && `${t('Deleted', '已删除')} ${last}`}</div>
      <Button
        ref={reset}
        variant="outline"
        onClick={() => {
          setTargets(['orders', 'cache'])
          removed('')
        }}
      >
        {t('Reset example', '重置示例')}
      </Button>
    </>
  )
}

const examples: Record<string, React.ComponentType<Props>> = {
  'resource-collection': Collection,
  'resource-detail': Detail,
  'resource-creation': Creation,
  'reference-selection': Selection,
  'connection-testing': Connection,
  deployment: Deploy,
  'operation-monitoring': Monitor,
  'failure-recovery': Recovery,
  'destructive-actions': Removal,
}
export const slug = (name: string) => name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
export const additions = available.filter((c) => c.when)
export function Pattern({ id, zh = false }: { id: string; zh?: boolean }) {
  const t: Copy = (en, cn) => (zh ? cn : en)
  const control = additions.find((c) => slug(c.name) === id)
  const pattern = patterns.find((p) => p.id === id || (control && p.controls.includes(control.name)))!
  const Example = examples[pattern.id]
  return (
    <>
      {control && (
        <>
          <p>
            {zh
              ? translations.candidates[control.name as keyof typeof translations.candidates]
              : control.use}
          </p>
          <pre
            className="w9-log"
            tabIndex={0}
          >{`import { ${control.name} } from '${control.package}'\n\n${usage[control.name as keyof typeof usage]}`}</pre>
          <p>
            {control.provider} · <a href={`/r/${id}.json`}>Registry JSON</a> ·{' '}
            <a href={docUrl(pattern.id)}>{t(pattern.en, pattern.zh)}</a>
          </p>
        </>
      )}
      <div className="w9-flow w9-panel" data-w9="product">
        <div className="w9-row">
          <Activity size={16} />
          <strong>{t(pattern.en, pattern.zh)}</strong>
          <small>{t('Sample data · local only', '示例数据 · 仅限本地')}</small>
        </div>
        {control?.name === 'Skeleton' && <Skeleton label={t('Loading preview', '加载预览')} />}
        <Example key={id} zh={zh} t={t} locale={zh ? 'zh-CN' : 'en-US'} focus={control?.name} />
      </div>
      <div className="w9-row">
        {pattern.controls
          .filter((name) => name !== control?.name)
          .map((name) => (
            <a key={name} href={docUrl(slug(name))}>
              {name}
            </a>
          ))}
      </div>
    </>
  )
}
