import { isValidElement, useEffect, useState } from 'react'
import {
  Button,
  Input,
  Select,
  Switch,
  Dialog,
  Tabs,
  Badge,
  Field,
  Textarea,
  Checkbox,
} from '@websoft9/ui'
import * as Cloud from '@websoft9/components'
import { Header, Hero, FeatureGrid, Pricing, FAQ, CTA, Footer } from '@websoft9/blocks'
import {
  House,
  Rocket,
  History,
  Palette,
  Type,
  MoveHorizontal,
  Shapes,
  Blend,
  Accessibility,
  MousePointer2,
  TextCursorInput,
  PanelTop,
  PanelsTopLeft,
  Table2,
  ToggleRight,
  Tag,
  Box,
  LayoutDashboard,
  ShoppingBag,
  UserRound,
  MessagesSquare,
  Cloud as CloudIcon,
  BookOpen,
  Blocks,
  Package,
  CodeXml,
  TerminalSquare,
  Server,
  Feather,
  Image,
  Languages,
  CalendarClock,
  LayoutGrid,
  MousePointerClick,
  PenLine,
  Compass,
  CaseSensitive,
  ListChecks,
  SquareCheck,
  AlignLeft,
  Bell,
  ShieldAlert,
  Workflow,
  Activity,
} from 'lucide-react'
import type { ReactNode } from 'react'
import palette from '@websoft9/tokens/palette.json'
import base from '@websoft9/tokens/base.json'
import registryNames from '../public/items.json'
import guidance from '../../../specs/design-rules.json'
import { ruleText } from './ruleText'
import { CpuReadings } from './CpuReadings'
import { Article, Guide, AppIdentity } from './Guide'
import { AppActions, BackupAction, Feedback, ServerForm } from './ProductExamples'
import sections from '../../../docs/sections.json'
import entries from '../.content/pages.json'
import type { LucideIcon } from 'lucide-react'
const icons: Record<string, LucideIcon> = {
  Accessibility,
  Activity,
  AlignLeft,
  Bell,
  Blend,
  Blocks,
  BookOpen,
  Box,
  CalendarClock,
  CaseSensitive,
  CloudIcon,
  CodeXml,
  Compass,
  Feather,
  History,
  House,
  Image,
  Languages,
  LayoutDashboard,
  LayoutGrid,
  ListChecks,
  MessagesSquare,
  MousePointer2,
  MousePointerClick,
  MoveHorizontal,
  Package,
  Palette,
  PanelTop,
  PanelsTopLeft,
  PenLine,
  Rocket,
  Server,
  Shapes,
  ShieldAlert,
  ShoppingBag,
  SquareCheck,
  Table2,
  Tag,
  TerminalSquare,
  TextCursorInput,
  ToggleRight,
  Type,
  UserRound,
  Workflow,
}
type Link = [string, string, string, LucideIcon]
export const groups = sections.map(({ id, en, zh }) => {
  const links: Link[] = entries
    .filter((p) => p.section === id)
    .map((p) => [p.key, p.title, p.titleZh ?? p.title, icons[p.icon] ?? BookOpen])
  if (id === 'start') links.unshift(['overview', 'Overview', '概览', House])
  return [id, en, zh, links] as const
})
export const pages = groups.flatMap(([id, en, zh, entries]) =>
  entries.map(([key, title, name, icon]) => ({ key, title, name, icon, id, en, zh })),
)
function Chat() {
  const [messages, set] = useState([{ role: 'Assistant', text: 'Ask about the demo server.' }])
  return (
    <Cloud.AiChat
      messages={messages}
      onSend={(text) =>
        set([
          ...messages,
          { role: 'You', text },
          { role: 'Assistant', text: 'Demo: web-01 is running. CPU usage is 32%.' },
        ])
      }
    />
  )
}
const examples: Record<string, [ReactNode | ((zh: boolean) => ReactNode), string]> = {
  field: [
    (zh) => <ServerForm zh={zh} />,
    `<Field label="Server name" required hint="Required" error={error}>
  {(props) => <Input {...props} name="server" />}
</Field>`,
  ],
  textarea: [
    (zh) => (
      <Field
        label={zh ? '备份备注' : 'Backup notes'}
        hint={zh ? '最多 200 个字符。' : 'Up to 200 characters.'}
      >
        {(props) => <Textarea {...props} maxLength={200} />}
      </Field>
    ),
    `<Field label="Backup notes">
  {(props) => <Textarea {...props} maxLength={200} />}
</Field>`,
  ],
  checkbox: [
    (zh) => (
      <Checkbox label={zh ? '在导出文件中包含已停止的应用' : 'Include stopped apps in the export'} />
    ),
    `<Checkbox name="stopped" label="Include stopped apps in the export" />`,
  ],
  alert: [
    (zh) => <Feedback zh={zh} />,
    `<Alert tone="danger" title="Deployment failed">
  Port 443 is in use on web-01. Choose another port.
</Alert>`,
  ],
  'confirm-dialog': [
    (zh) => <BackupAction zh={zh} />,
    `<ConfirmDialog trigger={<Button>Delete</Button>}
  title="Delete the web-01 backup?" description="You will lose the restore point from 2026-05-14."
  cancelLabel="Cancel" confirmLabel="Delete backup" onConfirm={handleDelete} />`,
  ],
  button: [
    <div className="w9-row">
      <Button>Primary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Delete</Button>
      <Button disabled>Disabled</Button>
    </div>,
    `<Button variant="outline">Save changes</Button>`,
  ],
  input: [
    <div className="w9-row">
      <Input aria-label="Name" placeholder="Server name" />
      <Select aria-label="Region">
        <option>Singapore</option>
        <option>Frankfurt</option>
      </Select>
    </div>,
    `<Input aria-label="Name" placeholder="Server name" />`,
  ],
  switch: [
    <label className="w9-row">
      <Switch defaultChecked /> Automatic backups
    </label>,
    `<Switch aria-label="Automatic backups" defaultChecked />`,
  ],
  badge: [<Badge tone="success">Active</Badge>, `<Badge tone="success">Active</Badge>`],
  dialog: [
    <Dialog title="Server details" trigger={<Button>View server</Button>}>
      web-01 · Singapore
    </Dialog>,
    `<Dialog title="Server details" trigger={<Button>View server</Button>}>web-01</Dialog>`,
  ],
  tabs: [
    <Tabs label="Server" items={{ Overview: 'web-01', Logs: 'Deployment complete' }} />,
    `<Tabs label="Server" items={{Overview:'web-01', Logs:'Deployment complete'}} />`,
  ],
  table: [
    (zh) => <AppActions zh={zh} />,
    `<Table label="Applications" columns={['App','Version','Action']}
  rows={[["Redis","8", <Button aria-label="Delete Redis" onClick={openConfirmation}>Delete</Button>]]} />`,
  ],
  'app-card': [
    <Cloud.AppCard name="PostgreSQL" version="17">
      <p>Relational database</p>
    </Cloud.AppCard>,
    `<AppCard name="PostgreSQL" version="17" />`,
  ],
  'deployment-status': [
    <div className="w9-row">
      {(['Running', 'Stopped', 'Deploying', 'Failed', 'Warning', 'Pending', 'Updating'] as const).map(
        (s) => (
          <Cloud.DeploymentStatus status={s} key={s} />
        ),
      )}
    </div>,
    `<DeploymentStatus status="Running" />`,
  ],
  'resource-usage': [
    (zh) => <CpuReadings unknown={zh ? '未知' : 'Unknown'} />,
    `function Cpu({ cpu, label, unknown }) {
  return cpu == null
    ? <span>{label} · {unknown}</span>
    : <ResourceUsage label={label} value={cpu} />
}`,
  ],
  operations: [
    <Tabs
      label="Operations"
      items={{
        Network: (
          <>
            <Cloud.DomainBinding />
            <Cloud.PortMapping />
          </>
        ),
        Cloud: (
          <>
            <Cloud.CloudProvider name="AWS" region="Singapore" />
            <Cloud.RegionSelector regions={['ap-southeast-1', 'eu-west-1']} />
          </>
        ),
        Config: <Cloud.EnvironmentVariable />,
        Logs: <Cloud.LogViewer lines={['[web-01] Ready']} />,
      }}
    />,
    `<RegionSelector regions={['ap-southeast-1','eu-west-1']} />`,
  ],
  dashboard: [
    (zh) => <AppIdentity zh={zh} view="dashboard" />,
    `<AppCard name="PostgreSQL" version="17">
  <code>web-01</code>
  <DeploymentStatus status="Running" />
  <ResourceUsage label="CPU" value={32} />
</AppCard>`,
  ],
  'customer-portal': [
    <Cloud.CustomerPortal
      plan="Pro"
      price="$29 / month"
      invoices={[{ date: '2026-01', total: '$29', href: 'data:text/plain,Demo%20invoice%20%2429' }]}
    />,
    `<CustomerPortal plan="Pro" price="$29 / month" invoices={[]} />`,
  ],
  'ai-chat': [<Chat />, `<AiChat messages={messages} onSend={sendMessage} />`],
  marketplace: [
    (zh) => <AppIdentity zh={zh} view="marketplace" />,
    `<AppCard name="PostgreSQL" version="17">
  <DeploymentStatus status="Running" />
</AppCard>`,
  ],
  marketing: [
    (zh) => (
      <div data-w9="marketing" className="marketing-example">
        <Header brand="Websoft9">
          <a href="#marketplace">{zh ? '应用' : 'Apps'}</a>
        </Header>
        <Hero
          title={guidance.positioning.headline[zh ? 'zh' : 'en']}
          description={
            zh
              ? '查看每台服务器上的应用及其资源用量。'
              : 'See which apps run on each server and how much capacity they use.'
          }
        >
          <Button asChild>
            <a href="#marketplace">{zh ? '浏览应用' : 'Browse apps'}</a>
          </Button>
        </Hero>
        <h2 className="w9-title">{zh ? '工作流程' : 'How it works'}</h2>
        <FeatureGrid
          features={[
            { title: zh ? '部署' : 'Deploy', body: zh ? '选择应用模板。' : 'Choose a template.' },
            {
              title: zh ? '监控' : 'Monitor',
              body: zh ? '查看资源使用情况。' : 'Track resource usage.',
            },
          ]}
        />
        <h2 className="w9-title">{zh ? '定价示例' : 'Sample pricing'}</h2>
        <Pricing
          plans={[
            {
              name: zh ? '社区版' : 'Community',
              price: zh ? '免费' : 'Free',
              action: <a href="#formats">{zh ? '查看价格格式' : 'View price formats'}</a>,
            },
          ]}
        />
        <FAQ
          items={[
            {
              question: zh ? '可以使用自己的服务器吗？' : 'Can I use my own server?',
              answer: zh ? '可以，连接已有服务器即可。' : 'Yes. Connect your existing server.',
            },
          ]}
        />
        <CTA title={zh ? '想了解部署步骤？' : 'Curious about deployment?'}>
          <a href="#deployment-status">{zh ? '查看部署状态示例' : 'Explore deployment states'}</a>
        </CTA>
        <Footer>© Websoft9</Footer>
      </div>
    ),
    `<Hero title="${guidance.positioning.headline.en}" description="See which apps run on each server and how much capacity they use." />`,
  ],
  documentation: [
    <article data-w9="documentation">
      <h2>Install the CLI</h2>
      <p>Use a supported Node.js release. Run the command below to check your version.</p>
      <pre>node --version</pre>
    </article>,
    `<article data-w9="documentation">…</article>`,
  ],
}
export function Code({ children }: { children: string }) {
  const [label, set] = useState('Copy')
  return (
    <div className="code">
      <pre>{children}</pre>
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(children)
            set('Copied')
          } catch {
            set('Select text manually')
          }
          setTimeout(() => set('Copy'), 1800)
        }}
      >
        {label}
      </button>
    </div>
  )
}
function RegistryCommand() {
  const [origin, setOrigin] = useState('https://design.websoft9.com')
  useEffect(() => setOrigin(location.origin), [])
  return <Code>{`npx shadcn@latest add ${origin}/r/app-card.json`}</Code>
}
export function Content({ id, zh, dark }: { id: string; zh: boolean; dark: boolean }) {
  const t = (a: string, b: string) => (zh ? b : a)
  const guide = guidance.guides.find((item) => item.page === id)
  if (guide) return <Guide guide={guide} zh={zh} />
  const packageName = [
    'button',
    'input',
    'dialog',
    'tabs',
    'switch',
    'badge',
    'table',
    'field',
    'textarea',
    'checkbox',
    'alert',
    'confirm-dialog',
  ].includes(id)
    ? 'ui'
    : id === 'marketing'
      ? 'blocks'
      : 'components'
  const components = {
    pre: ({ children }: { children?: ReactNode }) =>
      isValidElement<{ children: string }>(children) ? (
        <Code>{children.props.children.trimEnd()}</Code>
      ) : (
        <pre>{children}</pre>
      ),
    LivePreview: () => {
      const [preview] = examples[id]
      return (
        <>
          {' '}
          {(id === 'dashboard' || id === 'marketing' || id === 'marketplace') && (
            <Button asChild variant="outline">
              <a href={id === 'dashboard' ? '/applications/' : '/landing/'}>
                {t('Open full reference page', '打开完整参考页')} ↗
              </a>
            </Button>
          )}
          <h2>{t('Live preview', '实时预览')}</h2>
          <div
            className="demo"
            data-w9={
              id === 'marketing' || id === 'marketplace'
                ? 'marketing'
                : id === 'documentation'
                  ? 'documentation'
                  : 'product'
            }
          >
            {typeof preview === 'function' ? preview(zh) : preview}
          </div>
        </>
      )
    },
    ComponentRules: () => (
      <>
        {' '}
        {guidance.rules
          .filter((rule) => rule.component === id)
          .map((rule) => ({ ...rule, ...ruleText(rule, zh) }))
          .map((rule) => (
            <section key={rule.id} lang={rule.lang}>
              <h2>{rule.when}</h2>
              <p>{rule.action}</p>
              {'api' in rule && (
                <p>
                  <strong>API: </strong>
                  <code>{rule.api}</code>
                </p>
              )}
              <p>
                <strong>{rule.lang === 'en' ? 'Check: ' : '验证：'}</strong>
                {rule.check}
              </p>
            </section>
          ))}
      </>
    ),
    Usage: () => {
      const [, code] = examples[id]
      const names = [...new Set([...code.matchAll(/<([A-Z]\w+)/g)].map((m) => m[1]))]
      return (
        <>
          {' '}
          <h2>
            {id === 'dashboard' ? t('Compact server card', '紧凑型服务器卡片') : t('Usage', '用法')}
          </h2>
          <Code>
            {(names.length ? `import { ${names.join(', ')} } from '@websoft9/${packageName}'\n\n` : '') +
              code}
          </Code>
          <p>
            <a href="#installation">{t('Install packages', '安装依赖')}</a> ·{' '}
            <a href="#registry">Registry</a>
          </p>
        </>
      )
    },
    ReferencePages: () => (
      <>
        <div className="w9-grid">
          <section className="w9-panel" data-w9="marketing">
            <code>Marketing UI</code>
            <h2 className="w9-title">{t('Product landing page', '产品介绍页')}</h2>
            <p>{t('Compare apps and sample plans.', '比较应用和示例方案。')}</p>
            <Button asChild>
              <a href="/landing/">{t('Explore apps', '浏览应用')} →</a>
            </Button>
          </section>
          <section className="w9-panel" data-w9="product">
            <code>Product UI</code>
            <h2 className="w9-title">{t('Application management', '应用管理')}</h2>
            <p>{t('Filter by Failed and retry Nextcloud.', '筛选失败的应用并重试 Nextcloud。')}</p>
            <Button asChild>
              <a href="/applications/">{t('Open console', '打开控制台')} →</a>
            </Button>
          </section>
        </div>
      </>
    ),
    Palette: () => (
      <>
        {Object.entries({ semantic: palette[dark ? 'dark' : 'light'], blue: palette.blue }).map(
          ([k, colors]) => (
            <section key={k}>
              <h2>{k}</h2>
              <div className="swatches">
                {Object.entries(colors).map(([key, value]) => (
                  <div key={key}>
                    <i style={{ background: value }} />
                    {key}
                    <small>{value}</small>
                  </div>
                ))}
              </div>
            </section>
          ),
        )}
      </>
    ),
    Spacing: () => (
      <>
        {(['xs', 'sm', 'md', 'lg', 'xl', 'row', 'section', 'control-y'] as const).map((k) => (
          <p key={k}>
            --w9-space-{k} · {base.space[k].$value.value}px{' '}
            <span
              style={{
                display: 'inline-block',
                width: `var(--w9-space-${k})`,
                height: 12,
                background: 'var(--w9-color-primary)',
              }}
            />
          </p>
        ))}
      </>
    ),
    Radius: () => (
      <>
        <div className="w9-grid">
          {['sm', 'md', 'lg', 'pill'].map((k) => (
            <div
              key={k}
              className="w9-panel"
              style={{ borderRadius: `var(--w9-radius-${k})`, boxShadow: 'var(--w9-shadow-sm)' }}
            >
              --w9-radius-{k}
            </div>
          ))}
        </div>
      </>
    ),
    Icons: () => (
      <>
        <div className="w9-row">
          {pages.map(({ key, icon: Icon }) => (
            <Icon key={key} />
          ))}
        </div>
      </>
    ),
    RegistryCommand,
    RegistryItems: () => (
      <>
        <div className="listing">
          {registryNames.map((name) => (
            <a key={name} href={`/r/${name}.json`}>
              {name}
            </a>
          ))}
        </div>
      </>
    ),
    Skills: () => (
      <>
        {['design', 'marketing', 'dashboard', 'accessibility'].map((s) => (
          <p key={s}>
            <a href={`/websoft9-${s}.md`} download="SKILL.md">
              websoft9-{s} ↓
            </a>
          </p>
        ))}
      </>
    ),
  }
  return <Article page={id} zh={zh} components={components} />
}
