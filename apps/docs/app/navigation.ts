import entries from '../.content/pages.json'

const byKey = new Map(entries.map((p) => [p.key, p]))
const byUrl = new Map(entries.map((p) => [p.url, p]))

export function docUrl(key: string) {
  const page = byKey.get(key)
  if (!page) throw Error(`Unknown document: ${key}`)
  return page.url
}

export function ancestors(url: string) {
  const parts = url.split('/').filter(Boolean)
  return parts
    .slice(0, -1)
    .map((_, i) => byUrl.get('/' + parts.slice(0, i + 1).join('/') + '/'))
    .filter((p) => p !== undefined)
}

// The first folder selects the area. Each subdirectory has an optional index.
function area(id: string) {
  const root = byUrl.get(`/${id}/`)!
  const groups = new Map<string, { en: string; order: number; links: string[] }>()
  for (const page of entries) {
    if (!page.url.startsWith(root.url) || page === root) continue
    const path = page.url.slice(root.url.length, -1)
    const folder = path.split('/')[0]
    const index = byUrl.get(`${root.url}${folder}/`)
    const nested =
      path.includes('/') || page.path.endsWith('/index.mdx') || page.path.endsWith('/index.md')
    let en = 'Overview'
    let order = 0
    if (page.group) {
      en = page.group
      order = page.order
    } else if (nested) {
      en = index?.title ?? folder.replaceAll('-', ' ')
      order = index?.order ?? 1000
    }
    const group = groups.get(en) ?? { en, order, links: [] as string[] }
    if (page === index && nested && (!page.group || page.title === en)) group.links.unshift(page.key)
    else group.links.push(page.key)
    groups.set(en, group)
  }
  return {
    id,
    url: root.url,
    en: root.title,
    description: root.description,
    groups: [...groups.values()].sort((a, b) => a.order - b.order),
  }
}

export const domains = ['brand', 'marketing', 'product'].map(area)
export const resources = area('resources')
const areas = [...domains, resources]

export function domainFor(key: string) {
  const url = docUrl(key)
  return areas.find((d) => url.startsWith(d.url))!
}

// Only the former home and /docs/ entry points interpret a hash as a page.
const oldGroups = new Map(
  Object.entries({
    overview: '/',
    start: '/resources/',
    'brand-system': '/brand/',
    'brand-ui': '/marketing/',
    components: '/product/',
    foundations: '/product/foundations/',
    objects: '/product/objects/',
    workflows: '/product/patterns/',
    patterns: '/product/templates/',
    content: '/product/content/',
    resources: '/resources/',
  }),
)

export function legacyUrl(raw: string, preferred?: string | null) {
  const parts = raw.split('/')
  const key = parts.length === 2 && oldGroups.has(parts[0]) ? parts[1] : raw
  const url = byKey.get(key)?.url ?? oldGroups.get(key)
  if (url && (parts.length === 2 ? parts[0] : preferred) === 'brand-ui') {
    const marketing = url.replace(/^\/product\//, '/marketing/')
    if (byUrl.has(marketing)) return marketing
  }
  return url
}
