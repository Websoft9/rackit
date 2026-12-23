import { useState } from 'react'
import { Button, Select } from '@websoft9/ui'
import { DeploymentStatus } from '@websoft9/components'
import { positioning, terms } from '../../../specs/design-rules.json'

const labels = [
  ['en', 'Deploy'],
  ['zh-CN', terms.Deploy],
  ['de', 'Bereitstellen'],
  ['fr', 'Déployer'],
  ['ja', 'デプロイ'],
  ['ar', 'نشر'],
] as const

function ProductMessages() {
  const [count, setCount] = useState(1)
  const singular = new Intl.PluralRules('en').select(count) === 'one'
  return (
    <>
      <label className="w9-row locale-count">
        Backup count
        <Select value={count} onChange={(event) => setCount(Number(event.target.value))}>
          {[0, 1, 3].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </Select>
      </label>
      <div data-w9="product" className="w9-grid context-comparison" aria-live="polite">
        <section className="w9-panel" lang="en">
          {count > 0 && <DeploymentStatus status="Failed" label="Failed" />}
          <strong>
            {!count
              ? 'No backups failed on web-01.'
              : singular
                ? '1 backup failed on web-01.'
                : `${count} backups failed on web-01.`}
          </strong>
          {count > 0 && <span>Disk full. Free up space and retry.</span>}
        </section>
        <section className="w9-panel" lang="zh-CN">
          {count > 0 && <DeploymentStatus status="Failed" label={terms.Failed} />}
          <strong>{count ? `web-01 上有 ${count} 个备份失败。` : 'web-01 上没有备份失败。'}</strong>
          {count > 0 && <span>磁盘已满。请释放空间后重试。</span>}
        </section>
      </div>
      <p>
        Use the same status code in both views. Translate its label and the entire recovery message
        together.
      </p>
      <p>
        <a href="#terminology">Cloud terminology</a> · <a href="#formats">Dates &amp; prices</a> ·{' '}
        <a href="/applications/">Try the console</a>
      </p>
    </>
  )
}

export function LocaleExamples({ page }: { page: string }) {
  if (page === 'product-localization')
    return (
      <div lang="en">
        <ProductMessages />
      </div>
    )
  if (page === 'brand-localization')
    return (
      <div lang="en">
        <p>
          Keep both management domains in the headline. The call to action opens the sample app catalog.
          Visitors choose a template before configuring a deployment.
        </p>
        <div className="w9-grid context-comparison">
          <section className="w9-panel" data-w9="marketing" lang="en">
            <h2>{positioning.headline.en}</h2>
            <Button asChild>
              <a href="/landing/?locale=en#catalog">Explore apps</a>
            </Button>
          </section>
          <section className="w9-panel" data-w9="marketing" lang="zh-CN">
            <h2>{positioning.headline.zh}</h2>
            <Button asChild>
              <a href="/landing/?locale=zh#catalog">浏览应用</a>
            </Button>
          </section>
        </div>
        <p>
          Each link sets the demo catalog language. Check the destination and the next step in both
          languages.
        </p>
      </div>
    )
  return (
    <div lang="en">
      <p>
        English is the source for design decisions. Applications own their translations and locale
        settings.
      </p>
      <nav aria-label="Documentation language" className="w9-row">
        <a href="/#internationalization">English original</a>
        <a href="/?translation=zh#internationalization" lang="zh-CN" hrefLang="zh-CN">
          中文参考译文
        </a>
      </nav>
      <h2>One action, six labels</h2>
      <div className="w9-row" data-w9="product">
        {labels.map(([lang, label]) => (
          <Button key={lang} lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} disabled>
            {label}
          </Button>
        ))}
      </div>
      <p>
        Use natural widths and a font with local glyphs. Keep normal letter spacing for Chinese and
        Japanese. Test line breaks with real translations.
      </p>
      <h2>Mixed direction</h2>
      <p lang="ar" dir="rtl">
        فشل النشر على الخادم <bdi dir="ltr">web-01</bdi>. تحقق من المنفذ <bdi dir="ltr">443</bdi>.
      </p>
      <p>Read the message from the right. The server ID and port keep their original order.</p>
      <p>
        <a href="#brand-localization">Brand localization</a> ·{' '}
        <a href="#product-localization">Product localization</a>
      </p>
    </div>
  )
}
