import type { ReactNode } from 'react'
import { Download } from 'lucide-react'
import {
  Websoft9Logo,
  Websoft9LogoStacked,
  Websoft9Mark,
  Websoft9Wordmark,
} from '@websoft9/brand'
import { AppCard, DeploymentStatus, ResourceUsage } from '@websoft9/components'
import { documents } from '../.content'
import type { MDXComponents } from 'mdx/types'
import { Button, Table, Tabs } from '@websoft9/ui'
import design from '@websoft9/tokens/design.json'
import uiPackage from '../../../packages/ui/package.json'
import shared from '../.content/shared.json'
import { Stack } from './Art'
import { BrandGuide } from './BrandGuide'
import { BrandColorSwatch, BrandPalette } from './BrandColors'
import { LocaleExamples } from './LocaleExamples'
import { MarkdownHeaderCell, MarkdownTable } from './MarkdownTable'
import { ObjectGuide } from './ObjectGuide'
import { Pattern } from './Patterns'
import { PrincipleExamples } from './PrincipleExamples'

import './guide.css'
import { IndustrialHero } from './Industrial'
import { IllustrationGallery } from './Illustrations'
import { IconGallery } from './IconGallery'
import { DomainIconGallery } from './DomainIconGallery'
import { ElementGallery, PatternGallery, ElementComposition } from './Elements'
import { DiagramGallery } from './Diagrams'
import { EmailSignatureExample } from './TemplateExamples'

const { terms } = shared
const { context: modes, dark, light, duration, text } = design
const palette = { light, dark }

const app = { name: 'PostgreSQL', version: '17', status: 'Running' } as const

