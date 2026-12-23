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
  X,
  Box,
  BookOpen,
  History,
  Package,
} from 'lucide-react'
import { Button } from '@websoft9/ui'
import { Stack, Illustration } from './Art'
import { cards, pages, groups, Content } from './catalog'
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
    [collapsed, fold] = useState<string[]>(() => groups.map(([key]) => key)),
    [toc, setToc] = useState<{ id: string; text: string; level: number }[]>([]),
    [activeHeading, setActiveHeading] = useState('')
  const main = useRef<HTMLElement>(null)
  const article = useRef<HTMLElement>(null)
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
    setZh(new URLSearchParams(location.search).get('translation') === 'zh')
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
  useEffect(() => {
    if (id === 'overview') {
      setToc([])
      setActiveHeading('')
      return
    }
    const frame = requestAnimationFrame(() => {
      const root = article.current
      if (!root) return
      const used = new Set<string>()
      const items = Array.from(root.querySelectorAll<HTMLElement>('h2, h3'))
        .filter((heading) => {
          const context = heading.closest('[data-w9]')
          return (
            !heading.closest('.demo, .w9-panel') &&
            !heading.classList.contains('w9-title') &&
            (!context || context === document.body)
          )
        })
        .filter((heading) => heading.textContent?.trim())
        .map((heading, index) => {
          const text = heading.textContent!.trim()
          const base =
            text
              .toLowerCase()
              .replace(/[^\p{L}\p{N}]+/gu, '-')
              .replace(/^-+|-+$/g, '') || `section-${index + 1}`
          let key = heading.id || `doc-${base}`
          let suffix = 2
          while (used.has(key) || (!heading.id && document.getElementById(key))) {
            key = `doc-${base}-${suffix++}`
          }
          used.add(key)
          heading.id = key
          return { id: key, text, level: heading.tagName === 'H3' ? 3 : 2 }
        })
      setToc(items)
      setActiveHeading((previous) =>
        items.some((item) => item.id === previous) ? previous : (items[0]?.id ?? ''),
      )
    })
    return () => cancelAnimationFrame(frame)
  }, [id, zh, dark])
  useEffect(() => {
    if (toc.length === 0) return
    const update = () => {
      const headings = toc
        .map((item) => document.getElementById(item.id))
        .filter((heading): heading is HTMLElement => Boolean(heading))
      if (headings.length === 0) return
      const bar = document.querySelector('.bar')?.getBoundingClientRect().bottom ?? 72
      let current = headings[0].id
      for (const heading of headings)
        if (heading.getBoundingClientRect().top <= bar + 56) current = heading.id
      setActiveHeading((previous) => (previous === current ? previous : current))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [toc])
  const jumpTo = (targetId: string) => {
    const target = document.getElementById(targetId)
    if (!target) return
    const bar = document.querySelector('.bar')?.getBoundingClientRect().height ?? 72
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - bar - 24,
      behavior: reduce ? 'auto' : 'smooth',
    })
    setActiveHeading(targetId)
  }
  const storybook =
    process.env.NODE_ENV === 'production' ? '/storybook/' : 'http://localhost:6006/'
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
          Rackit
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
          aria-label="Theme"
          onClick={() => {
            localStorage.theme = dark ? 'light' : 'dark'
            setDark(!dark)
          }}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        <a
          className="icon github"
          href="https://github.com/Websoft9/rackit"
          aria-label="Rackit on GitHub"
        >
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
                {!closed && (
                  <>
                    {links.map(([slug, title, name, Icon]) => (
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
                    {key === 'resources' && (
                      <>
                        <a
                          href="#brand"
                          onClick={() => toggle(false)}
                          aria-current={id === 'brand' ? 'page' : undefined}
                        >
                          <Package />
                          {t('Logo & downloads', '标志与下载')}
                        </a>
                        <a href={storybook} onClick={() => toggle(false)}>
                          <BookOpen />
                          Storybook
                          <ArrowUpRight className="external" />
                        </a>
                        <a
                          href="#changelog"
                          onClick={() => toggle(false)}
                          aria-current={id === 'changelog' ? 'page' : undefined}
                        >
                          <History />
                          {t('Changelog', '更新日志')}
                        </a>
                      </>
                    )}
                  </>
                )}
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
                  <a href={storybook}>
                    <BookOpen />
                    Storybook
                    <ArrowUpRight />
                  </a>
                </div>
              </section>
            </>
          ) : (
            <div className="doc-layout">
              <article ref={article} className="doc">
                <div className="crumb">
                  <a href="#overview">{t('Overview', '概览')}</a>
                  {current && (
                    <>
                      <ChevronRight size={15} />
                      <a href={'#' + current.id}>{t(current.en, current.zh)}</a>
                    </>
                  )}
                </div>
                {zh && (
                  <a lang="en" href={'/#' + id}>
                    English original
                  </a>
                )}
                <h1>
                  {current ? t(current.title, current.name) : group ? t(group[1], group[2]) : '404'}
                </h1>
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
              {toc.length > 0 && (
                <nav className="page-toc" aria-label={t('On this page', '本页内容')}>
                  <h2>{t('On this page', '本页内容')}</h2>
                  <ul>
                    {toc.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          className={item.level === 3 ? 'depth-3' : undefined}
                          aria-current={activeHeading === item.id ? 'location' : undefined}
                          onClick={() => jumpTo(item.id)}
                        >
                          {item.text}
                        </button>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          )}
        </div>
        <footer className="site-footer">
          <div className="footer-inner">
            <div className="footer-brand">
              <a href="#overview" className="brand">
                <img src="/mark.svg" alt="" width="28" height="31" />
                Rackit
              </a>
              <p>
                {t(
                  'Foundations, components and patterns for Websoft9 products and brand experiences.',
                  '面向 Websoft9 产品与品牌体验的基础规范、组件和页面模式。',
                )}
              </p>
            </div>
            <nav className="footer-nav" aria-label={t('Footer', '页脚')}>
              <div>
                <h2>{t('Documentation', '文档')}</h2>
                <a href="#installation">{t('Installation', '安装')}</a>
                <a href="#colors">{t('Foundations', '设计基础')}</a>
                <a href="#button">{t('Components', '组件')}</a>
                <a href="#workflows">{t('Patterns', '页面模式')}</a>
              </div>
              <div>
                <h2>{t('Resources', '资源')}</h2>
                <a href={storybook}>Storybook</a>
                <a href="#registry">Registry</a>
                <a href="#skills">{t('Agent skills', '智能体技能')}</a>
                <a href="#changelog">{t('Changelog', '更新日志')}</a>
              </div>
              <div>
                <h2>{t('Project', '项目')}</h2>
                <a href="https://github.com/Websoft9/rackit/tree/main/apps/docs">
                  {t('Page source', '页面源码')}
                </a>
                <a href="https://github.com/Websoft9/rackit/issues">
                  {t('Contribute', '参与贡献')}
                </a>
                <a href="https://github.com/Websoft9/rackit/blob/main/LICENSE">License</a>
              </div>
            </nav>
          </div>
          <div className="footer-meta">
            <span>
              © 2026 Rackit powered by{' '}
              <a className="footer-inline" href="https://www.websoft9.com">
                Websoft9
              </a>
              .
            </span>
            <a href="https://github.com/Websoft9/rackit">GitHub</a>
          </div>
        </footer>
      </main>
    </>
  )
}
