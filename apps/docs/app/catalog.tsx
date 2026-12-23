import { useState } from 'react'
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
import { Guide, AppIdentity } from './Guide'
import { AppActions, BackupAction, Feedback, ServerForm } from './ProductExamples'
import uiPackage from '../../../packages/ui/package.json'
export const groups = [
  [
    'start',
    'Getting started',
    '开始使用',
    [
      ['overview', 'Overview', '概览', House],
      ['ui-contexts', 'Product UI or Brand UI?', '如何选择界面类型', Compass],
      ['installation', 'Installation', '安装', Rocket],
      ['changelog', 'Changelog', '更新日志', History],
    ],
  ],
  [
    'brand-system',
    'Brand',
    '品牌',
    [
      ['brand-introduction', 'Brand introduction', '品牌介绍', BookOpen],
      ['brand-culture', 'Mission & values', '理念、愿景与价值观', Compass],
      ['brand-voice', 'Brand voice', '品牌语气', Feather],
      ['brand-style', 'Style & formatting', '风格与格式', CaseSensitive],
      ['brand', 'Logo & downloads', '标志与下载', Package],
      ['brand-visual', 'Visual language', '视觉语言', Palette],
      ['brand-imagery', 'Imagery & motion', '图像与动效', Image],
    ],
  ],
  [
    'brand-ui',
    'Brand UI',
    '品牌界面',
    [
      ['brand-blocks', 'Marketing blocks', '营销区块', Blocks],
      ['brand-localization', 'Brand localization', '品牌本地化', Languages],
      ['marketing', 'Marketing page', '营销页', PanelsTopLeft],
    ],
  ],
  [
    'foundations',
    'Shared foundations',
    '共享设计基础',
    [
      ['colors', 'Colors', '色彩', Palette],
      ['typography', 'Typography', '字体', Type],
      ['spacing', 'Spacing', '间距', MoveHorizontal],
      ['layout', 'Layout & density', '布局与密度', LayoutGrid],
      ['interaction', 'Interaction states', '交互状态', MousePointerClick],
      ['radius', 'Radius & shadows', '圆角与阴影', Blend],
      ['icons', 'Icons', '图标', Shapes],
      ['accessibility', 'Accessibility', '无障碍', Accessibility],
      ['internationalization', 'Internationalization', '国际化', Languages],
    ],
  ],
  [
    'components',
    'Product UI',
    '产品界面',
    [
      ['button', 'Button', '按钮', MousePointer2],
      ['input', 'Input & select', '输入与选择', TextCursorInput],
      ['field', 'Field', '表单字段', ListChecks],
      ['textarea', 'Textarea', '多行输入', AlignLeft],
      ['checkbox', 'Checkbox', '复选框', SquareCheck],
      ['alert', 'Alert', '提示信息', Bell],
      ['switch', 'Switch', '开关', ToggleRight],
      ['badge', 'Badge', '徽章', Tag],
      ['dialog', 'Dialog', '对话框', PanelTop],
      ['confirm-dialog', 'Confirm dialog', '确认对话框', ShieldAlert],
      ['tabs', 'Tabs', '标签页', PanelsTopLeft],
      ['table', 'Table', '表格', Table2],
      ['app-card', 'App card', '应用卡片', Box],
      ['deployment-status', 'Deployment status', '部署状态', CloudIcon],
      ['resource-usage', 'Resource usage', '资源使用', Server],
      ['operations', 'Operations', '运维工具', TerminalSquare],
      ['product-localization', 'Product localization', '产品本地化', Languages],
    ],
  ],
  [
    'objects',
    'Objects',
    '业务对象',
    [
      ['object-catalog', 'Object catalog', '对象目录', Box],
      ['object-views', 'Object representations', '对象展示', LayoutGrid],
      ['object-relations', 'Relationships', '对象关系', Workflow],
      ['object-states', 'State dimensions', '状态维度', Activity],
      ['object-gaps', 'Component gaps', '组件缺口', ListChecks],
    ],
  ],
  [
    'patterns',
    'Templates',
    '页面模板',
    [
      ['reference-pages', 'Reference pages', '完整参考页', PanelsTopLeft],
      ['dashboard', 'Dashboard', '控制台', LayoutDashboard],
      ['marketplace', 'Marketplace', '应用市场', ShoppingBag],
      ['customer-portal', 'Customer portal', '客户中心', UserRound],
      ['ai-chat', 'AI chat', 'AI 对话', MessagesSquare],
      ['documentation', 'Documentation', '文档', BookOpen],
    ],
  ],
  [
    'content',
    'Content',
    '内容规范',
    [
      ['ui-writing', 'UI writing', '界面文案', PenLine],
      ['terminology', 'Cloud terminology', '云产品术语', Languages],
      ['formats', 'Dates & prices', '日期与价格', CalendarClock],
    ],
  ],
  [
    'resources',
    'Resources',
    '资源',
    [
      ['registry', 'Registry', '组件分发', Blocks],
      ['skills', 'Agent skills', '智能体技能', CodeXml],
    ],
  ],
] as const
export const pages = groups.flatMap(([id, en, zh, entries]) =>
  entries.map(([key, title, name, icon]) => ({ key, title, name, icon, id, en, zh })),
)
export const cards = [
  [
    'foundations',
    'Shared foundations',
    '共享设计基础',
    'Colors, typography, spacing, and the core principles of our design language.',
    '色彩、字体、间距和设计语言的基本原则。',
  ],
  [
    'components',
    'Product UI',
    '产品界面',
    'Help people configure, deploy and manage applications safely.',
    '帮助用户安全地配置、部署和管理应用。',
  ],
  [
    'brand-ui',
    'Brand UI',
    '品牌界面',
    'Introduce Websoft9, explain its value and help visitors choose.',
    '介绍 Websoft9 的价值，帮助访客做出选择。',
  ],
] as const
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
export function Content({ id, zh, dark }: { id: string; zh: boolean; dark: boolean }) {
  const t = (a: string, b: string) => (zh ? b : a)
  if (id === 'reference-pages')
    return (
      <>
        <p>
          {t(
            'Choose a template on the landing page, then configure it in the console. The demo runs locally with sample data. Reload to reset it.',
            '在产品介绍页选择模板，进入控制台配置部署。演示使用本地示例数据，刷新即可重置。',
          )}
        </p>
        <div className="w9-grid">
          <section className="w9-panel" data-w9="marketing">
            <code>Brand UI</code>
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
    )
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
  if (examples[id]) {
    const [preview, code] = examples[id]
    const names = [...new Set([...code.matchAll(/<([A-Z]\w+)/g)].map((m) => m[1]))]
    return (
      <>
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
        <h2>{id === 'dashboard' ? t('Compact server card', '紧凑型服务器卡片') : t('Usage', '用法')}</h2>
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
  }
  const guide = guidance.guides.find((item) => item.page === id)
  if (guide) return <Guide guide={guide} zh={zh} />
  switch (id) {
    case 'installation':
      return (
        <>
          <p>
            {t(
              'Use React 19 for interactive components. Plain CSS works in any framework.',
              '交互组件使用 React 19，纯 CSS 可用于任意框架。',
            )}
          </p>
          <h2>1. {t('Install', '安装')}</h2>
          <p>
            {t(
              'Before the first npm release, run pnpm consumer in the repository for a local installation in dist/consumer. The following command uses the published packages.',
              '首次发布前，可在仓库运行 pnpm consumer，在 dist/consumer 中安装本地包。以下命令用于正式发布后。',
            )}
          </p>
          <Code>pnpm add @websoft9/styles @websoft9/ui @websoft9/components @websoft9/blocks</Code>
          <h2>2. {t('Load styles', '加载样式')}</h2>
          <Code>{`import '@websoft9/styles/theme.css'\nimport { Button } from '@websoft9/ui'\n\nexport default function App() {\n  return <main data-w9="product"><Button>Deploy</Button></main>\n}`}</Code>
          <h2>3. Tailwind CSS v4</h2>
          <Code>{`@import "tailwindcss";\n@import "@websoft9/styles/theme.css";\n@import "@websoft9/styles/tailwind.css";`}</Code>
          <a href="/tokens.css" download>
            CSS variables ↓
          </a>
        </>
      )
    case 'changelog':
      return (
        <>
          <h2>v{uiPackage.version}</h2>
          <p>
            {t(
              'Initial workspace release: design tokens, light and dark themes, React components, page patterns, registry and agent skills.',
              '首个工作区版本：设计变量、明暗主题、React 组件、页面模式、Registry 和智能体技能。',
            )}
          </p>
        </>
      )
    case 'colors':
      return (
        <>
          <p>
            {t(
              'Use semantic colors for interfaces. Switch theme to inspect dark values.',
              '界面优先使用语义色，切换主题查看暗色值。',
            )}
          </p>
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
          <Code>color: var(--w9-color-primary);</Code>
          <a href="/design.json" download>
            DTCG JSON ↓
          </a>
        </>
      )
    case 'spacing':
      return (
        <>
          <a href="#layout">
            {t('Compare Product UI and Brand UI spacing', '比较产品与品牌界面的间距')}
          </a>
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
      )
    case 'radius':
      return (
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
      )
    case 'icons':
      return (
        <>
          <p>Lucide · 16 / 20 / 24 px</p>
          <div className="w9-row">
            {pages.map(({ key, icon: Icon }) => (
              <Icon key={key} />
            ))}
          </div>
          <Code>{`import { Server } from 'lucide-react'\n<Server size={20} aria-hidden />`}</Code>
        </>
      )
    case 'accessibility':
      return (
        <>
          <p>
            {t(
              'Target WCAG 2.2 AA. Keep focus visible, name every control and pair status colors with text. Test keyboard traversal, 200% zoom and reduced motion.',
              '以 WCAG 2.2 AA 为目标。保留焦点轮廓，提供控件名称，用文字补充状态色。测试键盘操作、200% 缩放与减少动态效果。',
            )}
          </p>
          <a href="#dialog">Dialog →</a>
        </>
      )
    case 'registry':
      return (
        <>
          <a href="/registry.json">registry.json</a>
          <Code>{`npx shadcn@latest add ${typeof window !== 'undefined' ? window.location.origin : ''}/r/app-card.json`}</Code>
          <p>
            {t(
              'Each item installs its own source file. Install the package dependencies and import @websoft9/styles/theme.css once.',
              '每个条目安装独立源码文件。请安装相关依赖并全局引入一次 @websoft9/styles/theme.css。',
            )}
          </p>
          <div className="listing">
            {registryNames.map((name) => (
              <a key={name} href={`/r/${name}.json`}>
                {name}
              </a>
            ))}
          </div>
        </>
      )
    case 'skills':
      return (
        <>
          <p>
            <a href="/design-rules.json" download>
              {t('Design rules for agents', '智能体设计规则')} (JSON)
            </a>
          </p>
          {['design', 'marketing', 'dashboard', 'accessibility'].map((s) => (
            <p key={s}>
              <a href={`/websoft9-${s}.md`} download="SKILL.md">
                websoft9-{s} ↓
              </a>
            </p>
          ))}
        </>
      )
  }
}
