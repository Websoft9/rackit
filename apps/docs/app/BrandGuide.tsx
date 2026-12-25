import { Button, Table } from '@websoft9/ui'
import { DeploymentStatus } from '@websoft9/components'
import shared from '../.content/shared.json'

const { culture, positioning } = shared

export function BrandGuide({ page, zh }: { page: string; zh: boolean }) {
  const t = (en: string, cn: string) => (zh ? cn : en)
  const locale = zh ? 'zh' : 'en'
  if (page === 'brand-culture') {
    const [mission, ...statements] = culture.statements
    return (
      <>
        <p>
          <a href="/brand/identity/introduction/">{t('Current product positioning', '当前产品定位')}</a>{' '}
          · {positioning.statement[locale]}
        </p>
        <div className="mission">
          <span>{mission.label[locale]}</span>
          <strong>{mission[locale]}</strong>
        </div>
        <p>
          <a href={culture.source}>
            {t('Source: Websoft9 About (Chinese)', '来源：Websoft9 官网「关于我们」')} ↗
          </a>{' '}
          ·{' '}
          {t(
            'English text is a working translation of the Chinese statements.',
            '本页企业表述保留中文原文，英文为参考译文。',
          )}
        </p>
        <dl className="brand-statements">
          {statements.map((item) => (
            <div key={item.label.en}>
              <dt>{item.label[locale]}</dt>
              <dd>{item[locale]}</dd>
            </div>
          ))}
        </dl>
      </>
    )
  }
  if (page === 'brand-style')
    return (
      <>
        <Table
          label={t('Capitalization examples', '大小写示例')}
          columns={zh ? ['类型', '避免', '建议'] : ['Type', 'Avoid', 'Use']}
          rows={[
            [t('Headline', '标题'), 'Deploy Your First App', 'Deploy your first app'],
            [t('Button', '按钮'), 'START FREE TRIAL', 'Start free trial'],
            [t('Names', '品牌名'), 'WebSoft9, Postgresql', 'Websoft9, PostgreSQL'],
            [t('Technical terms', '技术术语'), 'Cpu, Https, Api', 'CPU, HTTPS, API'],
            [t('Identifiers', '标识符'), 'Web-01, Db_Host', <code>web-01, DB_HOST</code>],
          ]}
        />
      </>
    )
  if (page === 'brand-blocks')
    return (
      <>
        <div className="mission" data-w9="marketing">
          <span>Websoft9 · PostgreSQL</span>
          <strong>{t('Run PostgreSQL on your own server', '在自己的服务器上运行 PostgreSQL')}</strong>
          <span>
            {t(
              'Explore the app catalog and compare versions before setup.',
              '配置之前，先浏览应用目录并对比版本。',
            )}
          </span>
          <Button asChild>
            <a href="/product/templates/marketplace/">{t('Browse apps', '浏览应用')}</a>
          </Button>
        </div>
        <h2>{t('Compose a landing page', '组合落地页')}</h2>
        <Table
          label={t('Marketing blocks', '营销区块')}
          columns={
            zh ? ['区块', '用户问题', '设计要求'] : ['Block', 'Visitor question', 'Design decision']
          }
          rows={
            zh
              ? [
                  ['Header / Footer', '我在哪里？', '品牌标志与可预测的导航。'],
                  ['Hero', '它能帮我做什么？', '一句具体收益和一个主要入口。'],
                  ['FeatureGrid', '有什么依据？', '每项能力对应一个实际任务。'],
                  ['Pricing', '费用如何计算？', '从同一来源读取金额、币种和周期。'],
                  ['FAQ', '有什么限制？', '提前解释前提条件和支持范围。'],
                  ['CTA', '下一步是什么？', '链接文案准确描述目标页。'],
                ]
              : [
                  ['Header / Footer', 'Where am I?', 'Keep identity and navigation recognizable.'],
                  ['Hero', 'What can I do?', 'Lead with one outcome and destination.'],
                  ['FeatureGrid', 'How does it work?', 'Connect each capability to a real task.'],
                  ['Pricing', 'What will it cost?', 'Read price, currency and period together.'],
                  ['FAQ', 'What are the limits?', 'State prerequisites and support boundaries.'],
                  ['CTA', 'What happens next?', 'Name the destination in the link.'],
                ]
          }
        />
      </>
    )
  return (
    <>
      <div className="w9-grid">
        <div className="mission" data-w9="marketing">
          <span>Marketing UI</span>
          <strong>{t('Explore PostgreSQL', '了解 PostgreSQL')}</strong>
          <Button asChild>
            <a href="/marketing/">{t('Explore marketing blocks', '查看营销区块')}</a>
          </Button>
        </div>
        <div data-w9="product" className="product-example w9-panel">
          <b>Product UI</b>
          <div className="w9-row">
            <strong>PostgreSQL 17</strong>
            <DeploymentStatus status="Running" label={zh ? '运行中' : 'Running'} />
          </div>
          <code>web-01 · CPU 32%</code>
          <a href="/product/">{t('Browse product controls', '查看产品控件')} →</a>
        </div>
      </div>
      <h2>{t('A shared foundation, two tasks', '共享基础，两类任务')}</h2>
      <Table
        label={t('Choosing a UI', '界面类型对比')}
        columns={zh ? ['维度', '营销界面', '产品界面'] : ['Decision', 'Marketing UI', 'Product UI']}
        rows={
          zh
            ? [
                ['目标', '认识、比较、选择', '配置、操作、恢复'],
                ['密度', '宽松，聚焦单一行动', '紧凑，便于反复扫描'],
                ['表达', '大标题、插画与证据', '稳定布局、精确状态和单位'],
                [
                  '稳定性',
                  '区块可随活动调整，保留入口和事实',
                  '保留键盘行为、位置和 API；破坏性变更提供迁移',
                ],
                ['data-w9', 'marketing', 'product'],
              ]
            : [
                ['Goal', 'Discover, compare, choose', 'Configure, operate, recover'],
                ['Density', 'Generous space, one main action', 'Compact, easy to scan repeatedly'],
                [
                  'Expression',
                  'Headlines, imagery and evidence',
                  'Predictable layout, precise states and units',
                ],
                [
                  'Stability',
                  'Campaign layouts can vary. Preserve destinations and claims.',
                  'Keep focus, placement and APIs stable. Document breaking changes.',
                ],
                ['data-w9', 'marketing', 'product'],
              ]
        }
      />
    </>
  )
}
