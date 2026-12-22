import { useState } from 'react'
import { Button, Input, Select, Switch, Dialog, Tabs, Table, Badge } from '@websoft9/ui'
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
} from 'lucide-react'
import type { ReactNode } from 'react'
import palette from '@websoft9/tokens/palette.json'
import registryNames from '../public/items.json'
import uiPackage from '../../../packages/ui/package.json'
export const groups = [
  [
    'start',
    'Getting started',
    '开始使用',
    [
      ['overview', 'Overview', '概览', House],
      ['installation', 'Installation', '安装', Rocket],
      ['changelog', 'Changelog', '更新日志', History],
    ],
  ],
  [
    'foundations',
    'Foundations',
    '设计基础',
    [
      ['colors', 'Colors', '色彩', Palette],
      ['typography', 'Typography', '字体', Type],
      ['spacing', 'Spacing', '间距', MoveHorizontal],
      ['radius', 'Radius & shadows', '圆角与阴影', Blend],
      ['icons', 'Icons', '图标', Shapes],
      ['accessibility', 'Accessibility', '无障碍', Accessibility],
    ],
  ],
  [
    'components',
    'Components',
    '组件',
    [
      ['button', 'Button', '按钮', MousePointer2],
      ['input', 'Input & select', '输入与选择', TextCursorInput],
      ['switch', 'Switch', '开关', ToggleRight],
      ['badge', 'Badge', '徽章', Tag],
      ['dialog', 'Dialog', '对话框', PanelTop],
      ['tabs', 'Tabs', '标签页', PanelsTopLeft],
      ['table', 'Table', '表格', Table2],
      ['app-card', 'App card', '应用卡片', Box],
      ['deployment-status', 'Deployment status', '部署状态', CloudIcon],
      ['resource-usage', 'Resource usage', '资源使用', Server],
      ['operations', 'Operations', '运维工具', TerminalSquare],
    ],
  ],
  [
    'patterns',
    'Patterns',
    '页面模式',
    [
      ['marketing', 'Marketing', '营销页', PanelsTopLeft],
      ['dashboard', 'Dashboard', '控制台', LayoutDashboard],
      ['marketplace', 'Marketplace', '应用市场', ShoppingBag],
      ['customer-portal', 'Customer portal', '客户中心', UserRound],
      ['ai-chat', 'AI chat', 'AI 对话', MessagesSquare],
      ['documentation', 'Documentation', '文档', BookOpen],
    ],
  ],
  [
    'resources',
    'Resources',
    '资源',
    [
      ['brand', 'Brand assets', '品牌资产', Package],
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
    'Foundations',
    '设计基础',
    'Colors, typography, spacing, and the core principles of our design language.',
    '色彩、字体、间距和设计语言的基本原则。',
  ],
  [
    'components',
    'Components',
    '组件',
    'Accessible, reusable UI components built for Websoft9 products.',
    '可复用的无障碍界面组件。',
  ],
  [
    'patterns',
    'Patterns',
    '页面模式',
    'Ready-to-use layouts for common workflows and product experiences.',
    '常用工作流程与产品场景的组合布局。',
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
const servers: Parameters<typeof Cloud.Dashboard>[0]['servers'] = [
  { name: 'web-01', status: 'Running', cpu: 32 },
  { name: 'db-02', status: 'Updating', cpu: 62 },
]
const examples: Record<string, [ReactNode, string]> = {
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
    <Table
      label="Applications"
      columns={['App', 'Version']}
      rows={[
        ['PostgreSQL', '17'],
        ['Redis', '8'],
      ]}
    />,
    `<Table label="Applications" columns={['App','Version']} rows={[["Redis","8"]]} />`,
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
    <Cloud.ResourceUsage label="CPU" value={32} />,
    `<ResourceUsage label="CPU" value={32} />`,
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
    <Cloud.Dashboard servers={servers} />,
    `<Dashboard servers={[{name:'web-01',status:'Running',cpu:32}]} />`,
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
    <div className="w9-grid">
      {['Redis', 'PostgreSQL', 'Nginx'].map((name, i) => (
        <Cloud.AppCard key={name} name={name} version={['8', '17', '1.28'][i]} />
      ))}
    </div>,
    `<div className="w9-grid"><AppCard name="Redis" version="8" /></div>`,
  ],
  marketing: [
    <div data-w9="marketing">
      <Header brand="Websoft9">
        <a href="#marketplace">Apps</a>
      </Header>
      <Hero title="Deploy your first app" description="Choose an application and a cloud server.">
        <Button asChild>
          <a href="#marketplace">Browse apps</a>
        </Button>
      </Hero>
      <FeatureGrid
        features={[
          { title: 'Deploy', body: 'Choose a template.' },
          { title: 'Monitor', body: 'Track resource usage.' },
        ]}
      />
      <Pricing
        plans={[{ name: 'Community', price: 'Free', action: <a href="#installation">Install</a> }]}
      />
      <FAQ
        items={[{ question: 'Can I use my own server?', answer: 'Yes. Connect your existing server.' }]}
      />
      <CTA title="Ready to deploy?">
        <a href="#installation">Get started</a>
      </CTA>
      <Footer>© Websoft9</Footer>
    </div>,
    `<Hero title="Deploy your first app" description="Choose an application." />`,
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
  const packageName = ['button', 'input', 'dialog', 'tabs', 'switch', 'badge', 'table'].includes(id)
    ? 'ui'
    : id === 'marketing'
      ? 'blocks'
      : 'components'
  if (examples[id]) {
    const [preview, code] = examples[id]
    const names = [...new Set([...code.matchAll(/<([A-Z]\w+)/g)].map((m) => m[1]))]
    return (
      <>
        <h2>{t('Live preview', '实时预览')}</h2>
        <div className="demo">{preview}</div>
        <h2>{t('Usage', '用法')}</h2>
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
    case 'typography':
      return (
        <>
          {['display', 'title', 'body', 'sm'].map((k) => (
            <p key={k} style={{ fontSize: `var(--w9-text-${k})` }}>
              Websoft9 云应用 · {k}
            </p>
          ))}
          <Code>font: var(--w9-text-body)/1.6 var(--w9-font-sans);</Code>
        </>
      )
    case 'spacing':
      return (
        <>
          {['xs', 'sm', 'md', 'lg', 'xl'].map((k, i) => (
            <p key={k}>
              --w9-space-{k} · {[4, 8, 16, 24, 32][i]}px{' '}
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
    case 'brand':
      return (
        <>
          <div className="demo">
            <img
              width="220"
              src="/websoft9.svg"
              alt="Websoft9"
              style={{ background: 'white', height: 'auto', maxWidth: '100%' }}
            />
          </div>
          <a href="/websoft9.svg" download>
            Websoft9 SVG ↓
          </a>{' '}
          ·{' '}
          <a href="/mark.svg" download>
            Mark SVG ↓
          </a>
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
