import { expect, test } from '@playwright/test'
import pages from '../apps/docs/.content/pages.json' with { type: 'json' }

test('ui.context: shared topics keep their area across reload, history and static links', async ({
  page,
}) => {
  await page.goto('/')
  const areas = page.locator('header .domains')
  await expect(areas.getByRole('link')).toHaveText(['Brand', 'Marketing UI', 'Product UI'])
  await areas.getByText('Marketing UI').press('Enter')
  await page.locator('.topic-list').getByText('Colors', { exact: true }).click()
  await page.reload()
  await expect(areas.locator('[aria-current]')).toHaveText('Marketing UI')
  await expect(page.locator('aside [aria-current="page"]')).toHaveText('Colors')
  await areas.getByText('Product UI').click()
  await page.goBack()
  await expect(areas.locator('[aria-current]')).toHaveText('Marketing UI')
  await page.goto('/docs/brand-ui/marketing/?translation=zh')
  await page.locator('aside').getByRole('button', { name: '设计基础' }).click()
  await page.locator('aside').getByText('色彩', { exact: true }).click()
  await expect(areas.locator('[aria-current]')).toHaveText('营销界面')
  await expect(page.locator('.doc-meta a')).toHaveAttribute('href', /colors.zh.mdx$/)
})

test('Each article has an independent HTML export and title', async ({ request }) => {
  for (const page of pages) {
    const response = await request.get(page.url)
    expect(response.ok(), page.url).toBe(true)
    const html = await response.text()
    expect(html, page.url).toContain(`<title>${page.title.replaceAll('&', '&amp;')} · Rackit</title>`)
    expect(html, page.url).toContain('<article class="doc">')
  }
})

test('interaction.feedback: Markdown search, sticky headings and legacy links', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 800 })
  await page.goto('/docs/start/installation/')
  const menu = page.getByRole('navigation', { name: 'On this page' })
  const buttons = menu.getByRole('button')
  await expect(buttons.first()).toHaveAttribute('aria-current', 'location')
  const top = await menu.evaluate((el) => el.getBoundingClientRect().top)
  await buttons.nth(1).press('Enter')
  await expect(buttons.nth(1)).toBeFocused()
  await expect(buttons.nth(1)).toHaveAttribute('aria-current', 'location')
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight))
  await expect(buttons.last()).toHaveAttribute('aria-current', 'location')
  expect(await menu.evaluate((el) => el.getBoundingClientRect().top)).toBe(top)
  await page.keyboard.press('Control+k')
  await page.getByRole('textbox').fill('Picture a server rack')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/docs\/start\/introduction\/$/)
  await expect(page.locator('.doc')).toContainText('Picture a server rack')
  await page.goto('/?translation=zh#introduction')
  await expect(page.locator('.doc')).toContainText('想象一台服务器机架')
})

test('Markdown pages show the last updated date and source edit link', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 800 })
  await page.goto('/docs/start/installation/')
  const article = page.locator('article.doc')
  const meta = article.locator('.doc-meta')
  await expect(meta).toContainText('Last updated at')
  await expect(meta.locator('time')).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}$/)
  await expect(meta.getByRole('link', { name: 'Edit on GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/Websoft9/rackit/edit/main/docs/start/installation.mdx',
  )
  const tocWidth = await page
    .getByRole('navigation', { name: 'On this page' })
    .evaluate((el) => el.getBoundingClientRect().width)
  expect(tocWidth).toBeGreaterThanOrEqual(240)
  await page.goto('/docs/start/installation/?translation=zh')
  await expect(meta).toContainText('最后更新于')
  await expect(article.getByRole('link', { name: '在 GitHub 上编辑' })).toHaveAttribute(
    'href',
    'https://github.com/Websoft9/rackit/edit/main/docs/start/installation.zh.mdx',
  )
})
