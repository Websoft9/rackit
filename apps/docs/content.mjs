import { readdir, readFile, mkdir, writeFile, stat } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { compile } from '@mdx-js/mdx'
import { mdxPreset } from 'fumadocs-core/content/mdx/preset-bundler'
import legacy from './legacy.json' with { type: 'json' }
import { parse } from 'yaml'
import { z } from 'zod'
import guidance from '../../specs/design-rules.json' with { type: 'json' }
import catalog from '../../specs/component-catalog.json' with { type: 'json' }

export const root = fileURLToPath(new URL('../../docs/', import.meta.url))
const out = new URL('./.content/', import.meta.url)
const metadata = z.strictObject({
  id: z
    .string()
    .regex(/^[a-z0-9-]+$/)
    .optional(),
  description: z.string().optional(),
  group: z.string().trim().min(1).optional(),
  title: z.string().trim().min(1),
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
  const options = await mdxPreset({
    rehypeCodeOptions: false,
    remarkImageOptions: false,
    remarkNpmOptions: false,
    remarkCodeTabOptions: false,
  })
  const entries = []
  const imports = []
  const keys = new Set(['overview'])
  const urls = new Set()
  const paths = (await readdir(root, { recursive: true })).filter((p) => /\.mdx?$/.test(p)).sort()
  for (const path of paths) {
    if (!/^(brand|marketing|product|resources)\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.mdx?$/.test(path))
      throw Error(`Invalid docs path: ${path}`)
    const slug = path.replace(/\.mdx?$/, '').replace(/\/index$/, '')
    const url = `/${slug}/`
    if (urls.has(url)) throw Error(`Duplicate document URL: ${url}`)
    urls.add(url)
    const text = await readFile(root + path, 'utf8')
    const front = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(text)
    const { id, ...data } = metadata.parse(parse(front?.[1] ?? ''), {
      error: (issue) => `${path}: ${issue.code}`,
    })
    const key = id ?? url
    if (keys.has(key)) throw Error(`Duplicate document key: ${key}`)
    keys.add(key)
    const body = text.slice(front?.[0].length ?? 0)
    if (!body.trim()) throw Error(`Empty document: ${path}`)
    const result = await compile(
      { value: body, path: root + path },
      { ...options, format: path.endsWith('.md') ? 'md' : 'mdx' },
    )
    const moduleName = slug.replaceAll('/', '.') + '.js'
    await emit(moduleName, String(result))
    imports.push(`import Doc${imports.length} from './${moduleName}'`)
    const { headings, contents } = result.data.structuredData
    entries.push({
      ...data,
      key,
      path,
      url,
      updated: await updatedAt(path),
      search: [...headings, ...contents]
        .map((item) => item.content)
        .concat(ruleText(key))
        .join(' ')
        .trim(),
    })
  }
  for (const key of Object.values(legacy).flat())
    if (!keys.has(key)) throw Error(`Missing legacy document ID: ${key}`)
  await emit(
    'index.js',
    `${imports.join('\n')}\nexport const documents = {${entries.map(({ key }, i) => `'${key}':Doc${i}`).join(',')}}\n`,
  )
  await emit('pages.json', JSON.stringify(entries.sort((a, b) => a.order - b.order)))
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
  return [control?.use, ...rules.flatMap(({ when, action, check }) => [when, action, check])]
    .filter(Boolean)
    .join(' ')
}