export function AppIdentity({ zh, view }: { zh: boolean; view: 'marketplace' | 'dashboard' }) {
  const servers = [
    { ...app, server: 'web-01', cpu: 32 },
    { name: 'Redis', version: '8', status: 'Updating', server: 'db-02', cpu: 62 },
  ] as const
  const status = (value: (typeof servers)[number]['status']) => (
    <DeploymentStatus status={value} label={zh ? terms[value] : value} />
  )
  return (
    <div data-w9={view === 'marketplace' ? 'marketing' : 'product'} className="identity-example">
      {view === 'marketplace' ? (
        <div className="w9-grid">
          {servers.map((item) => (
            <AppCard key={item.server} name={item.name} version={item.version}>
              {status(item.status)}
            </AppCard>
          ))}
          <AppCard name="Nginx" version="1.28" />
        </div>
      ) : (
        <>
          <div className="server-table">
            <Table
              label={zh ? '服务器' : 'Servers'}
              columns={zh ? ['服务器', '应用', '状态', 'CPU'] : ['Server', 'App', 'Status', 'CPU']}
              rows={servers.map((item) => [
                item.server,
                `${item.name} ${item.version}`,
                status(item.status),
                <ResourceUsage label="CPU" value={item.cpu} />,
              ])}
            />
          </div>
          <div className="server-cards">
            {servers.map((item) => (
              <AppCard key={item.server} name={item.name} version={item.version}>
                <div className="w9-row">
                  <code>{item.server}</code>
                  {status(item.status)}
                </div>
                <ResourceUsage label="CPU" value={item.cpu} />
              </AppCard>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export function ContextComparison({ zh }: { zh: boolean }) {
  const t = (en: string, cn: string) => (zh ? cn : en)
  const contexts = ['product', 'marketing', 'documentation'] as const
  const labels = ['Product UI', 'Marketing UI', t('Documentation', '文档')]
  const dimension = (token: { $value: { value: number; unit: string } }) =>
    `${token.$value.value}${token.$value.unit}`
  return (
    <>
      <p>
        {t(
          'Both sections use the same Button, typeface, action colors and focus ring. Change data-w9 when the task changes. The light or dark theme stays in effect.',
          '两个区域共用按钮、字体、操作色和焦点环。任务改变时切换 data-w9，明暗主题保持不变。',
        )}
      </p>
      <div className="w9-grid context-comparison">
        <section data-w9="product" className="w9-panel">
          <code>Product UI · product</code>
          <h2 className="w9-title">PostgreSQL · web-01</h2>
          <DeploymentStatus status="Running" label={zh ? terms.Running : 'Running'} />
          <ResourceUsage label="CPU" value={32} />
          <Button asChild>
            <a href="/product/templates/dashboard/">{t('View dashboard', '查看控制台')}</a>
          </Button>
        </section>
        <section data-w9="marketing" className="w9-panel">
          <code>Marketing UI · marketing</code>
          <h2 className="w9-title">
            {t('Choose a database for your next project', '为下一个项目选择合适的数据库')}
          </h2>
          <p>
            {t(
              'Compare PostgreSQL and Redis in the app marketplace.',
              '在应用市场比较 PostgreSQL 和 Redis。',
            )}
          </p>
          <Button asChild>
            <a href="/product/templates/marketplace/">{t('Explore apps', '浏览应用')}</a>
          </Button>
        </section>
      </div>
      <h2>{t('Context tokens', '场景变量')}</h2>
      <Table
        label={t('Context tokens', '场景变量')}
        columns={['Token', ...labels]}
        rows={[
          ['data-w9', ...contexts],
          ...(['body', 'title', 'display', 'action'] as const).map((key) => [
            `text-${key}`,
            ...contexts.map((c) => dimension(modes[c].text[key])),
          ]),
          ['leading-body', ...contexts.map((c) => modes[c].leading.body.$value)],
          ['size-control', ...contexts.map((c) => dimension(modes[c].size.control))],
          ['space-md', ...contexts.map((c) => dimension(modes[c].space.md))],
          ['space-section', ...contexts.map((c) => dimension(modes[c].space.section))],
          ['radius-lg', ...contexts.map((c) => dimension(modes[c].radius.lg))],
        ]}
      />
      <p>
        {t(
          'Use the --w9- prefix in CSS. Control height is a minimum. Give text room to wrap.',
          'CSS 变量使用 --w9- 前缀。控件高度为最小值，请为文字换行留出空间。',
        )}
      </p>
    </>
  )
}

function guideBlocks(page: string, zh: boolean) {
  const t = (en: string, cn: string) => (zh ? cn : en)
  const instant = '2026-05-14T08:30:00Z'
  return {
    table: MarkdownTable,
    th: MarkdownHeaderCell,
    IndustrialHero,
    PrincipleExamples,
    ContextComparison: () => <ContextComparison zh={zh} />,
    Pattern: () => <Pattern id={page} zh={zh} />,
    ObjectGuide: () => <ObjectGuide page={page} zh={zh} />,
    LocaleExamples: () => <LocaleExamples page={page} />,
    Capitalization: () => <BrandGuide page="brand-style" zh={zh} />,
    Blocks: () => <BrandGuide page="brand-blocks" zh={zh} />,
    CompareUI: () => <BrandGuide page="ui-contexts" zh={zh} />,
    BrandColorSwatch,
    BrandPalette,
    IllustrationGallery,
    IconGallery,
    DomainIconGallery,
    ElementGallery,
    PatternGallery,
    ElementComposition,
    DiagramGallery,
    EmailSignatureExample,
    PackageVersion: () => (
      <>
        <p>
          {t('Workspace UI package version', '工作区 UI 软件包版本')} <code>{uiPackage.version}</code>
        </p>
      </>
    ),
    LogoGallery: () => {
      const download = (href: string, en: string, zhLabel: string) => (
        <a
          className="logo-download"
          download
          href={href}
          aria-label={t(`Download ${en}`, `下载${zhLabel}`)}
          title={t('Download logo', '下载标志')}
        >
          <Download size={18} aria-hidden="true" />
        </a>
      )
      const tile = (
        key: string,
        title: string,
        note: string | null,
        href: string,
        en: string,
        zhLabel: string,
        preview: ReactNode,
        dark = false,
      ) => (
        <figure className="logo-tile" key={key}>
          <div
            className={`logo-stage${dark ? ' is-dark' : ''}`}
            style={{
              background: dark
                ? palette.dark.surface.$value.hex
                : palette.light.surface.$value.hex,
            }}
          >
            {preview}
            {download(href, en, zhLabel)}
          </div>
          <figcaption>
            <strong>{title}</strong>
            {note ? <span>{note}</span> : null}
          </figcaption>
        </figure>
      )
      return (
        <>
          <div className="logo-primary">
            <figure className="logo-tile">
              <div
                className="logo-stage"
                style={{ background: palette.light.surface.$value.hex }}
              >
                <Websoft9Logo width={200} height={50} title="Websoft9" />
                {download('/websoft9.svg', 'horizontal logo', '横版标志')}
              </div>
              <figcaption>
                <strong>{t('Horizontal lockup', '横版组合')}</strong>
                <span>{t('Primary form on light surfaces.', '浅色背景上的主要形态。')}</span>
              </figcaption>
            </figure>
            <figure className="logo-tile">
              <div
                className="logo-stage is-dark"
                style={{
                  background: palette.dark.surface.$value.hex,
                  color: palette.dark.ink.$value.hex,
                }}
              >
                <span className="logo-dark-lockup">
                  <Websoft9Mark width={40} height={43} />
                  <span>Websoft9</span>
                </span>
                {download('/mark.svg', 'symbol', '图形标志')}
              </div>
              <figcaption>
                <strong>{t('On dark surfaces', '深色背景')}</strong>
                <span>
                  {t('Gradient symbol with high-contrast text.', '渐变图形搭配高对比文字。')}
                </span>
              </figcaption>
            </figure>
          </div>
          <h2>{t('Lockups', '组合形态')}</h2>
          <div className="logo-variants">
            {tile(
              'stacked',
              t('Stacked', '上下排列'),
              t('Square and vertical layouts.', '方形与竖向布局。'),
              '/websoft9-stacked.svg',
              'stacked logo',
              '上下排列标志',
              <Websoft9LogoStacked width={120} height={85} title="Websoft9" />,
            )}
            {tile(
              'wordmark',
              t('Wordmark', '字标'),
              t('When the symbol already appears nearby.', '图标已在附近出现时使用。'),
              '/websoft9-wordmark.svg',
              'wordmark',
              '字标',
              <Websoft9Wordmark width={176} height={32} title="Websoft9" />,
            )}
            {tile(
              'symbol',
              t('Symbol', '图形'),
              t('Favicon, app icon and compact navigation.', '图标、应用图标和紧凑导航。'),
              '/mark.svg',
              'symbol logo',
              '图形标志',
              <Websoft9Mark width={48} height={52} title="Websoft9 symbol" />,
            )}
          </div>
          <h2>{t('Color variants', '颜色版本')}</h2>
          <div className="logo-variants is-four">
            {tile(
              'black',
              t('Black', '黑色'),
              null,
              '/websoft9-black.svg',
              'black horizontal logo',
              '黑色横版标志',
              <Websoft9Logo width={140} height={35} tone="black" title="Websoft9" />,
            )}
            {tile(
              'white',
              t('White', '白色'),
              null,
              '/websoft9-white.svg',
              'white horizontal logo',
              '白色横版标志',
              <Websoft9Logo width={140} height={35} tone="white" title="Websoft9" />,
              true,
            )}
            {tile(
              'symbol-black',
              t('Symbol · black', '图形 · 黑色'),
              null,
              '/mark-black.svg',
              'black symbol',
              '黑色图形',
              <Websoft9Mark width={44} height={48} tone="black" />,
            )}
            {tile(
              'symbol-white',
              t('Symbol · white', '图形 · 白色'),
              null,
              '/mark-white.svg',
              'white symbol',
              '白色图形',
              <Websoft9Mark width={44} height={48} tone="white" />,
              true,
            )}
          </div>
          <h2>{t('Clear space and scale', '安全留白与缩放')}</h2>
        <div className="logo-scale">
          {[24, 40, 64].map((size) => (
            <div key={size}>
              <div style={{ padding: size / 4 }}>
                <Websoft9Mark width={size} height={Math.round((size * 128) / 118)} />
              </div>
              <code>
                {size} px · {size / 4} px
              </code>
            </div>
          ))}
        </div>
        <p>
          {t(
            'Symbol width · clear space per side. These sizes illustrate the ratio. Check legibility at the actual display size.',
            '图形宽度 · 单侧留白。示例用于说明比例，交付前请按实际显示尺寸确认清晰度。',
          )}
        </p>
        <Table
          label={t('Logo placement', '标志应用场景')}
          columns={zh ? ['场景', '使用方式'] : ['Context', 'Placement']}
          rows={
            zh
              ? [
                  ['官网首页', '首次出现用完整横版标志。背景复杂时放在纯色面板上。'],
                  ['控制台导航', '空间紧凑时用图形标志。图标链接需提供“Websoft9 首页”等可访问名称。'],
                  ['合作伙伴', '双方标志均保持原比例和独立留白。未经授权不得合成联合标识。'],
                  ['应用市场', '第三方应用使用其自身标志，缺失时使用通用图标。'],
                ]
              : [
                  [
                    'Website',
                    'Introduce the full horizontal logo. Use a solid panel over busy backgrounds.',
                  ],
                  [
                    'Console navigation',
                    'Use the symbol in tight spaces. Give an icon-only link a name such as “Websoft9 home”.',
                  ],
                  [
                    'Partners',
                    'Preserve each logo’s proportions and clear space. Obtain approval before creating a combined mark.',
                  ],
                  [
                    'Marketplace',
                    'Use the app publisher’s artwork or a generic fallback for missing logos.',
                  ],
                ]
          }
        />
        </>
      )
    },
    ThemeComparison: () => (
      <>
        <div className="w9-grid">
          {(['light', 'dark'] as const).map((theme) => (
            <div
              key={theme}
              className="w9-panel"
              style={{
                background: palette[theme].surface.$value.hex,
                color: palette[theme].ink.$value.hex,
              }}
            >
              <strong style={{ fontSize: 'var(--w9-text-title)' }}>Websoft9</strong>
              <p>{t('Choose an app to deploy.', '选择要部署的应用。')}</p>
              <Button
                asChild
                style={{
                  background: palette[theme].primary.$value.hex,
                  color: palette[theme]['on-primary'].$value.hex,
                }}
              >
                <a href="/product/templates/marketplace/">{t('Browse apps', '浏览应用')}</a>
              </Button>
              <p>
                <code>primary · {palette[theme].primary.$value.hex}</code>
              </p>
            </div>
          ))}
        </div>
      </>
    ),
    Layers: () => (
      <>
        <div className="brand-stage">
          <div>
            <strong>{t('From app to server', '从应用到服务器')}</strong>
            <span>
              {t(
                'Use layered shapes to explain how app, runtime and infrastructure fit together. Label the layers in text when their order matters.',
                '用分层图形说明应用、运行环境与基础设施之间的关系。顺序重要时，用文字标注各层。',
              )}
            </span>
          </div>
          <Stack />
        </div>
      </>
    ),
    Interaction: () => (
      <>
        <div className="demo">
          <Tabs
            key={zh ? 'zh' : 'en'}
            label={t('Deployment', '部署')}
            items={{
              [t('Settings', '设置')]: (
                <>
                  <Button disabled>{t('Deploy app', '部署应用')}</Button>
                  <p>{t('Select a server to enable deployment.', '选择服务器后即可部署。')}</p>
                </>
              ),
              [t('History', '历史')]: t('No deployments yet.', '暂无部署记录。'),
            }}
          />
          <Button asChild variant="outline">
            <a href="/product/components/button/">{t('Explore button states', '查看按钮状态')}</a>
          </Button>
          <p>
            {t(
              'Hover or focus the link. Keyboard focus has a visible outline. Hover feedback takes ',
              '悬停或聚焦链接。键盘焦点有清晰轮廓。悬停反馈时长为 ',
            )}
            {duration.fast.$value.value} ms{t(' with motion enabled.', '（已开启动效时）。')}
          </p>
        </div>
      </>
    ),
    TypeScale: () => (
      <>
        {Object.entries(text).map(([key, token]) =>
          typeof token !== 'string' ? (
            <div className="type-sample" key={key}>
              <code>
                {key} · {token.$value.value}
                {token.$value.unit}
              </code>
              <p style={{ fontSize: `var(--w9-text-${key})` }}>
                {t('Websoft9 Cloud Apps', 'Websoft9 云应用')}
              </p>
            </div>
          ) : null,
        )}
      </>
    ),
    ErrorExample: () => (
      <>
        <div className="demo">
          <strong>{t('Changes to web-01 were not saved.', 'web-01 的更改未保存。')}</strong>
          <p>
            {t(
              'Port 443 is in use. Choose another port.',
              '端口 443 已被占用。请选择其他端口。',
            )}
          </p>
          <code>{t('Action: Change port', '操作：更改端口')}</code>
        </div>
      </>
    ),
    Terms: () => (
      <>
        <Table
          label={t('Cloud terms', '云产品术语')}
          columns={['English', '中文']}
          rows={Object.entries(terms).map(([en, cn]) => [
            <span lang="en">{en}</span>,
            <span lang="zh-CN">{cn}</span>,
          ])}
        />
      </>
    ),
    Formats: () => (
      <>
        <div className="w9-grid">
          {['en-US', 'zh-CN'].map((locale) => {
            const price = new Intl.NumberFormat(locale, {
              style: 'currency',
              currency: 'USD',
              currencyDisplay: 'code',
            }).format(29)
            return (
              <div className="w9-panel" lang={locale} key={locale}>
                <strong>{locale}</strong>
                <br />
                <code>{instant}</code>
                <p>
                  <time dateTime={instant}>
                    {new Intl.DateTimeFormat(locale, {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                      timeZone: 'UTC',
                    }).format(new Date(instant))}{' '}
                    UTC
                  </time>
                </p>
                <code>29 · USD</code>
                <p>{locale === 'en-US' ? `${price} per month` : `每月 ${price}`}</p>
                <small>
                  {locale === 'en-US'
                    ? 'Sample data. Use the billing system’s amount, currency and period.'
                    : '仅为示例。金额、币种和周期以计费系统为准。'}
                </small>
              </div>
            )
          })}
        </div>
      </>
    ),
  }
}
export function Article({
  page,
  zh,
  components,
}: {
  page: string
  zh: boolean
  components?: MDXComponents
}) {
  const Body = documents[page]
  return <Body components={{ ...guideBlocks(page, zh), ...components }} />
}
export function Guide({ page, zh }: { page: string; zh: boolean }) {
  return (
    <div className="guide">
      <Article page={page} zh={zh} />
    </div>
  )
}
