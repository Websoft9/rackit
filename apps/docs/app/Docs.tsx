'use client'
import { memo, useEffect, useRef, useState } from 'react'
import { Dialog, DropdownMenu as Drop } from 'radix-ui'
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
} from 'lucide-react'
import { Button } from '@websoft9/ui'
import { Websoft9Mark } from '@websoft9/brand'
import { Stack, Illustration } from './Art'
import Link from 'next/link'
import { pages, Content } from './catalog'
import { domains, domainFor, legacyUrl, ancestors, resources } from './navigation'
const DocumentBody = memo(Content)
const byKey = new Map(pages.map((page) => [page.key, page]))
function Github() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.23c-3.34.72-4.04-1.42-4.04-1.42-.55-1.38-1.34-1.75-1.34-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.1-.78.42-1.31.76-1.61-2.66-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.6-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.3c0 .32.22.7.83.58A12 12 0 0 0 12 0Z" />
    </svg>
  )
}
export default function Docs({
  id = 'overview',
  expandAll = false,
}: {
  id?: string
  expandAll?: boolean
}) {
  const home = id === 'overview'
  const pageSource = byKey.get(id)
  const domain = home ? domains[0] : domainFor(id)
  const category = domain.groups.find((g) => g.links.includes(id))
  const [dark, setDark] = useState(false),
    [menu, toggle] = useState(false),
    [search, show] = useState(false),
    [query, type] = useState(''),
    [expanded, expand] = useState<string[]>(
      expandAll ? domain.groups.map((g) => g.en) : category ? [category.en] : [],
    ),
    [toc, setToc] = useState<{ id: string; text: string; level: number }[]>([]),
    [activeHeading, setActiveHeading] = useState('')
  const main = useRef<HTMLElement>(null)
  const article = useRef<HTMLElement>(null)
  const menuTrigger = useRef<HTMLButtonElement>(null)
  const sidebar = useRef<HTMLElement>(null)
  const sidebarStateKey = `rackit-sidebar:${domain.id}`
  useEffect(() => {
    if (!expandAll) return
    try {
      const stored: unknown = JSON.parse(sessionStorage.getItem(sidebarStateKey) ?? 'null')
      if (Array.isArray(stored))
        expand(
          stored.filter(
            (en): en is string =>
              typeof en === 'string' && domain.groups.some((group) => group.en === en),
          ),
        )
    } catch {
      // Ignore malformed sidebar state.
    }
  }, [domain, expandAll, sidebarStateKey])
  const toggleGroup = (en: string, closed: boolean) => {
    const next = closed ? [...expanded, en] : expanded.filter((key) => key !== en)
    expand(next)
    if (expandAll) sessionStorage.setItem(sidebarStateKey, JSON.stringify(next))
  }
  useEffect(() => {
    function redirectHash() {
      if (!home || !location.hash) return
      const destination = legacyUrl(location.hash.slice(1))
      if (destination) location.replace(destination)
    }
    function handle(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        show(true)
      }
      if (e.key === 'Escape' && menuTrigger.current?.getAttribute('aria-expanded') === 'true') {
        toggle(false)
        menuTrigger.current.focus()
      }
    }
    redirectHash()
    setDark(localStorage.theme === 'dark')
    window.addEventListener('hashchange', redirectHash)
    window.addEventListener('keydown', handle)
    return () => {
      window.removeEventListener('hashchange', redirectHash)
      window.removeEventListener('keydown', handle)
    }
  }, [home])
  useEffect(() => {
    if (menu) sidebar.current?.querySelector('a')?.focus()
    else sidebar.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' })
  }, [domain, id, menu])
  useEffect(() => {
    document.documentElement.lang = 'en'
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])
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
            !heading.closest('.demo, .w9-panel, .industrial-hero') &&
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
          let key = heading.id || base
          let suffix = 2
          while (used.has(key) || (!heading.id && document.getElementById(key))) {
            key = `${base}-${suffix++}`
          }
          used.add(key)
          heading.id = key
          return { id: key, text, level: heading.tagName === 'H3' ? 3 : 2 }
        })
      const hash = location.hash.slice(1)
      if (hash) {
        const target =
          document.getElementById(hash) ?? document.getElementById(hash.replace(/^doc-/, ''))
        if (target && root.contains(target)) target.scrollIntoView()
      }
      setToc(items)
      setActiveHeading((previous) =>
        items.some((item) => item.id === previous) ? previous : (items[0]?.id ?? ''),
      )
    })
    return () => cancelAnimationFrame(frame)
  }, [id])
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
      if (
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      )
        current = headings[headings.length - 1].id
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
  const storybook = process.env.NODE_ENV === 'production' ? '/storybook/' : 'http://localhost:6006/'
  const term = query.trim().toLowerCase()
  const matches = pages.filter((p) =>
    [p.title, p.url, domainFor(p.key).en].join(' ').toLowerCase().includes(term),
  )
  matches.sort((a, b) => Number(b.title.toLowerCase() === term) - Number(a.title.toLowerCase() === term))
  if (term)
    matches.push(...pages.filter((p) => !matches.includes(p) && p.search.toLowerCase().includes(term)))
  const children =
    pageSource && pages.filter((p) => p.url !== pageSource.url && p.url.startsWith(pageSource.url))
  const areaLinks = domains.map((d) => (
    <a
      key={d.id}
      href={d.url}
      aria-current={!home && domain === d ? 'true' : undefined}
      onClick={() => toggle(false)}
    >
      {d.en}
    </a>
  ))
  const resourcePages = resources.groups.flatMap((g) => g.links).map((key) => byKey.get(key)!)
  const headerLinks = (
    <nav className="domains" aria-label="Design areas">
      {areaLinks}
      <Drop.Root>
        <Drop.Trigger asChild>
          <button
            type="button"
            className="resources-trigger"
            aria-current={!home && domain === resources ? 'true' : undefined}
          >
            Resources
            <ChevronDown size={14} aria-hidden />
          </button>
        </Drop.Trigger>
        <Drop.Portal>
          <Drop.Content
            className="resources-menu"
            align="start"
            sideOffset={0}
            collisionPadding={12}
            aria-label="Resources"
          >
            {resourcePages.map(({ key, url, icon: Icon, title }) => (
              <Drop.Item asChild key={key}>
                <a href={url}>
                  <Icon aria-hidden />
                  {title}
                </a>
              </Drop.Item>
            ))}
            <Drop.Item asChild>
              <a href={storybook}>
                <BookOpen aria-hidden />
                Storybook
              </a>
            </Drop.Item>
          </Drop.Content>
        </Drop.Portal>
      </Drop.Root>
    </nav>
  )
  const domainLinks = (
    <nav className="domains" aria-label="Design areas">
      {areaLinks}
      <a
        href={resources.url}
        aria-current={!home && domain === resources ? 'true' : undefined}
        onClick={() => toggle(false)}
      >
        Resources
      </a>
    </nav>
  )
  return (
    <>
      <header className="bar">
        <button
          ref={menuTrigger}
          className="mobile icon"
          onClick={() => toggle(!menu)}
          aria-label="Menu"
          aria-expanded={menu}
        >
          {menu ? <X /> : <Menu />}
        </button>
        <a href="/" className="brand" onClick={() => toggle(false)}>
          <Websoft9Mark width={32} height={35} />
          Rackit
        </a>
        {headerLinks}
        <Dialog.Root
          open={search}
          onOpenChange={(v) => {
            show(v)
            type('')
          }}
        >
          <Dialog.Trigger className="search" aria-label="Search">
            <Search size={17} />
            <span>Search docs…</span>
            <kbd>⌘ K</kbd>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="w9-overlay" />
            <Dialog.Content aria-describedby={undefined} className="w9-dialog find">
              <Dialog.Title>Search docs</Dialog.Title>
              <Dialog.Close className="w9-close" aria-label="Close">
                <X />
              </Dialog.Close>
              <input
                autoFocus
                placeholder="Search pages…"
                aria-label="Query"
                value={query}
                onChange={(e) => type(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && matches[0]) {
                    location.href = matches[0].url
                    show(false)
                  }
                }}
              />
              {matches.map(({ key, url, icon: Icon, title }) => (
                <Dialog.Close asChild key={key}>
                  <a href={url}>
                    <Icon size={17} />
                    {title}
                    <small>{domainFor(key).en}</small>
                  </a>
                </Dialog.Close>
              ))}
              {matches.length === 0 && <p>No matching pages</p>}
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
      <aside ref={sidebar} className={menu ? 'open' : home ? 'home-menu' : ''}>
        {domainLinks}
        {!home && (
          <nav aria-label="Topics" key={domain.id}>
            <a className="area-title" href={domain.url} onClick={() => toggle(false)}>
              {domain.en}
            </a>
            {domain === resources ? (
              <section>
                {resourcePages.map(({ key: slug, title, url, icon: Icon }) => (
                  <Link
                    prefetch={false}
                    key={slug}
                    href={url}
                    onClick={() => toggle(false)}
                    aria-current={slug === id ? 'page' : undefined}
                  >
                    <Icon />
                    {title}
                  </Link>
                ))}
                <a href={storybook}>
                  <BookOpen />
                  Storybook
                </a>
              </section>
            ) : (
              domain.groups.map(({ en, links }) => {
                const closed = !expanded.includes(en)
                return (
                  <section key={en}>
                    <button
                      aria-expanded={!closed}
                      onClick={() => toggleGroup(en, closed)}
                    >
                      {en}
                      {closed ? <ChevronRight /> : <ChevronDown />}
                    </button>
                    {!closed && (
                      <>
                        {links.map((slug) => {
                          const { title, url, icon: Icon } = byKey.get(slug)!
                          return (
                            <Link
                              prefetch={false}
                              key={slug}
                              href={url}
                              onClick={() => toggle(false)}
                              aria-current={slug === id ? 'page' : undefined}
                            >
                              <Icon />
                              {title === en ? 'Overview' : title}
                            </Link>
                          )
                        })}
                      </>
                    )}
                  </section>
                )
              })
            )}
          </nav>
        )}
      </aside>
      <main ref={main} tabIndex={-1} className={home ? 'home' : undefined}>
        <div className="container">
          {id === 'overview' ? (
            <>
              <section className="hero">
                <div>
                  <h1>
                    <span className="text-w9-primary">Websoft9</span>
                    <br />
                    Design System
                  </h1>
                  <p>Shared foundations for Websoft9 products and brand experiences.</p>
                  <div className="w9-row">
                    <Button asChild>
                      <a href="/product/installation/">
                        Get started
                        <ArrowRight size={18} />
                      </a>
                    </Button>
                    <Button variant="outline" asChild>
                      <a href="/resources/ui-contexts/">
                        <Box size={18} />
                        Choose a UI
                      </a>
                    </Button>
                  </div>
                </div>
                <Stack />
              </section>
              <section className="explore">
                <h2>Explore the system</h2>
                <div className="cards">
                  {domains.map(({ id: key, url, en, description }) => (
                    <a key={key} href={url}>
                      <Illustration id={key} />
                      <div>
                        <h3>
                          {en}
                          <ArrowUpRight size={19} />
                        </h3>
                        <p>{description}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </section>
              <section className="explore">
                <h2>
                  <a href={resources.url}>Resources</a>
                </h2>
                <div className="listing">
                  {pages
                    .filter((p) => ['brand', 'registry', 'skills'].includes(p.key))
                    .map(({ key, url, icon: Icon, title }) => (
                      <a href={url} key={key}>
                        <Icon />
                        {title}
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
                  <a href="/">Home</a>
                  {pageSource &&
                    ancestors(pageSource.url).map((parent) => (
                      <span key={parent.url} className="crumb">
                        <ChevronRight size={15} />
                        <a href={parent.url}>{parent.title}</a>
                      </span>
                    ))}
                </div>
                <h1>{pageSource?.title}</h1>
                <DocumentBody key={id} id={id} dark={dark} />
                {pageSource?.url === domain.url
                  ? domain.id !== 'brand' &&
                    domain.groups.map((g) => (
                      <section key={g.en}>
                        <h2>{g.en}</h2>
                        <div className="topic-list">
                          {g.links.map((key) => {
                            const p = byKey.get(key)!
                            return (
                              <a key={key} href={p.url}>
                                {p.title === g.en ? 'Overview' : p.title}
                              </a>
                            )
                          })}
                        </div>
                      </section>
                    ))
                  : children &&
                    children.length > 0 && (
                      <div className="topic-list">
                        {children.map((p) => (
                          <a key={p.key} href={p.url}>
                            {p.title}
                          </a>
                        ))}
                      </div>
                    )}
                {pageSource && (
                  <footer className="doc-meta">
                    <span>
                      Last updated at{' '}
                      <time dateTime={pageSource.updated}>
                        {new Intl.DateTimeFormat('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          timeZone: 'UTC',
                        }).format(new Date(pageSource.updated))}
                      </time>
                    </span>
                    <a
                      href={`https://github.com/Websoft9/rackit/edit/main/docs/${pageSource.path}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Edit on GitHub
                      <ArrowUpRight size={15} aria-hidden />
                    </a>
                  </footer>
                )}
              </article>
              {toc.length > 0 && (
                <nav className="page-toc" aria-label="On this page">
                  <h2>On this page</h2>
                  <ul>
                    {toc.map((item) => (
                      <li key={item.id}>
                        <a
                          href={'#' + item.id}
                          className={item.level === 3 ? 'depth-3' : undefined}
                          aria-current={activeHeading === item.id ? 'location' : undefined}
                        >
                          {item.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          )}
        </div>
        <footer className="site-footer">
          <div className="footer-meta">
            <span>
              © 2026 Rackit powered by{' '}
              <a className="footer-inline" href="https://www.websoft9.com">
                Websoft9
              </a>
              .
            </span>
            <nav className="footer-contribute" aria-label="Contribute">
              <a href="https://github.com/Websoft9/rackit/blob/main/specs/governance.md">
                Contributing
              </a>
              <a href="https://github.com/Websoft9/rackit/issues/new/choose">Report an issue</a>
              <a href="https://github.com/Websoft9/rackit/issues/new?template=consumer-feedback.md">
                Consumer feedback
              </a>
              <a href="https://github.com/Websoft9/rackit/blob/main/LICENSE">License</a>
            </nav>
          </div>
        </footer>
      </main>
    </>
  )
}
