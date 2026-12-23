import { Button, Table } from '@websoft9/ui'
import { DeploymentStatus } from '@websoft9/components'
import guidance from '../../../specs/design-rules.json'

export function BrandGuide({ page, zh }: { page: string; zh: boolean }) {
  const t = (en: string, cn: string) => (zh ? cn : en)
  const locale = zh ? 'zh' : 'en'
  if (page === 'brand-culture') {
    const [mission, ...statements] = guidance.culture.statements
    return (
      <>
        <p>
          <a href="#brand-introduction">{t('Current product positioning', '当前产品定位')}</a> ·{' '}
          {guidance.positioning.statement[locale]}
        </p>
        <div className="mission">
          <span>{mission.label[locale]}</span>
          <strong>{mission[locale]}</strong>
        </div>
        <p>
          <a href={guidance.culture.source}>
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
        <h2>{t('Our design interpretation', '设计解读')}</h2>
        <ul>
          <li>
            {t(
              'Explain the prerequisites for the task. State whether the user needs a connected account or a server they manage.',
              '说明任务的前提条件，明确用户需要连接账号，还是需要自己管理的服务器。',
            )}
          </li>
          <li>
            {t(
              'Make relationships visible. Keep the publisher, hosting provider and platform distinct on app pages.',
              '说明各方关系。应用页明确区分软件发布者、云服务商和平台。',
            )}
          </li>
          <li>
            {t(
              'Design for long-term use. Preserve familiar actions through upgrades and explain how to recover from errors.',
              '为长期使用而设计。升级时保留熟悉的操作路径，出错时提供恢复方法。',
            )}
          </li>
        </ul>
        <a href="#brand-voice">{t('Brand voice', '品牌语气')} →</a>
      </>
    )
  }
  if (page === 'brand-style')
    return (
      <>
        <h2>{t('Capitalization', '大小写')}</h2>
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
        <p>
          {t(
            'Capitalize the first word and proper nouns. Keep official feature names as published. Lowercase generic terms such as server or dashboard in running text. Reproduce code exactly.',
            '英文仅将首词和专名首字母大写，正式功能名沿用发布时的写法。正文中的 server、dashboard 等通用词小写。代码保持原样。',
          )}
        </p>
        <h2>{t('Punctuation and spacing', '标点与空格')}</h2>
        <p>
          {t(
            'Use periods for complete sentences and omit them from headings and buttons. Spell out “and” in prose. Use an ellipsis for work in progress: “Deploying…”',
            '完整句子用中文全角标点，标题和按钮末尾不加句号。中英文或数字之间留空格，例如“在 web-01 上部署 PostgreSQL 17”。持续状态用“部署中……”。',
          )}
        </p>
        <h2>{t('Numbers, abbreviations and lists', '数字、缩写与列表')}</h2>
        <p>
          {t(
            'Pair values with precise units: 10 GB, 32%, 150 ms. Expand unfamiliar abbreviations on first use. Start steps with parallel verbs: Choose a server, review settings, deploy the app.',
            '数值注明单位：10 GB、32%、150 ms。不常见缩写首次出现时写出全称。步骤使用平行动词结构：选择服务器、检查设置、部署应用。',
          )}
        </p>
        <div className="w9-row">
          <a href="#formats">{t('Dates & prices', '日期与价格')} →</a>
          <a href="#terminology">{t('Cloud terminology', '云产品术语')} →</a>
        </div>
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
            <a href="#marketplace">{t('Browse apps', '浏览应用')}</a>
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
        <p>
          <code>@websoft9/blocks</code> ·{' '}
          <a href="#marketing">{t('Marketing page example', '查看营销页示例')} →</a>
        </p>
      </>
    )
  return (
    <>
      <div className="w9-grid">
        <div className="mission" data-w9="marketing">
          <span>Brand UI</span>
          <strong>{t('Explore PostgreSQL', '了解 PostgreSQL')}</strong>
          <Button asChild>
            <a href="#brand-ui">{t('Explore marketing blocks', '查看营销区块')}</a>
          </Button>
        </div>
        <div data-w9="product" className="product-example w9-panel">
          <b>Product UI</b>
          <div className="w9-row">
            <strong>PostgreSQL 17</strong>
            <DeploymentStatus status="Running" label={zh ? '运行中' : 'Running'} />
          </div>
          <code>web-01 · CPU 32%</code>
          <a href="#components">{t('Browse product controls', '查看产品控件')} →</a>
        </div>
      </div>
      <h2>{t('A shared foundation, two tasks', '共享基础，两类任务')}</h2>
      <Table
        label={t('Choosing a UI', '界面类型对比')}
        columns={zh ? ['维度', '品牌界面', '产品界面'] : ['Decision', 'Brand UI', 'Product UI']}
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
      <p>
        {t(
          'A public app listing uses Brand UI. Its installed instances, billing and deletion controls use Product UI. Documentation keeps its reading layout. All three share typography, tokens and keyboard access.',
          '公开应用介绍使用品牌界面。已安装的实例、计费和删除操作使用产品界面。文档保留阅读布局。三者共享字体、设计变量和键盘访问要求。',
        )}
      </p>
      <a href="#foundations">{t('Shared foundations', '共享设计基础')} →</a>
    </>
  )
}
