import { test, expect } from '@playwright/test'
import model from '../specs/object-catalog.json' with { type: 'json' }
import rules from '../specs/design-rules.json' with { type: 'json' }

test('object.identity: filter, recover, follow a reverse edge and verify download', async ({ page }) => {
  await page.goto('/#object-catalog')
  const picker = page.getByRole('listbox', { name: 'Object type' })
  await expect(picker.locator('option')).toHaveCount(model.objects.length)
  await page.getByLabel('Group', { exact: true }).selectOption('connections')
  await expect(picker.locator('option')).toHaveCount(
    model.objects.filter((o) => o.group === 'connections').length,
  )
  const search = page.getByRole('searchbox')
  await search.fill('service instance')
  await expect(picker).toHaveValue('service-instance')
  await page
    .locator('.obj-info')
    .getByRole('button', { name: 'Application instance', exact: true })
    .click()
  await expect(page.locator('.obj-info h2')).toBeFocused()
  await expect(picker).toHaveValue('app-instance')
  await expect(search).toHaveValue('')
  await search.fill('nonexistent type')
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await expect(search).toBeFocused()
  await picker.selectOption('cluster')
  await expect(page.locator('.obj-info')).toContainText('Candidate')
  expect(await (await page.request.get('/object-catalog.json')).json()).toEqual(model)
})

test('object.representation and object.relationship keep identity independent of hosting', async ({
  page,
}) => {
  await page.goto('/#object-views')
  await page.getByLabel('Select server').selectOption('srv-24')
  for (const target of ['tbody', 'article', 'section']) {
    const view = page.locator(`.obj-guide ${target}`)
    await expect(view).toContainText('db-02 · staging')
    await expect(view).toContainText('srv-24')
  }
  await page.getByRole('link', { name: /Explore relationships/ }).click()
  const host = page.getByLabel('Server', { exact: true })
  const mode = page.getByLabel('Hosting model')
  await host.selectOption('web-02')
  await mode.selectOption('saas')
  await expect(host).toHaveCount(0)
  await page.getByLabel('Platform account').selectOption('team-west')
  await expect(page.locator('.obj-guide [role=status]')).toContainText('Atlas uses team-west')
  await mode.selectOption('self')
  await expect(host).toHaveValue('web-02')
})

test('object.state: loss of connectivity, retry history and keyboard focus', async ({ page }) => {
  await page.goto('/#object-states')
  const facts = page.locator('.obj-guide [role=status]')
  const retry = page.getByRole('button', { name: 'Simulate retry' })
  await page.getByText('Disconnect observer', { exact: true }).click()
  await expect(facts).toContainText('Stale')
  await expect(facts).toContainText('Running')
  await expect(facts).toContainText('Disconnected')
  await expect(retry).toBeDisabled()
  await page.getByText('Reconnect observer', { exact: true }).click()
  await retry.press('Enter')
  const reset = page.getByRole('button', { name: 'Reset', exact: true })
  await expect(reset).toBeFocused()
  for (const label of ['PostgreSQL 17', 'Running', 'Failed', 'Succeeded', '09:41 UTC', '09:45 UTC'])
    await expect(facts).toContainText(label)
  await reset.click()
  await expect(facts).not.toContainText('Succeeded')
})

test('object.state: the console retains the unsuccessful update when runtime changes', async ({
  page,
}) => {
  await page.goto('/applications/')
  await page.getByRole('button', { name: /Manage PostgreSQL/ }).click()
  const detail = page.locator('main > section.ref-flow')
  await expect(detail).toContainText('Running')
  await expect(detail).toContainText('Last update · 18')
  await expect(detail).toContainText('Failed')
  await detail.getByText('Stop app').click()
  await expect(detail).toContainText('Stopped')
  await expect(detail).toContainText('Failed')
  await expect(detail.getByRole('log')).toContainText('09:41 UTC')
})

test('object.reuse: stories and responsive bilingual examples', async ({ page }) => {
  await page.goto('/storybook/iframe.html?id=websoft9-library--product-objects&viewMode=story')
  await expect(page.locator('.obj-browser')).toBeVisible({ timeout: 15000 })
  const pages = rules.guides.filter((g) => model.rules.includes(g.id))
  const markers: Record<string, string> = {
    'object-catalog': '.obj-browser',
    'object-views': 'article.w9-panel',
    'object-relations': 'section[role=status]',
    'object-states': '.w9-badge',
    'object-gaps': 'details',
  }
  for (const width of [1440, 375, 320]) {
    await page.setViewportSize({ width, height: 900 })
    for (const theme of ['light', 'dark']) {
      for (const locale of ['en', 'zh']) {
        for (const { page: slug } of pages) {
          await page.goto(`/?translation=${locale}#${slug}`)
          await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
          await expect(page.locator('html')).toHaveAttribute('lang', locale === 'en' ? 'en' : 'zh-CN')
          await expect(page.locator('.obj-guide').locator(markers[slug]).first()).toBeVisible()
          if (slug === 'object-catalog') {
            const picker = page.locator('.obj-browser select')
            const ink = await picker.evaluate((node) => getComputedStyle(node).color)
            await expect(picker.locator('option:checked')).toHaveCSS('color', ink)
          }
          if (slug === 'object-gaps')
            await expect(page.locator('.obj-guide details[open]')).toContainText('DropdownMenu')
          const overflow = await page
            .locator('.obj-guide')
            .evaluate((el) => el.scrollWidth - el.clientWidth)
          expect(overflow, `${width} ${theme} ${locale} ${slug}`).toBeLessThanOrEqual(1)
        }
      }
      await page.getByRole('button', { name: 'Theme' }).click()
    }
  }
})
