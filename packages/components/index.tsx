'use client'
import { useState, type ReactNode, type ComponentProps } from 'react'
import { Badge, Button, Input, Select, Table, Combobox, DateRangePicker, Field } from '@websoft9/ui'
import {
  Box,
  CircleCheck,
  CircleStop,
  CircleX,
  Clock,
  Loader,
  TriangleAlert,
  RefreshCw,
  Send,
} from 'lucide-react'
const states = {
  Running: ['success', CircleCheck],
  Stopped: ['muted', CircleStop],
  Deploying: ['primary', Loader],
  Failed: ['danger', CircleX],
  Warning: ['warning', TriangleAlert],
  Pending: ['muted', Clock],
  Updating: ['primary', RefreshCw],
} as const
export type Status = keyof typeof states
export function DeploymentStatus({ status, label = status }: { status: Status; label?: string }) {
  const [tone, Icon] = states[status]
  return (
    <Badge tone={tone}>
      <Icon size={15} />
      {label}
    </Badge>
  )
}
export const ServerStatus = DeploymentStatus
export const BackupStatus = DeploymentStatus
export function ObjectIdentity({
  name,
  scope,
  identifier,
  icon,
  href,
}: {
  name: string
  scope: string
  identifier: string
  icon?: ReactNode
  href?: string
}) {
  return (
    <span className="w9-identity">
      {icon && <span aria-hidden>{icon}</span>}
      <span>
        {href ? (
          <a href={href}>
            <bdi>{name}</bdi>
          </a>
        ) : (
          <strong>
            <bdi>{name}</bdi>
          </strong>
        )}
        <small>
          <bdi>{scope}</bdi> · <bdi>{identifier}</bdi>
        </small>
      </span>
    </span>
  )
}
type Pickable = { id: string; name: string; scope: string; unavailable?: string }
export function ObjectPicker({
  label,
  items,
  value,
  onChange,
  locale,
  empty,
  create,
}: {
  label: string
  items: Pickable[]
  value: string | null
  onChange: (id: string | null) => void
  locale?: string
  empty?: string
  create?: { label: string; onClick: () => void }
}) {
  return (
    <div className="w9-object-picker">
      <Combobox
        label={label}
        locale={locale}
        empty={empty}
        items={items.map((item) => ({
          id: item.id,
          label: `${item.name} · ${item.scope} · ${item.id}`,
          description: item.unavailable,
          disabled: !!item.unavailable,
        }))}
        value={value}
        onChange={onChange}
      />
      {create && (
        <Button variant="outline" onClick={create.onClick}>
          {create.label}
        </Button>
      )}
    </div>
  )
}
type Indicator = {
  axis: string
  label: string
  tone: ComponentProps<typeof Badge>['tone']
  observation?: { dateTime: string; label: string; staleLabel?: string }
}
export function StatusIndicator({ axis, label, tone, observation }: Indicator) {
  return (
    <div className="w9-row">
      <span>{axis}</span>
      <Badge tone={tone}>{label}</Badge>
      {observation && (
        <small>
          {observation.staleLabel && `${observation.staleLabel} · `}
          <time dateTime={observation.dateTime}>{observation.label}</time>
        </small>
      )}
    </div>
  )
}
type Attempt = {
  id: string
  label: string
  dateTime: string
  time: string
  outcome: Indicator
  detail?: ReactNode
  retry?: { label: string; onClick: () => void; disabled?: boolean }
}
export function OperationTimeline({ label, attempts }: { label: string; attempts: Attempt[] }) {
  return (
    <ol className="w9-attempts" aria-label={label}>
      {attempts.map((a) => (
        <li key={a.id}>
          <strong>{a.label}</strong> · <time dateTime={a.dateTime}>{a.time}</time>
          <StatusIndicator {...a.outcome} />
          {a.detail}
          {a.retry && (
            <Button variant="outline" disabled={a.retry.disabled} onClick={a.retry.onClick}>
              {a.retry.label}
            </Button>
          )}
        </li>
      ))}
    </ol>
  )
}
type TimeRange = { preset: string; dates: { start: string; end: string } | null }
export function TimeRangeSelector({
  label,
  options,
  customLabel,
  datesLabel,
  value,
  onChange,
  locale,
}: {
  label: string
  options: { id: string; label: string }[]
  customLabel: string
  datesLabel: string
  value: TimeRange
  onChange: (range: TimeRange) => void
  locale?: string
}) {
  return (
    <div className="w9-grid">
      <Field label={label}>
        {(props) => (
          <Select
            {...props}
            value={value.preset}
            onChange={(e) => onChange({ ...value, preset: e.target.value })}
          >
            {options.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
            <option value="custom">{customLabel}</option>
          </Select>
        )}
      </Field>
      {value.preset === 'custom' && (
        <DateRangePicker
          locale={locale}
          label={datesLabel}
          value={value.dates}
          onChange={(dates) => onChange({ ...value, dates })}
        />
      )}
    </div>
  )
}
export function AppLogo({ src, name }: { src?: string; name: string }) {
  return src ? (
    <img src={src} width={36} height={36} alt={name} />
  ) : (
    <Box size={32} color="var(--w9-color-primary)" />
  )
}
export function AppVersion({ version }: { version: string }) {
  return <Badge tone="muted">{version}</Badge>
}
export function AppCard({
  name,
  version,
  logo,
  children,
}: {
  name: string
  version: string
  logo?: string
  children?: ReactNode
}) {
  return (
    <article className="w9-panel">
      <div className="w9-row">
        <AppLogo name={name} src={logo} />
        <strong>{name}</strong>
        <AppVersion version={version} />
      </div>
      {children}
    </article>
  )
}
export function ResourceUsage({ label, value }: { label: string; value: number }) {
  const pct = Math.min(100, Math.max(0, value))
  return (
    <label className="w9-meter">
      {label} · {pct}%<progress value={pct} max={100} aria-label={label} />
    </label>
  )
}
export function Dashboard({ servers }: { servers: { name: string; status: Status; cpu: number }[] }) {
  return (
    <Table
      label="Servers"
      columns={['Server', 'Status', 'CPU']}
      rows={servers.map((s) => [
        s.name,
        <DeploymentStatus status={s.status} />,
        <ResourceUsage label="CPU" value={s.cpu} />,
      ])}
    />
  )
}
export function LogViewer({ lines }: { lines: string[] }) {
  return (
    <pre className="w9-log" role="log" tabIndex={0}>
      {lines.join('\n')}
    </pre>
  )
}
export function Terminal({ lines, onCommand }: { lines: string[]; onCommand: (value: string) => void }) {
  return (
    <>
      <LogViewer lines={lines} />
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onCommand(String(new FormData(e.currentTarget).get('command')))
          e.currentTarget.reset()
        }}
      >
        <Input name="command" required aria-label="Command" placeholder="$" />
      </form>
    </>
  )
}
export function CloudProvider({ name, region }: { name: string; region: string }) {
  return (
    <span>
      {name} · {region}
    </span>
  )
}
export function RegionSelector({
  regions,
  onChange,
}: {
  regions: string[]
  onChange?: (value: string) => void
}) {
  return (
    <Select aria-label="Region" onChange={(e) => onChange?.(e.target.value)}>
      {regions.map((r) => (
        <option key={r}>{r}</option>
      ))}
    </Select>
  )
}
export function EnvironmentVariable() {
  return (
    <div className="w9-row">
      <Input name="key" aria-label="Key" placeholder="KEY" />
      <Input name="value" type="password" aria-label="Value" placeholder="Value" />
    </div>
  )
}
export function DomainBinding() {
  return <Input name="domain" aria-label="Domain" placeholder="app.example.com" />
}
export function PortMapping() {
  return (
    <div className="w9-row">
      {['Host', 'Container'].map((x) => (
        <label key={x}>
          {x}
          <Input type="number" min={1} max={65535} name={x} />
        </label>
      ))}
    </div>
  )
}
export function DeploymentTimeline({ steps }: { steps: { label: string; status: Status }[] }) {
  return (
    <ol>
      {steps.map((s) => (
        <li key={s.label}>
          {s.label} <DeploymentStatus status={s.status} />
        </li>
      ))}
    </ol>
  )
}
export function SubscriptionPlan({
  name,
  price,
  children,
}: {
  name: string
  price: string
  children?: ReactNode
}) {
  return (
    <article className="w9-panel">
      <strong>{name}</strong>
      <p>{price}</p>
      {children}
    </article>
  )
}
export function CustomerPortal({
  plan,
  price,
  invoices,
}: {
  plan: string
  price: string
  invoices: { date: string; total: string; href: string }[]
}) {
  return (
    <>
      <SubscriptionPlan name={plan} price={price} />
      <Table
        label="Invoices"
        columns={['Date', 'Amount', 'Invoice']}
        rows={invoices.map((i) => [
          i.date,
          i.total,
          <a download href={i.href}>
            Download
          </a>,
        ])}
      />
    </>
  )
}
export function AiChat({
  messages,
  onSend,
  busy = false,
}: {
  messages: { role: string; text: string }[]
  onSend: (text: string) => void
  busy?: boolean
}) {
  const [text, set] = useState('')
  return (
    <section>
      <div role="log">
        {messages.map((m, i) => (
          <p key={i}>
            <b>{m.role}:</b> {m.text}
          </p>
        ))}
      </div>
      <form
        className="w9-row"
        onSubmit={(e) => {
          e.preventDefault()
          if (!busy && text.trim()) {
            onSend(text.trim())
            set('')
          }
        }}
      >
        <Input
          aria-label="Message"
          value={text}
          onChange={(e) => set(e.target.value)}
          placeholder="Ask a question"
        />
        <Button disabled={busy || !text.trim()} type="submit" aria-label="Send">
          <Send size={16} />
        </Button>
      </form>
    </section>
  )
}
