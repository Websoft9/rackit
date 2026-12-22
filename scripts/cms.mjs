import { readFileSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs'
import { join } from 'node:path'
const src = process.argv[2] || '../www.websoft9.com/cms'
const route = 'src/app/(site)/[lang]'
const out = join('dist/cms', route)
const read = (file) => readFileSync(join(src, route, file), 'utf8')
let css = read('site.css')
for (const [key, token] of Object.entries({
  ink: 'ink',
  muted: 'muted',
  blue: 'primary',
  line: 'line',
  wash: 'wash',
})) {
  const pattern = new RegExp(`--${key}: #[a-f0-9]{6};`, 'i')
  if (!pattern.test(css)) throw new Error(`Review CMS variable: ${key}`)
  css = css.replace(pattern, `--${key}: var(--w9-color-${token});`)
}
css = css.replace(/16px\/1\.65 Inter,[^;]*sans-serif;/, 'var(--w9-text-body)/1.65 var(--w9-font-sans);')
const layout = read('layout.tsx')
const site = read('Site.tsx')
const mark = /<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden>[\s\S]*?<\/svg>/
if (!mark.test(site)) throw new Error('Review CMS brand markup')
if (!layout.includes("import './site.css'")) throw new Error('Review CMS layout')
mkdirSync(out, { recursive: true })
mkdirSync('dist/cms/public', { recursive: true })
copyFileSync('packages/brand/mark.svg', 'dist/cms/public/w9-mark.svg')
writeFileSync(
  join(out, 'Site.tsx'),
  site.replace(mark, '<img width="36" height="36" src="/w9-mark.svg" alt="" />'),
)
copyFileSync('packages/tokens/tokens.css', join(out, 'tokens.css'))
writeFileSync(join(out, 'site.css'), css)
writeFileSync(
  join(out, 'layout.tsx'),
  layout.replace("import './site.css'", "import './tokens.css'\nimport './site.css'"),
)
console.log(`CMS overlay: ${out}`)
