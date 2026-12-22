import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import guidance from '../specs/design-rules.json' with { type: 'json' }
test('component guidance matches the agent download in both languages', async ({ page }) => {
  await page.goto('/#skills')
  const link = page.locator('main a[href="/design-rules.json"]')
  await expect(link).toBeVisible()
  expect(await (await page.request.get('/design-rules.json')).json()).toEqual(guidance)
  for (const locale of ['en', 'zh'] as const) {
    if (locale === 'zh') await page.getByRole('button', { name: 'Language' }).click()
    for (const rule of [...guidance.rules, ...guidance.guides]) {
      const key = 'component' in rule ? rule.component : rule.page
      await page.locator(`aside a[href="#${key}"]`).click()
      for (const field of [rule.when, rule.action, rule.check])
        await expect(page.locator('main')).toContainText(field[locale])
    }
  }
})
test('Brand navigation, assets and interaction examples', async ({ page }) => {
  await page.goto('/#brand-introduction')
  const group = page.getByRole('button', { name: 'Brand', exact: true })
  await group.click()
  await expect(page.locator('aside a[href="#brand"]')).toHaveCount(0)
  await group.click()
  await page.locator('aside a[href="#brand"]').click()
  for (const asset of ['websoft9', 'mark']) {
    await expect(page.locator(`main a[download][href="/${asset}.svg"]`)).toBeVisible()
    await expect(page.locator(`main img[src="/${asset}.svg"]`)).toHaveJSProperty('complete', true)
    expect(
      await page
        .locator(`main img[src="/${asset}.svg"]`)
        .evaluate((img: HTMLImageElement) => img.naturalWidth),
    ).toBeGreaterThan(0)
  }
  await page.locator('aside a[href="#interaction"]').click()
  await expect(page.getByRole('button', { name: 'Deploy app' })).toBeDisabled()
  await page.getByRole('tab', { name: 'Settings' }).press('ArrowRight')
  await expect(page.getByRole('tab', { name: 'History' })).toHaveAttribute('aria-selected', 'true')
})
test('content.terms keeps app identity across views, languages, themes and widths', async ({ page }) => {
  await page.goto('/#marketplace')
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 900 })
    for (const theme of ['light', 'dark']) {
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
      for (const label of ['Running', '运行中']) {
        for (const view of ['marketplace', 'dashboard']) {
          await page.goto('/#' + view)
          await expect(page.locator(`aside a[href="#${view}"]`)).toHaveAttribute('aria-current', 'page')
          const card = view === 'marketplace' || width === 375
          const item = page.locator(card ? 'main .demo article' : 'main .demo tbody tr').first()
          await expect(item).toBeVisible()
          if (view === 'dashboard') await expect(item).toContainText('CPU · 32%')
          await expect(item).toContainText('PostgreSQL')
          await expect(item).toContainText('17')
          await expect(item).toContainText(label)
          expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
            true,
          )
        }
        await page.getByRole('button', { name: 'Language' }).click()
      }
      await page.getByRole('button', { name: 'Theme' }).click()
    }
  }
})
test('Storybook serves the component explorer', async ({ page }) => {
  await page.goto('/storybook/iframe.html?id=websoft9-library--design-guides&viewMode=story')
  await expect(page.getByText('Introducing Websoft9')).toBeVisible({ timeout: 15000 })
  await page.goto('/storybook/iframe.html?id=websoft9-library--buttons&viewMode=story')
  await expect(page.getByRole('button', { name: 'Deploy' })).toBeVisible({ timeout: 15000 })
})
test('resource.missing-reading preserves a measured zero', async ({ page }) => {
  await page.goto('/storybook/iframe.html?id=websoft9-library--missing-reading&viewMode=story')
  await expect(page.getByText('web-02 CPU · Unknown')).toBeVisible({ timeout: 15000 })
  await page.goto('/#resource-usage')
  const demo = page.locator('main .demo')
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 900 })
    for (const theme of ['light', 'dark']) {
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
      for (const unknown of ['Unknown', '未知']) {
        await expect(demo.getByRole('progressbar')).toHaveCount(1)
        await expect(demo.getByRole('progressbar', { name: 'web-01 CPU' })).toHaveAttribute('value', '0')
        await expect(demo).toContainText(`web-02 CPU · ${unknown}`)
        expect(await demo.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
        await page.getByRole('button', { name: 'Language' }).click()
      }
      await page.getByRole('button', { name: 'Theme' }).click()
    }
  }
})
test.describe('documentation language', () => {
  test.use({ locale: 'zh-CN' })
  test('starts in English and remembers an explicit language choice', async ({ page }) => {
    await page.goto('/#typography')
    const sample = page.locator('main p').first()
    const language = page.getByRole('button', { name: 'Language' })
    await expect(sample).toContainText('Websoft9 Cloud Apps')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await language.click()
    await page.reload()
    await expect(sample).toContainText('Websoft9 云应用')
    await language.click()
    await page.reload()
    await expect(sample).toContainText('Websoft9 Cloud Apps')
  })
})
test('responsive themes', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  await expect(page).toHaveScreenshot('overview.png')
  await page.getByRole('button', { name: 'Theme' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page).toHaveScreenshot('dark.png')
  await page.setViewportSize({ width: 375, height: 812 })
  await page.getByRole('button', { name: 'Theme' }).click()
  await expect(page).toHaveScreenshot('mobile.png')
  await page.getByRole('button', { name: 'Language' }).click()
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('link', { name: '色彩', exact: true }).click()
  await expect(page.getByRole('heading', { name: '色彩' })).toBeVisible()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
})
test('keyboard navigation, modal focus and switch', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Get started', exact: true }).click()
  await expect(page.locator('h1')).toHaveText('Installation')
  await page.keyboard.press('Control+k')
  await page.getByRole('textbox').fill('dialog')
  await page.keyboard.press('Enter')
  const button = page.getByRole('button', { name: 'View server' })
  await button.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(button).toBeFocused()
  await page.getByRole('link', { name: 'Switch' }).click()
  const toggle = page.getByRole('switch')
  await toggle.click()
  await expect(toggle).not.toBeChecked()
})
test('all pages render and examples work', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/')
  const links = await page.locator('aside a').evaluateAll((as) => as.map((a) => a.getAttribute('href')!))
  expect(links.length).toBeGreaterThan(25)
  for (const href of links.slice(1)) {
    await page.locator(`aside a[href="${href}"]`).click()
    await expect(page.locator('main h1').first()).not.toHaveText('404')
    await expect(page.locator('main .doc > :nth-child(3)')).toBeVisible()
  }
  await page.locator('aside a[href="#ai-chat"]').click()
  await page.getByLabel('Message', { exact: true }).fill('CPU?')
  await page.getByLabel('Send', { exact: true }).click()
  await expect(page.getByRole('log')).toContainText('32%')
  expect(errors).toEqual([])
})
test('automated accessibility checks', async ({ page }) => {
  await page.goto('/')
  for (const hash of [
    'overview',
    'colors',
    'button',
    'dialog',
    'dashboard',
    'ai-chat',
    ...guidance.guides.map((entry) => entry.page),
  ]) {
    await page.locator(`aside a[href="#${hash}"]`).click()
    await expect(page.locator(`aside a[href="#${hash}"]`)).toHaveAttribute('aria-current', 'page')
    if (hash === 'dialog') await page.getByRole('button', { name: 'View server' }).click()
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect.soft(violations.map((v) => [hash, v.id, v.nodes.map((n) => n.target)])).toEqual([])
    await page.keyboard.press('Escape')
  }
})
