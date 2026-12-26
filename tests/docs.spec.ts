import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import shared from '../apps/docs/.content/shared.json' with { type: 'json' }
import { domains, domainFor, resources, docUrl } from '../apps/docs/app/navigation'
import entries from '../apps/docs/.content/pages.json' with { type: 'json' }

const { positioning } = shared
async function revealNavLink(page: Page, key: string) {
  const domain = domainFor(key)
  const area = page.locator(`header .domains a[href="${domain.url}"]`)
  if (domain === resources) {
    if (!new URL(page.url()).pathname.startsWith(domain.url)) await page.goto(domain.url)
  } else {
    if (!(await area.getAttribute('aria-current'))) await area.click()
    await expect(area).toHaveAttribute('aria-current', 'true')
  }
  if (domain !== resources) {
    const group = domain.groups.find((g) => g.links.includes(key))!
    const button = page.locator('aside nav section > button').nth(domain.groups.indexOf(group))
    if ((await button.getAttribute('aria-expanded')) === 'false') await button.click()
  }
  return page.locator(`aside section a[href="${docUrl(key)}"]`)
}
test('design.philosophy and design.principles: keep the hero and principle examples', async ({
  page,
}) => {
  await page.goto('/brand/guidelines/introduction/')
  await expect(page.locator('.industrial-hero')).toContainText('Industrial minimalism')
  await page.goto('/brand/guidelines/principles/')
  await expect(page.getByRole('heading', { level: 2 })).toHaveCount(10)
  await expect(page.locator('.principle-examples')).toHaveCount(10)
  await expect(page.locator('.principle-case[data-kind="good"]')).toHaveCount(10)
  await expect(page.locator('.principle-case[data-kind="bad"]')).toHaveCount(10)
})
test('brand.voice: agents and readers can open the same guidance', async ({ page }) => {
  await page.goto('/resources/skills/')
  const response = await page.request.get('/websoft9-design.md')
  expect(response.ok()).toBe(true)
  const voice = docUrl('brand-voice')
  expect(await response.text()).toContain(voice)
  await page.goto(voice)
  await expect(page.getByRole('heading', { name: 'Check a draft' })).toBeVisible()
  await expect(page.locator('main table')).toHaveCount(2)
  await expect(page.getByRole('heading', { name: 'Writing or reviewing Websoft9 copy in any channel' })).toHaveCount(0)
  expect((await page.request.get('/design-rules.json')).status()).toBe(404)

  await page.setViewportSize({ width: 390, height: 900 })
  const { violations } = await new AxeBuilder({ page }).include('main').withRules(['scrollable-region-focusable']).analyze()
  expect(violations).toEqual([])
})
test('governance.release: Changelog links to the build manifest', async ({ page }) => {
  await page.goto('/resources/changelog/')
  for (const width of [1440, 375, 320]) {
    await page.setViewportSize({ width, height: 900 })
    for (const theme of ['light', 'dark']) {
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
      const link = page.getByRole('link', { name: 'Build manifest (JSON)', exact: true })
      await expect(link).toHaveAttribute('href', '/release-manifest.json')
      await link.focus()
      await expect(link).toBeFocused()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
      const { violations } = await new AxeBuilder({ page }).include('.guide').analyze()
      expect(violations).toEqual([])
      await page.getByRole('button', { name: 'Theme' }).click()
    }
  }
  const response = await page.request.get('/release-manifest.json')
  expect(response.ok()).toBe(true)
  const manifest = await response.json()
  expect(manifest.version).toBe(1)
  expect(manifest.catalogs).not.toHaveProperty('design-rules')
})
test('brand.identity keeps the approved definition and the two domains', async ({ page }) => {
  const expected = 'Websoft9 is an AI-driven unified control panel for applications and infrastructure.'
  const { domains, headline } = positioning
  expect(Object.keys(domains).sort()).toEqual(['applications', 'infrastructure'])
  await page.goto('/brand/guidelines/introduction/')
  await expect(page.locator('main')).toContainText(expected)
  for (const term of ['self-hosted', 'SaaS', 'AI applications', 'servers', 'containers', 'storage', 'networks', 'cloud resources'])
    await expect(page.locator('main')).toContainText(term)
  await page.goto('/marketing/templates/landing-page/')
  await expect(page.locator('main .w9-hero h1')).toHaveText(headline.en)
})
test('/brand opens the brand overview with all sidebar groups expanded', async ({ page }) => {
  await page.goto('/brand/')
  await expect(page).toHaveURL(/\/brand\/$/)
  await expect(page.locator('.doc > h1')).toHaveText('Brand')
  await expect(page.locator('main')).toContainText(
    'This guide explains what the Websoft9 brand stands for',
  )
  await expect(page.getByRole('link', { name: 'Edit on GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/Websoft9/rackit/edit/main/docs/brand/index.mdx',
  )
  for (const name of ['Guidelines', 'Editorial', 'Assets']) {
    await expect(page.getByRole('button', { name, exact: true })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  }
  await expect(page.locator('aside a[href="/brand/guidelines/"]')).toHaveCount(0)
  await expect(page.locator('aside a[href="/brand/guidelines/introduction/"]')).toBeVisible()
  await expect(page.locator('aside a[href="/brand/assets/logo/"]')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Overview', exact: true })).toHaveCount(0)
  await expect(page.locator('.topic-list')).toHaveCount(0)
})
test('Brand navigation, assets and interaction examples', async ({ page }) => {
  await page.goto('/brand/guidelines/introduction/')
  const group = page.getByRole('button', { name: 'Assets', exact: true })
  for (const name of ['Guidelines', 'Editorial', 'Assets']) {
    await expect(page.getByRole('button', { name, exact: true })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  }
  await page.locator('aside a[href="/brand/guidelines/values/"]').click()
  await expect(page.locator('.doc > h1')).toHaveText('Design values')
  for (const name of ['Guidelines', 'Editorial', 'Assets']) {
    await expect(page.getByRole('button', { name, exact: true })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  }
  await expect(page.locator('aside a[href="/brand/assets/logo/"]')).toBeVisible()
  await group.click()
  await expect(group).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('aside a[href="/brand/assets/logo/"]')).toHaveCount(0)
  await page.locator('aside a[href="/brand/guidelines/introduction/"]').click()
  await expect(page.locator('.doc > h1')).toHaveText('Brand introduction')
  await expect(group).toHaveAttribute('aria-expanded', 'false')
  await group.click()
  await expect(group).toHaveAttribute('aria-expanded', 'true')
  await page.locator('aside a[href="/brand/assets/logo/"]').click()
  for (const asset of ['websoft9', 'mark']) {
    await expect(page.locator(`main a[download][href="/${asset}.svg"]`).first()).toBeVisible()
  }
  await expect(page.locator('main .logo-dark-lockup svg')).toHaveCount(1)
  await expect(page.locator('main .logo-primary .logo-tile').first().locator('svg')).toHaveAttribute(
    'viewBox',
    '0 0 508 128',
  )
  await expect(page.locator('main .logo-primary .logo-tile').first().locator('svg')).toHaveAttribute(
    'role',
    'img',
  )
  await expect(page.locator('main .logo-dark-lockup svg')).toHaveAttribute('viewBox', '0 0 118 128')
  await expect(
    page.locator('main .logo-primary .logo-tile').first().locator('svg path'),
  ).toHaveCount(9)
  await expect(page.locator('main .logo-scale svg')).toHaveCount(3)
  await expect(page.locator('main .logo-variants .logo-tile')).toHaveCount(7)
  await expect(page.locator('main .logo-download')).toHaveCount(9)
  for (const asset of [
    'websoft9-stacked',
    'websoft9-wordmark',
    'websoft9-black',
    'websoft9-white',
    'mark-black',
    'mark-white',
  ])
    await expect(page.locator(`main a[download][href="/${asset}.svg"]`)).toBeVisible()
  await (await revealNavLink(page, 'interaction')).click()
  await expect(page.getByRole('button', { name: 'Deploy app' })).toBeDisabled()
  await page.getByRole('tab', { name: 'Settings' }).press('ArrowRight')
  await expect(page.getByRole('tab', { name: 'History' })).toHaveAttribute('aria-selected', 'true')
})
test('content.terms keeps app identity across views, themes and widths', async ({ page }) => {
  await page.goto('/product/templates/marketplace/')
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 900 })
    for (const theme of ['light', 'dark']) {
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
      for (const view of ['marketplace', 'dashboard']) {
        await page.goto(docUrl(view))
        if (width === 1440)
          await expect(await revealNavLink(page, view)).toHaveAttribute('aria-current', 'page')
        const card = view === 'marketplace' || width === 375
        const item = page.locator(card ? 'main .demo article' : 'main .demo tbody tr').first()
        await expect(item).toBeVisible()
        if (view === 'dashboard') await expect(item).toContainText('CPU · 32%')
        await expect(item).toContainText('PostgreSQL')
        await expect(item).toContainText('17')
        await expect(item).toContainText('Running')
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      }
      await page.getByRole('button', { name: 'Theme' }).click()
    }
  }
})
test('ui.context, layout.density and type.hierarchy isolate density and share action states', async ({
  page,
}) => {
  await page.goto('/product/foundations/layout/')
  const panels = page.locator('.context-comparison section')
  await expect(panels).toHaveCount(2)
  for (const width of [1440, 375, 320]) {
    await page.setViewportSize({ width, height: 900 })
    for (const theme of ['light', 'dark']) {
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
      await expect(panels.first().getByRole('link')).toHaveText('View dashboard')
      const samples = await panels.evaluateAll((elements) =>
        elements.map((panel) => {
          const style = getComputedStyle(panel)
          const control = getComputedStyle(panel.querySelector('a')!)
          return [
            style.fontSize,
            style.paddingLeft,
            style.borderRadius,
            getComputedStyle(panel.querySelector('h2')!).fontSize,
            control.minHeight,
            control.color,
            style.getPropertyValue('--w9-color-primary'),
            panel.scrollWidth <= panel.clientWidth,
          ]
        }),
      )
      expect(samples[0].slice(0, 5)).toEqual(['14px', '12px', '10px', '20px', '36px'])
      expect(samples[1].slice(0, 5)).toEqual(['16px', '20px', '18px', '32px', '48px'])
      expect(samples[0].slice(5)).toEqual(samples[1].slice(5))
      expect(samples[0][7]).toBe(true)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      await page.getByRole('button', { name: 'Theme' }).click()
    }
  }
  const link = panels.last().getByRole('link')
  await panels.first().getByRole('link').focus()
  await page.keyboard.press('Tab')
  await expect(link).toBeFocused()
  await expect(link).toHaveCSS('outline-width', '3px')
  await expect(link).toHaveCSS('transition-duration', '0s')
  await link.hover()
  await expect(link).toHaveCSS('background-color', 'rgb(32, 63, 196)')
  await page.mouse.down()
  await expect(link).toHaveCSS('background-color', 'rgb(31, 55, 153)')
  await page.mouse.move(0, 0)
  await page.mouse.up()
  const nested = await panels.last().evaluate((parent) => {
    const inner = document.createElement('div')
    inner.dataset.w9 = 'documentation'
    parent.append(inner)
    const style = getComputedStyle(inner)
    const values = ['space-md', 'size-control', 'radius-lg', 'leading-body'].map((k) =>
      style.getPropertyValue(`--w9-${k}`).trim(),
    )
    inner.remove()
    return values
  })
  expect(nested).toEqual(['16px', '40px', '14px', '1.72'])
})
test('Storybook serves the component explorer', async ({ page }) => {
  await page.goto('/storybook/iframe.html?id=websoft9-library--shared-foundations&viewMode=story')
  await expect(page.locator('.context-comparison section')).toHaveCount(2, { timeout: 15000 })
  await page.goto('/storybook/iframe.html?id=websoft9-library--design-guides&viewMode=story')
  await expect(page.getByText('Introducing Websoft9')).toBeVisible({ timeout: 15000 })
  await page.goto('/storybook/iframe.html?id=websoft9-library--buttons&viewMode=story')
  await expect(page.getByRole('button', { name: 'Deploy' })).toBeVisible({ timeout: 15000 })
})
test('resource.missing-reading preserves a measured zero', async ({ page }) => {
  await page.goto('/storybook/iframe.html?id=websoft9-library--missing-reading&viewMode=story')
  await expect(page.getByText('web-02 CPU · Unknown')).toBeVisible({ timeout: 15000 })
  await page.goto('/product/cloud-components/resource-usage/')
  const demo = page.locator('main .demo')
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 900 })
    for (const theme of ['light', 'dark']) {
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
      await expect(demo.getByRole('progressbar')).toHaveCount(1)
      await expect(demo.getByRole('progressbar', { name: 'web-01 CPU' })).toHaveAttribute('value', '0')
      await expect(demo).toContainText('web-02 CPU · Unknown')
      expect(await demo.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
      await page.getByRole('button', { name: 'Theme' }).click()
    }
  }
})
test.describe('documentation language', () => {
  test.use({ locale: 'zh-CN' })
  test('English source ignores stored product preferences', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.lang = 'zh'
    })
    await page.goto('/product/foundations/internationalization/')
    await expect(page.getByRole('heading', { name: 'Internationalization' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Language' })).toHaveCount(0)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.getByRole('navigation', { name: 'Documentation language' })).toHaveCount(0)
    await page.goto('/product/foundations/typography/')
    await expect(page.locator('main p').first()).toContainText('Websoft9 Cloud Apps')
  })
})
test('field.validation, form.choice and form.multiline keep user input', async ({ page }) => {
  await page.goto('/product/components/field/')
  const name = page.getByRole('textbox', { name: 'Server name' })
  const notes = page.getByRole('textbox', { name: 'Deployment notes' })
  await notes.fill('Before')
  await notes.press('End')
  await notes.press('Enter')
  await notes.pressSequentially('After')
  await notes.press('Tab')
  const backup = page.getByRole('checkbox')
  await expect(backup).toBeFocused()
  await backup.press('Space')
  await page.getByRole('button', { name: 'Check settings' }).click()
  await expect(name).toBeFocused()
  await expect(name).toHaveAttribute('aria-invalid', 'true')
  await expect(name).toHaveAccessibleDescription(/Enter a server name/)
  await expect(notes).toHaveValue('Before\nAfter')
  await expect(backup).toBeChecked()
  expect(
    (await new AxeBuilder({ page }).include('.product-example').analyze()).violations.map((v) => v.id),
  ).toEqual([])
  await name.fill('web-01')
  await name.press('Enter')
  await expect(page.getByRole('status')).toContainText('Settings checked')
  await expect(page.locator('main').getByRole('alert')).toHaveCount(0)
  await page.goto('/product/components/textarea/')
  const field = page.getByRole('textbox', { name: 'Backup notes' })
  await field.fill('x'.repeat(202))
  await expect(field).toHaveValue('x'.repeat(200))
})
test('alert.priority, confirm.destructive and table.row-action preserve focus', async ({ page }) => {
  await page.goto('/product/components/alert/')
  await expect(page.getByRole('status')).toContainText('pending')
  await page.getByRole('button', { name: 'Simulate failure' }).click()
  await expect(page.locator('main').getByRole('alert')).toContainText('443')
  await expect(page.getByRole('button', { name: 'Reset example' })).toBeFocused()
  await page.goto('/product/components/confirm-dialog/')
  const backup = page.getByRole('button', { name: 'Delete backup' })
  await backup.click()
  await page.keyboard.press('Escape')
  await expect(backup).toBeFocused()
  await backup.click()
  await page.getByRole('alertdialog').getByRole('button', { name: 'Delete backup' }).click()
  await expect(page.getByRole('button', { name: 'Reset example' })).toBeFocused()
  await page.goto('/product/components/table/')
  const trigger = page.getByRole('button', { name: 'Delete PostgreSQL' })
  const dialog = page.getByRole('alertdialog', { name: 'Delete PostgreSQL?' })
  const cancel = page.getByRole('button', { name: 'Cancel' })
  await trigger.click()
  await expect(cancel).toBeFocused()
  await expect(dialog).toHaveAccessibleDescription(/PostgreSQL and its data/)
  expect(
    (await new AxeBuilder({ page }).include('.w9-confirm').analyze()).violations.map((v) => v.id),
  ).toEqual([])
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await trigger.click()
  await cancel.click()
  await expect(trigger).toBeFocused()
  await trigger.click()
  await dialog.getByRole('button', { name: 'Delete app' }).click()
  await expect(trigger).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Delete Redis' })).toBeFocused()
  await page.getByRole('button', { name: 'Reset example' }).click()
  await expect(trigger).toBeFocused()
})
test('brand.values, brand.style and ui.context use the English guidance', async ({ page }) => {
  await page.goto('/brand/guidelines/values/')
  for (const value of ['Clear', 'Accessible', 'Unified', 'Reliable'])
    await expect(page.getByRole('heading', { name: value })).toBeVisible()
  await page.goto('/brand/editorial/style/')
  await expect(page.locator('main')).toContainText('Websoft9, PostgreSQL')
  await page.goto('/resources/ui-contexts/')
  for (const href of ['/product/', '/marketing/', '/product/foundations/'])
    await expect(page.locator(`.guide a[href="${href}"]`)).toBeVisible()
  for (const context of ['product', 'marketing'])
    await expect(page.locator(`main [data-w9="${context}"]`)).toBeVisible()
})
test('i18n.layout, brand.localization and product.localization', async ({ page }) => {
  for (const width of [320, 375, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    for (const theme of ['light', 'dark']) {
      await page.goto('/product/foundations/internationalization/')
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
      await expect(page.locator('main button[lang]')).toHaveCount(6)
      await expect(page.locator('main [lang="ar"] bdi').first()).toHaveText('web-01')
      await expect(page.locator('main [lang="ar"] bdi').first()).toHaveCSS('direction', 'ltr')
      await expect(page.locator('main button[lang="de"]')).toHaveText('Bereitstellen')
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      await page.getByRole('link', { name: 'Brand localization', exact: true }).click()
      await expect(page.locator('main a[href^="/landing/?locale="]')).toHaveCount(2)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      await page.goto('/product/content/localization/')
      const count = page.getByLabel('Backup count')
      await expect(page.locator('main')).toContainText('1 backup failed')
      await count.selectOption('3')
      await expect(page.locator('main')).toContainText('3 backups failed')
      await expect(page.locator('main')).toContainText('3 个备份失败')
      await count.selectOption('0')
      await expect(page.locator('main')).toContainText('No backups failed')
      await expect(page.locator('main')).not.toContainText('Disk full')
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      await page.getByRole('button', { name: 'Theme' }).click()
    }
  }
})
test('brand.localization follows each CTA and content.formats preserves the instant and charge', async ({
  page,
}) => {
  for (const [label, title, lang] of [
    ['浏览应用', '你想部署什么应用？', 'zh-CN'],
    ['Explore apps', 'What will you deploy?', 'en'],
  ]) {
    await page.goto('/marketing/patterns/localization/')
    await page.getByRole('link', { name: label, exact: true }).click()
    await expect(page.locator('#catalog h2')).toHaveText(title)
    await expect(page.locator('html')).toHaveAttribute('lang', lang)
  }
  await page.goto('/product/content/formats/')
  for (const lang of ['en-US', 'zh-CN']) {
    const panel = page.locator(`main .w9-panel[lang="${lang}"]`)
    await expect(panel.locator('time')).toHaveAttribute('datetime', '2026-05-14T08:30:00Z')
    await expect(panel).toContainText(/USD\s*29\.00/)
    await expect(panel).toContainText(lang === 'en-US' ? 'per month' : '每月')
  }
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
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.locator('aside .domains').getByRole('link', { name: 'Product UI' }).click()
  await expect(page.locator('h1')).toHaveText('Product UI')
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('button', { name: 'Foundations', exact: true }).click()
  await page.locator('aside').getByRole('link', { name: 'Colors', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Colors' })).toBeVisible()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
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
  await (await revealNavLink(page, 'switch')).click()
  const toggle = page.getByRole('switch')
  await toggle.click()
  await expect(toggle).not.toBeChecked()
})
test('all pages render and examples work', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/')
  const visited = new Set<string>()
  test.setTimeout(180000)
  for (const domain of [...domains, resources]) {
    if (domain === resources) await page.goto(domain.url)
    else await page.locator(`header .domains a[href="${domain.url}"]`).click()
    visited.add(domain.url)
    await expect(page.locator('.doc > h1')).toHaveText(domain.en)
    for (const group of domain.groups) {
      if (domain !== resources) {
        const button = page.locator('aside').getByRole('button', { name: group.en, exact: true })
        if ((await button.getAttribute('aria-expanded')) === 'false') await button.click()
      }
      for (const key of group.links) {
        const link = page.locator(`aside section a[href="${docUrl(key)}"]`)
        await link.click()
        await expect(link).toHaveAttribute('aria-current', 'page')
        await expect(page.locator('.doc > h1')).toHaveText(entries.find((p) => p.key === key)!.title)
        await expect(page.locator('main .doc > :nth-child(3)')).toBeVisible()
        visited.add(key)
      }
    }
  }
  expect(visited).toEqual(new Set(entries.map((p) => p.key)))
  await (await revealNavLink(page, 'ai-chat')).click()
  await page.getByLabel('Message', { exact: true }).fill('CPU?')
  await page.getByLabel('Send', { exact: true }).click()
  await expect(page.getByRole('log')).toContainText('32%')
  expect(errors).toEqual([])
})
test('automated accessibility checks', async ({ page }) => {
  test.setTimeout(120000)
  await page.goto('/')
  for (const hash of new Set([
    'overview',
    'colors',
    'button',
    'dialog',
    'dashboard',
    'ai-chat',
    'marketing',
    'field',
    'textarea',
    'checkbox',
    'alert',
    'confirm-dialog',
    ...entries.filter((entry) => entry.ruleIds.length).map((entry) => entry.key),
  ])) {
    if (hash !== 'overview') {
      await (await revealNavLink(page, hash)).click()
      await expect(page.locator(`aside a[href="${docUrl(hash)}"]`)).toHaveAttribute(
        'aria-current',
        'page',
      )
    }
    if (hash === 'dialog') await page.getByRole('button', { name: 'View server' }).click()
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect.soft(violations.map((v) => [hash, v.id, v.nodes.map((n) => n.target)])).toEqual([])
    await page.keyboard.press('Escape')
  }
})
