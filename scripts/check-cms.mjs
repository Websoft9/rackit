import { chromium } from '@playwright/test'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import ts from 'typescript'
import palette from '../docs/brand/assets/palette.json' with { type: 'json' }
const rgb = (hex) =>
  `rgb(${hex
    .slice(1)
    .match(/../g)
    .map((c) => parseInt(c, 16))
    .join(', ')})`
const read = (file) => readFileSync(`dist/cms/src/app/(site)/[lang]/${file}`, 'utf8')
for (const fileName of ['layout.tsx', 'Site.tsx']) {
  const result = ts.transpileModule(read(fileName), {
    fileName,
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX },
    reportDiagnostics: true,
  })
  assert.deepEqual(result.diagnostics, [])
}
const browser = await chromium.launch({ channel: 'chrome' })
try {
  for (const width of [375, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } })
    await page.setContent(
      `<style>${read('tokens.css')}\n${read('site.css')}</style><h1>Websoft9 云应用</h1><a href="/">Websoft9</a>`,
    )
    assert.equal(
      await page.locator('a').evaluate((a) => getComputedStyle(a).color),
      rgb(palette.light.primary),
    )
    assert.equal(
      await page.locator('h1').evaluate((a) => getComputedStyle(a).color),
      rgb(palette.light.ink),
    )
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  }
} finally {
  await browser.close()
}
console.log('CMS overlay: TSX syntax and responsive CSS checks passed')
