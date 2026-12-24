'use client'
import { useEffect, useState } from 'react'
import { Languages, Moon, Sun } from 'lucide-react'
import { Button } from '@websoft9/ui'
import { Landing } from './Landing'
import { Applications } from './Applications'
import type { Copy } from './Shared'
import './reference.css'

export function Reference({ product }: { product: boolean }) {
  const [zh, language] = useState(false)
  const [dark, theme] = useState(false)
  const t: Copy = (en, cn) => (zh ? cn : en)
  useEffect(() => {
    const locale = new URLSearchParams(location.search).get('locale')
    if (locale === 'en' || locale === 'zh') localStorage.lang = locale
    language(localStorage.lang === 'zh')
    theme(localStorage.theme === 'dark')
  }, [])
  useEffect(() => {
    document.documentElement.lang = zh ? 'zh-CN' : 'en'
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark, zh])
  return (
    <div className="reference" data-w9={product ? 'product' : 'marketing'}>
      <div className="ref-tools" data-w9="product">
        <a href="/resources/reference-pages/">← {t('Design system', '设计系统')}</a>
        <span>{t('Interactive demo · sample data', '交互演示 · 示例数据')}</span>
        <Button
          variant="ghost"
          aria-label={t('Language', '语言')}
          onClick={() => {
            localStorage.lang = zh ? 'en' : 'zh'
            const url = new URL(location.href)
            if (url.searchParams.has('locale')) {
              url.searchParams.set('locale', localStorage.lang)
              history.replaceState(history.state, '', url)
            }
            language(!zh)
          }}
        >
          <Languages size={17} />
          {zh ? 'EN' : '中文'}
        </Button>
        <Button
          variant="ghost"
          aria-label={t('Theme', '主题')}
          onClick={() => {
            localStorage.theme = dark ? 'light' : 'dark'
            theme(!dark)
          }}
        >
          {dark ? <Sun size={17} /> : <Moon size={17} />}
        </Button>
      </div>
      {product ? <Applications t={t} zh={zh} /> : <Landing t={t} />}
    </div>
  )
}
