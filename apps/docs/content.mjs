import { readdir, readFile, mkdir, writeFile, stat } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { compile } from '@mdx-js/mdx'
import { mdxPreset } from 'fumadocs-core/content/mdx/preset-bundler'
import { loader } from 'fumadocs-core/source'
import { parse } from 'yaml'
import { z } from 'zod'
import guidance from '../../specs/design-rules.json' with { type: 'json' }
import catalog from '../../specs/component-catalog.json' with { type: 'json' }
import translations from './app/rules.zh.json' with { type: 'json' }
import objects from './app/objects.zh.json' with { type: 'json' }

export const root = fileURLToPath(new URL('../../docs/', import.meta.url))
const out = new URL('./.content/', import.meta.url)
const metadata = z.strictObject({
  title: z.string().trim().min(1),
  titleZh: z.string().optional(),
  order: z.number().default(1000),
  icon: z.string().default('BookOpen'),
})

async function updatedAt(path) {
  try {
    const date = execFileSync('git', ['log', '-1', '--format=%cs', '--', `docs/${path}`], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    if (date) return date
  } catch {
    // Source archives may not include Git metadata.
  }
  return (await stat(root + path)).mtime.toISOString().slice(0, 10)
}

async function emit(name, text) {
  const file = new URL(name, out)
  if ((await readFile(file, 'utf8').catch(() => null)) !== text) await writeFile(file, text)
}

// Next and Storybook share the same compiled React modules and search data.
export async function buildContent() {
  await mkdir(out, { recursive: true })
  const sections = JSON.parse(await readFile(root + 'sections.json', 'utf8'))
  const options = await mdxPreset({
    rehypeCodeOptions: false,
    remarkImageOptions: false,
    remarkNpmOptions: false,
    remarkCodeTabOptions: false,
  })
  const files = []
  const imports = []
  const keys = new Set(['overview', ...sections.map((s) => s.id)])
  const searchText = new Map()
  const sources = new Map()
  const translatedSources = new Map()
  const paths = (await readdir(root, { recursive: true })).filter((p) => /\.mdx?$/.test(p)).sort()
  for (const path of paths) {
    const match = /^([a-z0-9-]+)\/([a-z0-9-]+)(\.zh)?\.mdx?$/.exec(path)
    if (!match || !sections.some((s) => s.id === match[1])) throw Error(`Invalid docs path: ${path}`)
    const [, section, slug, translation] = match
    if (slug === 'index') throw Error(`Reserved document slug: ${path}`)
    const key = slug + (translation || '')
    if (keys.has(key)) throw Error(`Duplicate document key: ${key}`)
    keys.add(key)
    const text = await readFile(root + path, 'utf8')
    const front = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(text)
    if (translation && front) throw Error(`Keep translated titles in the English file: ${path}`)
    const body = text.slice(front?.[0].length ?? 0)
    if (!body.trim()) throw Error(`Empty document: ${path}`)
    const result = await compile(
      { value: body, path: root + path },
      { ...options, format: path.endsWith('.md') ? 'md' : 'mdx' },
    )
    await emit(key + '.js', String(result))
    imports.push(`import Doc${imports.length} from './${key}.js'`)
    const { headings, contents } = result.data.structuredData
    searchText.set(key, [...headings, ...contents].map((item) => item.content).join(' '))
    const updated = await updatedAt(path)
    if (translation) {
      translatedSources.set(slug, { path, updated })
      continue
    }
    sources.set(key, { path, updated })
    files.push({
      type: 'page',
      path,
      data: {
        key,
        section,
        ...metadata.parse(parse(front?.[1] ?? ''), { error: (issue) => `${path}: ${issue.code}` }),
      },
    })
  }
  const pages = loader({
    baseUrl: '/docs',
    source: { files },
  }).getPages()
  const entries = pages.map(({ data, url, path }) => ({
    ...data,
    url: url + '/',
    path,
    updated: sources.get(data.key).updated,
    translation: translatedSources.get(data.key) ?? null,
    search: [searchText.get(data.key), searchText.get(data.key + '.zh'), ruleText(data.key)]
      .join(' ')
      .trim(),
  }))
  for (const key of searchText.keys())
    if (key.endsWith('.zh') && !searchText.has(key.slice(0, -3)))
      throw Error(`Missing English source: ${key}`)
  await emit('pages.json', JSON.stringify(entries.sort((a, b) => a.order - b.order)))
  await emit(
    'index.js',
    `${imports.join('\n')}\nexport const documents = {${Array.from(searchText.keys(), (key, i) => `'${key}':Doc${i}`).join(',')}}\n`,
  )
  await emit(
    'index.d.ts',
    `import type { MDXContent } from 'mdx/types'\nexport const documents: Record<string, MDXContent>\n`,
  )
}

function ruleText(key) {
  const rules = [...guidance.guides, ...guidance.rules].filter(
    (rule) => (rule.page ?? rule.component) === key,
  )
  const control = catalog.available.find(
    (item) => item.name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase() === key,
  )
  return [
    control?.use,
    objects.candidates[control?.name],
    ...rules.flatMap((rule) =>
      [rule, translations[rule.id]].flatMap((text) => [text?.when, text?.action, text?.check]),
    ),
  ]
    .filter(Boolean)
    .join(' ')
}
