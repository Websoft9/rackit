'use client'
import { useEffect, useRef, useState } from 'react'
import { Dialog } from 'radix-ui'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  ChevronDown,
  Search,
  Menu,
  Moon,
  Sun,
  Languages,
  X,
  Box,
  BookOpen,
} from 'lucide-react'
import { Button } from '@websoft9/ui'
import { Stack, Illustration } from './Art'
import { cards, pages, groups, Content } from './catalog'
import uiPackage from '../../../packages/ui/package.json'
function Github() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.23c-3.34.72-4.04-1.42-4.04-1.42-.55-1.38-1.34-1.75-1.34-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.1-.78.42-1.31.76-1.61-2.66-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.6-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.3c0 .32.22.7.83.58A12 12 0 0 0 12 0Z" />
    </svg>
  )
}
export default function Page() {
  const [id, setId] = useState('overview'),
    [dark, setDark] = useState(false),
    [zh, setZh] = useState(false),
    [menu, toggle] = useState(false),
    [search, show] = useState(false),
    [query, type] = useState(''),
    [collapsed, fold] = useState<string[]>(() => groups.map(([key]) => key))
  const main = useRef<HTMLElement>(null)
  const current = pages.find((p) => p.key === id),
    group = groups.find((g) => g[0] === id)
  const t = (en: string, cn: string) => (zh ? cn : en)
  useEffect(() => {
    function navigate() {
      const key = location.hash.slice(1) || 'overview'
      setId(key)
      toggle(false)
      show(false)
      window.scrollTo(0, 0)
      if (location.hash) main.current?.focus({ preventScroll: true })
    }
    function handle(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        show(true)
      }
      if (e.key === 'Escape') toggle(false)
    }
    navigate()
    setDark(localStorage.theme === 'dark')
    setZh(localStorage.lang === 'zh')
    window.addEventListener('hashchange', navigate)
    window.addEventListener('keydown', handle)
    return () => {
      window.removeEventListener('hashchange', navigate)
      window.removeEventListener('keydown', handle)
    }
  }, [])
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document.documentElement.lang = zh ? 'zh-CN' : 'en'
  }, [dark, zh])
  const matches = pages.filter((p) =>
    [p.key, p.name, p.title, p.en, p.zh].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  )
  return (
    <>
      <header className="bar">
        <button
          className="mobile icon"
          onClick={() => toggle(!menu)}
          aria-label="Menu"
          aria-expanded={menu}
        >
          {menu ? <X /> : <Menu />}
        </button>
        <a href="#overview" className="brand">
          <img src="/mark.svg" alt="" width="32" height="35" />
          Websoft9
        </a>
        <span className="product">Design System</span>
        <a className="version" href="#changelog">
          v{uiPackage.version}
        </a>
        <Dialog.Root
          open={search}
          onOpenChange={(v) => {
            show(v)
            type('')
          }}
        >
          <Dialog.Trigger className="search" aria-label="Search">
            <Search size={17} />
            <span>{t('Search docs…', '搜索文档…')}</span>
            <kbd>⌘ K</kbd>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="w9-overlay" />
            <Dialog.Content aria-describedby={undefined} className="w9-dialog find">
              <Dialog.Title>{t('Search docs', '搜索文档')}</Dialog.Title>
              <Dialog.Close className="w9-close" aria-label="Close">
                <X />
              </Dialog.Close>
              <input
                autoFocus
                placeholder={t('Search pages…', '搜索页面…')}
                aria-label="Query"
                value={query}
                onChange={(e) => type(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && matches[0]) {
                    location.hash = matches[0].key
                    show(false)
                  }
                }}
              />
              {matches.map(({ key, icon: Icon, title, name, en, zh: cn }) => (
                <Dialog.Close asChild key={key}>
                  <a href={'#' + key}>
                    <Icon size={17} />
                    {t(title, name)}
                    <small>{t(en, cn)}</small>
                  </a>
                </Dialog.Close>
              ))}
              {matches.length === 0 && <p>{t('No matching pages', '未找到页面')}</p>}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
        <button
          className="icon"
          title={zh ? 'English' : '中文'}
          aria-label="Language"
          onClick={() => {
            localStorage.lang = zh ? 'en' : 'zh'
            setZh(!zh)
          }}
        >
          <Languages />
        </button>
        <button
          className="icon"
          aria-label="Theme"
          onClick={() => {
            localStorage.theme = dark ? 'light' : 'dark'
            setDark(!dark)
          }}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        <a className="icon github" href="https://github.com/Websoft9" aria-label="Websoft9 on GitHub">
          <Github />
        </a>
      </header>
      {menu && <button className="scrim" aria-label="Close menu" onClick={() => toggle(false)} />}
      <aside className={menu ? 'open' : ''}>
        <nav>
          {groups.map(([key, en, cn, links]) => {
            const closed = collapsed.includes(key)
            return (
              <section key={key}>
                <button
                  aria-expanded={!closed}
                  onClick={() => fold(closed ? collapsed.filter((k) => k !== key) : [...collapsed, key])}
                >
                  {t(en, cn)}
                  {closed ? <ChevronRight /> : <ChevronDown />}
                </button>
                {!closed &&
                  links.map(([slug, title, name, Icon]) => (
                    <a
                      key={slug}
                      href={'#' + slug}
                      onClick={() => toggle(false)}
                      aria-current={slug === id ? 'page' : undefined}
                    >
                      <Icon />
                      {t(title, name)}
                    </a>
                  ))}
              </section>
            )
          })}
        </nav>
      </aside>
      <main ref={main} tabIndex={-1}>
        <div className="container">
          {id === 'overview' ? (
            <>
              <section className="hero">
                <div>
                  <h1>
                    <span className="text-w9-primary">Websoft9</span>
                    <br />
                    {t('Design System', '设计系统')}
                  </h1>
                  <p>
                    {t(
                      'Shared foundations for Websoft9 products and brand experiences.',
                      '用共享的设计基础，构建 Websoft9 产品界面与品牌体验。',
                    )}
                  </p>
                  <div className="w9-row">
                    <Button asChild>
                      <a href="#installation">
                        {t('Get started', '开始使用')}
                        <ArrowRight size={18} />
                      </a>
                    </Button>
                    <Button variant="outline" asChild>
                      <a href="#ui-contexts">
                        <Box size={18} />
                        {t('Choose a UI', '选择界面类型')}
                      </a>
                    </Button>
                  </div>
                </div>
                <Stack />
              </section>
              <section className="explore">
                <h2>{t('Explore the system', '探索设计系统')}</h2>
                <div className="cards">
                  {cards.map(([key, en, cn, desc, intro]) => (
                    <a key={key} href={'#' + key}>
                      <Illustration id={key} />
                      <div>
                        <h3>
                          {t(en, cn)}
                          <ArrowUpRight size={19} />
                        </h3>
                        <p>{t(desc, intro)}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </section>
              <section className="explore">
                <h2>{t('Resources', '资源')}</h2>
                <div className="listing">
                  {pages
                    .filter((p) => p.id === 'resources' || p.key === 'brand')
                    .map(({ key, icon: Icon, title, name }) => (
                      <a href={'#' + key} key={key}>
                        <Icon />
                        {t(title, name)}
                        <ArrowRight />
                      </a>
                    ))}
                  <a
                    href={
                      process.env.NODE_ENV === 'production' ? '/storybook/' : 'http://localhost:6006/'
                    }
                  >
                    <BookOpen />
                    Storybook
                    <ArrowUpRight />
                  </a>
                </div>
              </section>
            </>
          ) : (
            <article className="doc">
              <div className="crumb">
                <a href="#overview">{t('Overview', '概览')}</a>
                {current && (
                  <>
                    <ChevronRight size={15} />
                    <a href={'#' + current.id}>{t(current.en, current.zh)}</a>
                  </>
                )}
              </div>
              <h1>{current ? t(current.title, current.name) : group ? t(group[1], group[2]) : '404'}</h1>
              {group ? (
                <div className="listing">
                  {pages
                    .filter((p) => p.id === id)
                    .map(({ key, title, name, icon: Icon }) => (
                      <a href={'#' + key} key={key}>
                        <Icon />
                        {t(title, name)}
                        <ArrowRight />
                      </a>
                    ))}
                </div>
              ) : (
                <Content key={id} id={id} dark={dark} zh={zh} />
              )}
            </article>
          )}
        </div>
      </main>
    </>
  )
}
