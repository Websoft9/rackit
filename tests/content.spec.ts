import { expect, test } from '@playwright/test'
import pages from '../apps/docs/.content/pages.json' with { type: 'json' }
import legacy from '../apps/docs/legacy.json' with { type: 'json' }
import { legacyUrl } from '../apps/docs/app/navigation'

test('ui.context: domain-specific foundations survive reload and history', async ({ page }) => {
  await page.goto('/')
  const areas = page.locator('header .domains')
  await expect(areas.getByRole('link')).toHaveText(['Brand', 'Marketing UI', 'Product UI'])
  await areas.getByText('Marketing UI').press('Enter')
  await page.locator('.topic-list').getByText('Colors', { exact: true }).click()
  await expect(page).toHaveURL(/\/marketing\/foundations\/colors\/$/)
  await page.reload()
  await expect(areas.locator('[aria-current]')).toHaveText('Marketing UI')
  await expect(page.locator('aside [aria-current="page"]')).toHaveText('Colors')
  await areas.getByText('Product UI').click()
  await page.goBack()
  await expect(areas.locator('[aria-current]')).toHaveText('Marketing UI')
  await page.goto('/product/')
  await page.locator('aside').getByRole('button', { name: 'Foundations' }).click()
  await page.locator('aside').getByText('Colors', { exact: true }).click()
  await expect(page).toHaveURL(/\/product\/foundations\/colors\/$/)
  await expect(areas.locator('[aria-current]')).toHaveText('Product UI')
  await expect(page.locator('.doc-meta a')).toHaveAttribute(
    'href',
    /\/product\/foundations\/colors\.mdx$/,
  )
})

test('header Resources menu and single-row footer expose contribute links', async ({ page }) => {
  await page.goto('/')
  const areas = page.locator('header .domains')
  const trigger = areas.getByRole('button', { name: 'Resources' })
  await trigger.click()
  const menu = page.getByRole('menu', { name: 'Resources' })
  await expect(menu.getByRole('menuitem')).toHaveText([
    'Reference pages',
    'Registry',
    'Agent skills',
    'Product UI or Marketing UI?',
    'Changelog',
    'Storybook',
  ])
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await trigger.click()
  await menu.getByRole('menuitem', { name: 'Registry' }).click()
  await expect(page).toHaveURL(/\/resources\/registry\/$/)
  await expect(trigger).toHaveAttribute('aria-current', 'true')
  const sidebar = page.locator('aside')
  await expect(sidebar.getByRole('button', { name: 'Overview' })).toHaveCount(0)
  await expect(sidebar.locator('section a')).toHaveText([
    'Reference pages',
    'Registry',
    'Agent skills',
    'Product UI or Marketing UI?',
    'Changelog',
    'Storybook',
  ])
  const footer = page.locator('.site-footer')
  await expect(footer.locator('.footer-nav')).toHaveCount(0)
  await expect(footer.locator('.footer-contribute a')).toHaveText([
    'Contributing',
    'Report an issue',
    'Consumer feedback',
    'License',
  ])
})

test('old article paths and home hashes redirect to canonical pages', async ({ page, request }) => {
  for (const [section, keys] of Object.entries(legacy)) {
    for (const key of keys) {
      const url = legacyUrl(key)!
      const response = await request.get(`/docs/${section}/${key}/`)
      expect(response.ok(), key).toBe(true)
      expect(await response.text(), key).toContain(`href="${url}"`)
    }
  }
  for (const [old, target] of [
    ['/#brand-system', '/brand/'],
    ['/#brand', '/brand/assets/logo/'],
    ['/#brand-ui', '/marketing/'],
    ['/#components', '/product/'],
    ['/#brand-ui/colors', '/marketing/foundations/colors/'],
    ['/docs/foundations/colors/?area=brand-ui', '/marketing/foundations/colors/'],
    ['/docs/components/button/#usage', '/product/components/button/#usage'],
    ['/#button', '/product/components/button/'],
  ]) {
    await page.goto(old)
    await expect(page).toHaveURL(target)
  }
})

test('Each article has an independent HTML export and title', async ({ request }) => {
  const urls = new Set(pages.map((page) => page.url))
  expect(urls.size).toBe(pages.length)
  for (const page of pages) {
    expect(page.url).toBe('/' + page.path.replace(/\.mdx?$/, '').replace(/\/index$/, '') + '/')
    const response = await request.get(page.url)
    expect(response.ok(), page.url).toBe(true)
    const html = await response.text()
    expect(html, page.url).toContain(`<title>${page.title.replaceAll('&', '&amp;')} · Rackit</title>`)
    expect(html, page.url).toContain('<article class="doc">')
    expect(html).toContain(`href="https://design.websoft9.com${page.url}"`)
    expect(html).toContain(`href="https://github.com/Websoft9/rackit/edit/main/docs/${page.path}"`)
    for (const [, href] of html.matchAll(/<a\b[^>]* href="([^"]+)"/g)) {
      expect(href, page.url).not.toMatch(/^\/(?:#|docs\/)|[?&]area=/)
      if (/^\/(brand|marketing|product|resources)\//.test(href))
        expect(urls.has(href.split('#')[0]), `${page.url} → ${href}`).toBe(true)
    }
  }
})
test('Folder index documents with render false keep metadata without an Overview route', async ({
  request,
}) => {
  for (const url of ['/brand/guidelines/', '/brand/editorial/', '/brand/assets/']) {
    expect(pages.some((page) => page.url === url)).toBe(false)
    expect((await request.get(url)).status()).toBe(404)
  }
})

test('interaction.feedback: Markdown search, sticky headings and legacy links', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 800 })
  await page.goto('/product/installation/')
  const menu = page.getByRole('navigation', { name: 'On this page' })
  const buttons = menu.getByRole('link')
  await expect(buttons.first()).toHaveAttribute('aria-current', 'location')
  const top = await menu.evaluate((el) => el.getBoundingClientRect().top)
  await buttons.nth(1).press('Enter')
  await expect(page).toHaveURL(/\/product\/installation\/#2-load-styles$/)
  await expect(buttons.nth(1)).toHaveAttribute('aria-current', 'location')
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight))
  await expect(buttons.last()).toHaveAttribute('aria-current', 'location')
  expect(await menu.evaluate((el) => el.getBoundingClientRect().top)).toBe(top)
  await page.keyboard.press('Control+k')
  await page.getByRole('textbox').fill('Industrial precision, digital simplicity')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/brand/guidelines/introduction/')
  await expect(page.locator('.doc')).toContainText('Industrial precision, digital simplicity')
  await page.goto('/?translation=zh#introduction')
  await expect(page).toHaveURL('/brand/guidelines/introduction/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('.doc')).toContainText('Industrial precision, digital simplicity')
})

test('Markdown pages show the last updated date and source edit link', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 800 })
  await page.goto('/docs/start/installation/?translation=zh')
  await expect(page).toHaveURL('/product/installation/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  const article = page.locator('article.doc')
  const meta = article.locator('.doc-meta')
  await expect(meta).toContainText('Last updated at')
  await expect(meta.locator('time')).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}$/)
  await expect(meta.getByRole('link', { name: 'Edit on GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/Websoft9/rackit/edit/main/docs/product/installation.mdx',
  )
  const tocWidth = await page
    .getByRole('navigation', { name: 'On this page' })
    .evaluate((el) => el.getBoundingClientRect().width)
  expect(tocWidth).toBeGreaterThanOrEqual(240)
})
