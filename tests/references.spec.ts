import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import shared from '../apps/docs/.content/shared.json' with { type: 'json' }

const { positioning } = shared


async function checkAccess(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect.soft(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([])
}

test('reference stories serve both pages and preserve the small-screen handoff', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  for (const [story, title] of [
    ['application-management', 'Applications'],
    ['product-landing-page', positioning.headline.en],
  ]) {
    await page.goto(`/storybook/iframe.html?id=websoft9-reference-pages--${story}&viewMode=story`)
    await expect(page.frameLocator('#storybook-root iframe').locator('h1')).toHaveText(title, {
      timeout: 15000,
    })
  }
  await page.goto('/landing/')
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    positioning.statement.en,
  )
  await page.getByRole('button', { name: 'Theme' }).click()
  await page.getByRole('button', { name: 'Language' }).click()
  await expect(page.locator('h1')).toHaveText(positioning.headline.zh)
  await expect(page.getByRole('link', { name: '打开演示' })).toBeVisible()
  await checkAccess(page)
  await page.getByRole('link', { name: '打开演示' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.locator('h1')).toHaveText('应用')
  await checkAccess(page)
  await page.getByRole('button', { name: /管理 Nextcloud/ }).click()
  await expect(page.getByRole('log')).toContainText('健康检查失败')
  await page.getByRole('button', { name: '重试部署' }).click()
  await expect(page.getByRole('button', { name: '停止应用' })).toBeVisible()
})

test('brand.composition, ui.context and field.validation carry a template into a local deployment', async ({
  page,
}) => {
  await page.goto('/resources/reference-pages/')
  await page.getByRole('link', { name: /Explore apps/ }).click()
  await expect(page.locator('h1')).toHaveCount(1)
  await page.locator('summary').first().click()
  await expect(page.locator('details').first()).toHaveAttribute('open', '')
  await checkAccess(page)
  await page.getByRole('link', { name: 'Explore apps' }).first().click()
  await page.locator('#catalog').getByRole('link', { name: /Redis/ }).click()
  await expect(page.getByLabel('App', { exact: true })).toHaveValue('Redis')
  const id = page.getByLabel('Instance name', { exact: false })
  await id.fill('cache')
  await page.getByLabel('Server', { exact: true }).selectOption('db-02')
  await page.getByRole('button', { name: 'Simulate deployment' }).click()
  await expect(id).toBeFocused()
  await expect(id).toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByLabel('Server', { exact: true })).toHaveValue('db-02')
  await id.fill('cache-two')
  await page.getByRole('button', { name: 'Simulate deployment' }).click()
  const row = page.locator('tbody tr').filter({ hasText: 'cache-two' })
  await expect(row).toContainText('Deploying')
  await expect(row).toContainText('Running')
  await expect(row).toContainText('db-02')
  await page.getByRole('button', { name: 'Activity' }).click()
  await expect(page.locator('tbody tr').first()).toContainText('cache-two')
  await page.reload()
  await expect(page.locator('tbody tr')).toHaveCount(6)
})

test('deployment.failed, resource.missing-reading, confirm.destructive and table.row-action', async ({
  page,
}) => {
  await page.goto('/applications/')
  await expect(page.getByText('CPU · 0%')).toBeVisible()
  await expect(page.getByText('CPU · Unknown')).toHaveCount(2)
  await checkAccess(page)
  await page.getByRole('searchbox').fill('nothing')
  await page.getByText('Clear filters').click()
  await page.getByRole('button', { name: /^Failed/ }).click()
  await expect(page.locator('tbody tr')).toHaveCount(1)
  await page.getByRole('button', { name: /Manage Nextcloud/ }).click()
  await expect(page.getByRole('log')).toContainText('09:37 UTC')
  await page.getByText('Retry deployment').click()
  await expect(page.getByText('Stop app')).toBeVisible()
  await page.getByText('Stop app').click()
  await expect(page.getByText('Start app')).toBeVisible()
  const trigger = page.getByRole('button', { name: 'Delete app', exact: true })
  await trigger.click()
  const dialog = page.getByRole('alertdialog')
  await expect(dialog.getByText('Cancel')).toBeFocused()
  await checkAccess(page)
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await trigger.click()
  await dialog.getByText('Delete app').click()
  await expect(page.locator('tbody tr')).toHaveCount(5)
  await expect(page.getByRole('button', { name: /Manage WordPress/ })).toBeFocused()
  await page.getByRole('button', { name: 'Servers', exact: true }).click()
  await page.getByRole('button', { name: /View apps · db-02/ }).click()
  await expect(page.locator('tbody tr')).toHaveCount(2)
})

test('layout.density and content.terms in both reference pages', async ({ page }) => {
  for (const path of ['landing', 'applications']) {
    await page.goto(`/${path}/`)
    const app = page.locator(path === 'landing' ? '#catalog' : '.ref-list')
    for (const width of [1440, 375, 320]) {
      await page.setViewportSize({ width, height: 900 })
      for (const theme of ['light', 'dark']) {
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
        for (const lang of ['en', 'zh-CN']) {
          await expect(page.locator('html')).toHaveAttribute('lang', lang)
          await expect(app).toContainText('PostgreSQL')
          expect
            .soft(
              await page.evaluate(() => document.documentElement.scrollWidth),
              `${path} ${width} ${theme} ${lang}`,
            )
            .toBeLessThanOrEqual(width)
          await page.getByRole('button', { name: /^Language$|^语言$/ }).click()
        }
        await page.getByRole('button', { name: 'Theme' }).click()
      }
    }
  }
})
