import sections from '../../../docs/sections.json'
import entries from '../.content/pages.json'

// Section IDs remain stable for exported URLs and legacy hash links.
const section = (id: string) => sections.find((s) => s.id === id)!
const keys = (id: string) => entries.filter((p) => p.section === id).map((p) => p.key)
const group = (en: string, zh: string, links: string[]) => ({ en, zh, links })
const contents = (id: string) => ({ ...section(id), links: keys(id) })
const resources = { ...section('resources'), links: [...keys('resources'), 'changelog'] }
const cloud = [
  'app-card',
  'deployment-status',
  'resource-usage',
  'operations',
  'object-identity',
  'object-picker',
  'status-indicator',
  'operation-timeline',
]
const visualization = ['chart', 'time-range-selector']
const controls = keys('components').filter(
  (key) => ![...cloud, ...visualization, 'product-localization', 'product-introduction'].includes(key),
)
const shared = [
  'button',
  'input',
  'field',
  'textarea',
  'checkbox',
  'alert',
  'switch',
  'badge',
  'dialog',
  'tabs',
  'accordion',
]

export const domains = [
  {
    ...section('brand-system'),
    description: 'Get to know Websoft9 through its values, voice and visual identity.',
    descriptionZh: '了解 Websoft9 的价值观、品牌语气和视觉识别。',
    groups: [
      group('Identity', '品牌理念', [
        'brand-introduction',
        'brand-culture',
        'introduction',
        'design-principles',
        'visual-directions',
      ]),
      group('Messaging', '品牌表达', ['brand-voice', 'brand-style']),
      group(
        'Visual identity',
        '视觉识别',
        keys('brand-system').filter(
          (key) => !['brand-introduction', 'brand-culture', 'brand-voice', 'brand-style'].includes(key),
        ),
      ),
    ],
  },
  {
    ...section('brand-ui'),
    description: 'Build websites and landing pages that help people compare and choose.',
    descriptionZh: '构建官网与落地页，帮助访客比较和选择产品。',
    groups: [
      group('Overview', '概览', ['marketing-introduction', 'installation', 'ui-contexts']),
      group('Foundations', '设计基础', [
        'design-tokens',
        'colors',
        'typography',
        'layout',
        'spacing',
        'brand-imagery',
        'accessibility',
      ]),
      group('Components', '组件', shared),
      group(
        'Blocks',
        '区块',
        keys('brand-ui').filter(
          (key) =>
            ![
              'marketing-introduction',
              'brand-localization',
              'marketing',
              'marketing-patterns',
            ].includes(key),
        ),
      ),
      group('Patterns', '设计模式', ['marketing-patterns', 'brand-localization']),
      group('Templates', '页面模板', ['marketing', 'reference-pages']),
      resources,
    ],
  },
  {
    ...section('components'),
    description: 'Design consoles and workflows for managing applications and infrastructure.',
    descriptionZh: '设计管理应用和基础设施的控制台与操作流程。',
    groups: [
      group('Overview', '概览', ['product-introduction', 'installation', 'ui-contexts']),
      contents('foundations'),
      group('Components', '组件', controls),
      group('Cloud components', '云组件', cloud),
      contents('objects'),
      contents('workflows'),
      group('Data visualization', '数据可视化', visualization),
      group('Content', '内容规范', [...keys('content'), 'product-localization']),
      contents('patterns'),
      resources,
    ],
  },
]

// Direct links open shared guides in Product UI and identity assets in Brand.
const [brand, marketing, product] = domains
const defaults = new Map<string, (typeof domains)[number]>()
for (const area of [marketing, product, brand]) {
  defaults.set(area.id, area)
  for (const topic of area.groups) {
    for (const key of topic.links) defaults.set(key, area)
  }
}
defaults.set('start', brand)

export function domainFor(key: string, preferred?: string) {
  const area = domains.find((d) => d.id === preferred)
  if (area?.groups.some((g) => g.links.includes(key))) return area
  return defaults.get(key) ?? product
}
