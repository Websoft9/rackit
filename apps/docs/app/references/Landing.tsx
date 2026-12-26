import { ArrowRight, Boxes, Server, Activity, CircleCheck } from 'lucide-react'
import { Button } from '@websoft9/ui'
import { Header, Hero, FeatureGrid, Pricing, FAQ, CTA, Footer } from '@websoft9/blocks'
import { Stack } from '../Art'
import shared from '../../.content/shared.json'
import { localized } from '../localized'
import { AppIcon, names, Status, templates, Wordmark, type PageProps } from './Shared'

const { positioning } = shared

export function Landing({ t }: PageProps) {
  const consoleUrl = '/applications/'
  const explore = (
    <Button asChild>
      <a href="#catalog">
        {t('Explore apps', '浏览应用')}
        <ArrowRight size={18} />
      </a>
    </Button>
  )
  const monthly = new Intl.NumberFormat(t('en-US', 'zh-CN'), {
    style: 'currency',
    currency: 'USD',
    currencyDisplay: 'code',
    maximumFractionDigits: 0,
  })
  return (
    <div className="ref-landing" data-w9="marketing">
      <Header brand={<Wordmark />}>
        <a href="#catalog">{t('Apps', '应用')}</a>
        <a href="#how">{t('How it works', '工作原理')}</a>
        <a href="#cost">{t('Pricing', '价格')}</a>
        <a href="#faq">{t('FAQ', '常见问题')}</a>
        <Button asChild variant="outline">
          <a href={consoleUrl}>
            {t('Open demo', '打开演示')}
            <ArrowRight size={16} />
          </a>
        </Button>
      </Header>
      <main>
        <div className="ref-banner">
          <div className="ref-width">
            <Hero
              title={t(localized(positioning.headline, false), localized(positioning.headline, true))}
              description={t(
                'See which apps run on each server, check resource usage and investigate failed deployments in Websoft9.',
                '在 Websoft9 中查看每台服务器上运行的应用、检查资源用量并排查部署故障。',
              )}
            >
              {explore}
            </Hero>
            <div className="ref-preview" data-w9="product">
              <div className="ref-window">
                <span />
                <span />
                <span />
                <small>Websoft9 / {t('Demo workspace', '演示工作区')}</small>
              </div>
              <div className="ref-heading">
                <strong>{t('Applications', '应用')}</strong>
                <small>{t('All servers', '全部服务器')}</small>
              </div>
              {names.slice(0, 3).map((name) => (
                <div key={name} className="ref-identity">
                  <AppIcon name={name} />
                  <div>
                    <strong>{name}</strong>
                    <small>{t(templates[name].en, templates[name].zh)}</small>
                  </div>
                  <Status state="Running" t={t} />
                </div>
              ))}
              <div className="ref-success">
                <CircleCheck size={19} />
                {t('Deployment complete', '部署完成')}
              </div>
            </div>
          </div>
        </div>
        <section className="ref-width" id="catalog">
          <h2>{t('What will you deploy?', '你想部署什么应用？')}</h2>
          <p>
            {t(
              'Try a self-hosted app in the demo panel. Choose a template and a sample server. No account required.',
              '在演示面板中体验自托管应用。选择模板和示例服务器即可，无需账号。',
            )}
          </p>
          <div className="ref-catalog">
            {names.map((name) => (
              <a
                key={name}
                className="ref-identity w9-panel"
                href={`${consoleUrl}?app=${encodeURIComponent(name)}`}
              >
                <AppIcon name={name} />
                <div>
                  <strong>{name}</strong>
                  <small>{t(templates[name].en, templates[name].zh)}</small>
                </div>
                <ArrowRight size={19} />
              </a>
            ))}
          </div>
        </section>
        <section className="ref-width" id="how">
          <div>
            <h2>{t('From template to running app', '从模板到运行中的应用')}</h2>
            <p>
              {t(
                'You control the server and its data. Websoft9 helps you deploy and monitor the software you choose.',
                '服务器和数据由你掌控。Websoft9 帮你部署和监控所选软件。',
              )}
            </p>
            <FeatureGrid
              features={[
                {
                  title: t('Choose a template', '选择模板'),
                  body: (
                    <>
                      <Boxes />
                      {t('Review the app and version before setup.', '配置前先查看应用及版本。')}
                    </>
                  ),
                },
                {
                  title: t('Select a server', '选择服务器'),
                  body: (
                    <>
                      <Server />
                      {t(
                        'Name the instance and choose a connected server.',
                        '为实例命名，并选择已连接的服务器。',
                      )}
                    </>
                  ),
                },
                {
                  title: t('Check the result', '查看结果'),
                  body: (
                    <>
                      <Activity />
                      {t(
                        'Inspect CPU usage or retry a failed health check.',
                        '查看 CPU 用量，或在健康检查失败后重试。',
                      )}
                    </>
                  ),
                },
              ]}
            />
          </div>
          <Stack />
        </section>
        <section className="ref-width" id="cost">
          <h2>{t('Compare sample plans', '比较示例方案')}</h2>
          <p>
            {t(
              'Illustrative prices for this demo only. Hosting is separate. No purchase or payment is available.',
              '价格仅用于演示，不含服务器费用。此处不提供购买或付款。',
            )}
          </p>
          <Pricing
            plans={[1, 3].map((n) => ({
              name: t(n === 1 ? 'One server' : 'Three servers', `${n} 台服务器`),
              price: t(`${monthly.format(10 * n)} / month`, `${monthly.format(10 * n)} / 月`),
              action: (
                <span>
                  {t(
                    n === 1 ? 'A single project workspace' : 'Separate web, data and automation hosts',
                    n === 1 ? '单个项目工作区' : '网站、数据与自动化分开部署',
                  )}
                </span>
              ),
            }))}
          />
        </section>
        <section className="ref-width" id="faq">
          <h2>{t('Frequently asked questions', '常见问题')}</h2>
          <FAQ
            items={[
              {
                question: t('Do I need a cloud account?', '需要云账号吗？'),
                answer: t(
                  'The demo uses sample servers. For a real deployment, connect a server you manage first.',
                  '演示使用示例服务器。真实部署前，需先连接你管理的服务器。',
                ),
              },
              {
                question: t('Will this demo change my infrastructure?', '演示会修改我的基础设施吗？'),
                answer: t(
                  'All changes stay in this page. Reload the console to restore the original sample data.',
                  '所有更改仅在当前页面生效，刷新控制台即可恢复初始示例数据。',
                ),
              },
              {
                question: t('How do I investigate a failed deployment?', '如何排查部署失败？'),
                answer: t(
                  'In the demo, filter by Failed, choose Manage for Nextcloud and inspect the health check before retrying.',
                  '在演示中按失败筛选，管理 Nextcloud，查看健康检查结果后再重试。',
                ),
              },
            ]}
          />
        </section>
        <div className="ref-width ref-cta">
          <CTA title={t('Try your first deployment', '尝试首次部署')}>{explore}</CTA>
        </div>
      </main>
      <Footer>
        <Wordmark />
        <a href="/resources/reference-pages/">{t('Design system', '设计系统')}</a>
      </Footer>
    </div>
  )
}
