import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import guidance from '../specs/design-rules.json' with { type: 'json' }
import translations from '../apps/docs/app/rules.zh.json' with { type: 'json' }
import { domains, domainFor } from '../apps/docs/app/navigation'
import entries from '../apps/docs/.content/pages.json' with { type: 'json' }
async function toggleTranslation(page: Page) {
  const url = new URL(page.url())
  url.search = url.search ? '' : '?translation=zh'
  await page.goto(url.href)
  await expect(page.locator('html')).toHaveAttribute('lang', url.search ? 'zh-CN' : 'en')
}
async function revealNavLink(page: Page, href: string) {
  const key = href.slice(1)
  const domain = domainFor(key)!
  const area = page.locator(`header .domains a[href="#${domain.id}"]`)
  if (!(await area.getAttribute('aria-current'))) await area.click()
  const link = page.locator(`aside a[href="${href}"]`)
  await expect(area).toHaveAttribute('aria-current', 'true')
  const group = domain.groups.find((g) => g.links.includes(key))!
  const button = page.locator('aside nav section > button').nth(domain.groups.indexOf(group))
  if ((await button.getAttribute('aria-expanded')) === 'false') await button.click()
  return link
}
test('design.philosophy, design.principles and design.directions: compare identical readings', async ({
  page,
}) => {
  for (const zh of [false, true]) {
    await page.goto(zh ? '/?translation=zh#introduction' : '/#introduction')
    await expect(page.locator('.industrial-hero')).toContainText(
      zh ? '工业极简主义' : 'Industrial minimalism',
    )
    const next = page.locator('.guide a[href="#design-principles"]')
    await next.focus()
    await page.keyboard.press('Enter')
    await expect(page.locator('.industrial-principle')).toHaveCount(5)
    await page.locator('.guide a[href="#visual-directions"]').click()
    const samples = page.locator('.industrial-readings')
    await expect(samples).toHaveCount(2)
    await expect(samples.first()).toContainText(zh ? '更新至 v2.4 失败' : 'Update to v2.4 failed')
    expect(await samples.first().innerText()).toEqual(await samples.last().innerText())
    for (const width of [1440, 375]) {
      await page.setViewportSize({ width, height: 900 })
      const [a, b] = await page
        .locator('.industrial-study')
        .evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().top))
      if (width === 1440) expect(a).toEqual(b)
      else expect(b).toBeGreaterThan(a)
    }
  }
})
test('guidance matches the English agent download and optional translations', async ({ page }) => {
  await page.goto('/#skills')
  const link = page.locator('main a[href="/design-rules.json"]')
  await expect(link).toBeVisible()
  expect(await (await page.request.get('/design-rules.json')).json()).toEqual(guidance)
  for (const locale of ['en', 'zh'] as const) {
    if (locale === 'zh') await toggleTranslation(page)
    for (const rule of [...guidance.rules, ...guidance.guides]) {
      const key = 'component' in rule ? rule.component : rule.page
      await (await revealNavLink(page, `#${key}`)).click()
      const text = locale === 'zh' ? (translations[rule.id as keyof typeof translations] ?? rule) : rule
      for (const field of [text.when, text.action, text.check])
        await expect(page.locator('main')).toContainText(field)
    }
  }
})
test('governance.release: Changelog connects both locales to the build manifest', async ({ page }) => {
  await page.goto('/#changelog')
  for (const width of [1440, 375, 320]) {
    await page.setViewportSize({ width, height: 900 })
    for (const theme of ['light', 'dark']) {
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
      for (const [locale, label] of [
        ['en', 'Build manifest (JSON)'],
        ['zh', '构建清单（JSON）'],
      ]) {
        await page.goto(locale === 'zh' ? '/?translation=zh#changelog' : '/#changelog')
        const link = page.getByRole('link', { name: label, exact: true })
        await expect(link).toHaveAttribute('href', '/release-manifest.json')
        await link.focus()
        await expect(link).toBeFocused()
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
          width,
        )
        const { violations } = await new AxeBuilder({ page }).include('.guide').analyze()
        expect(violations).toEqual([])
      }
      await page.getByRole('button', { name: 'Theme' }).click()
    }
  }
  const response = await page.request.get('/release-manifest.json')
  expect(response.ok()).toBe(true)
  const manifest = await response.json()
  expect(manifest.version).toBe(1)
  expect(manifest.catalogs['design-rules'].version).toBe(guidance.version)
})
test('brand.identity keeps the approved definition and the two domains across locales', async ({
  page,
}) => {
  const expected = {
    en: 'Websoft9 is a unified control panel for applications and infrastructure.',
    zh: 'Websoft9 是集中管理应用与基础设施的控制面板。',
  }
  const { domains, headline } = guidance.positioning
  expect(Object.keys(domains).sort()).toEqual(['applications', 'infrastructure'])
  for (const lang of ['en', 'zh'] as const) {
    const url = lang === 'zh' ? '/?translation=zh' : '/'
    await page.goto(`${url}#brand-introduction`)
    await expect(page.locator('main .brand-stage strong')).toHaveText(expected[lang])
    for (const domain of Object.values(domains))
      await expect(page.locator('main')).toContainText(domain[lang])
    for (const word of ['API', 'MCP', 'Skill']) await expect(page.locator('main')).toContainText(word)
    await page.goto(`${url}#marketing`)
    await expect(page.locator('main .w9-hero h1')).toHaveText(headline[lang])
  }
})
test('Brand navigation, assets and interaction examples', async ({ page }) => {
  await page.goto('/#brand-introduction')
  const group = page.getByRole('button', { name: 'Visual identity', exact: true })
  await expect(group).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('aside a[href="#brand"]')).toHaveCount(0)
  await group.click()
  await expect(group).toHaveAttribute('aria-expanded', 'true')
  await group.click()
  await expect(page.locator('aside a[href="#brand"]')).toHaveCount(0)
  await group.click()
  await page.locator('aside a[href="#brand"]').click()
  for (const asset of ['websoft9', 'mark']) {
    await expect(page.locator(`main a[download][href="/${asset}.svg"]`)).toBeVisible()
    await expect(page.locator(`main .logo-sample img[src="/${asset}.svg"]`)).toHaveJSProperty(
      'complete',
      true,
    )
    expect(
      await page
        .locator(`main .logo-sample img[src="/${asset}.svg"]`)
        .evaluate((img: HTMLImageElement) => img.naturalWidth),
    ).toBeGreaterThan(0)
  }
  await (await revealNavLink(page, '#interaction')).click()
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
          await page.goto(new URL('#' + view, page.url()).href)
          if (width === 1440)
            await expect(await revealNavLink(page, `#${view}`)).toHaveAttribute('aria-current', 'page')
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
        await toggleTranslation(page)
      }
      await page.getByRole('button', { name: 'Theme' }).click()
    }
  }
})
test('ui.context, layout.density and type.hierarchy isolate density and share action states', async ({
  page,
}) => {
  await page.goto('/#layout')
  const panels = page.locator('.context-comparison section')
  await expect(panels).toHaveCount(2)
  for (const width of [1440, 375, 320]) {
    await page.setViewportSize({ width, height: 900 })
    for (const theme of ['light', 'dark']) {
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
      for (const label of ['View dashboard', '查看控制台']) {
        await expect(panels.first().getByRole('link')).toHaveText(label)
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
        await toggleTranslation(page)
      }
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
        await toggleTranslation(page)
      }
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
    await page.goto('/#internationalization')
    await expect(page.getByRole('heading', { name: 'Internationalization' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Language' })).toHaveCount(0)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await page.getByText('中文参考译文').click()
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
    await page.goto('/#typography')
    await expect(page.locator('main p').first()).toContainText('Websoft9 Cloud Apps')
  })
})
test('field.validation, form.choice and form.multiline keep user input', async ({ page }) => {
  await page.goto('/#field')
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
  await page.goto('/#textarea')
  const field = page.getByRole('textbox', { name: 'Backup notes' })
  await field.fill('x'.repeat(202))
  await expect(field).toHaveValue('x'.repeat(200))
})
test('alert.priority, confirm.destructive and table.row-action preserve focus', async ({ page }) => {
  await page.goto('/#alert')
  await expect(page.getByRole('status')).toContainText('pending')
  await page.getByRole('button', { name: 'Simulate failure' }).click()
  await expect(page.locator('main').getByRole('alert')).toContainText('443')
  await expect(page.getByRole('button', { name: 'Reset example' })).toBeFocused()
  await page.goto('/#confirm-dialog')
  const backup = page.getByRole('button', { name: 'Delete backup' })
  await backup.click()
  await page.keyboard.press('Escape')
  await expect(backup).toBeFocused()
  await backup.click()
  await page.getByRole('alertdialog').getByRole('button', { name: 'Delete backup' }).click()
  await expect(page.getByRole('button', { name: 'Reset example' })).toBeFocused()
  await page.goto('/#table')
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
test('brand.culture, brand.style and ui.context work in both languages', async ({ page }) => {
  await page.goto('/#brand-culture')
  for (const locale of ['en', 'zh'] as const) {
    await page.goto(new URL('#brand-culture', page.url()).href)
    for (const statement of guidance.culture.statements)
      await expect(page.locator('main')).toContainText(statement[locale])
    await expect(page.locator('main a[href="' + guidance.culture.source + '"]')).toBeVisible()
    await page.goto(new URL('#brand-style', page.url()).href)
    await expect(page.locator('main')).toContainText('Websoft9, PostgreSQL')
    await page.goto(new URL('#ui-contexts', page.url()).href)
    for (const [context, config] of Object.entries(guidance.contexts)) {
      await expect(page.locator(`.guide a[href="#${config.group}"]`)).toBeVisible()
      if (context !== 'documentation')
        await expect(page.locator(`main [data-w9="${context}"]`)).toBeVisible()
    }
    await toggleTranslation(page)
  }
})
test('i18n.layout, brand.localization and product.localization', async ({ page }) => {
  for (const width of [320, 375, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    for (const theme of ['light', 'dark']) {
      await page.goto('/#internationalization')
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
      await expect(page.locator('main button[lang]')).toHaveCount(6)
      await expect(page.locator('main [lang="ar"] bdi').first()).toHaveText('web-01')
      await expect(page.locator('main [lang="ar"] bdi').first()).toHaveCSS('direction', 'ltr')
      await expect(page.locator('main button[lang="de"]')).toHaveText('Bereitstellen')
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      await page.getByRole('link', { name: 'Brand localization', exact: true }).click()
      await expect(page.locator('main a[href^="/landing/?locale="]')).toHaveCount(2)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      await page.goto('/#product-localization')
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
    await page.goto('/#brand-localization')
    await page.getByRole('link', { name: label, exact: true }).click()
    await expect(page.locator('#catalog h2')).toHaveText(title)
    await expect(page.locator('html')).toHaveAttribute('lang', lang)
  }
  await page.goto('/#formats')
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
  await toggleTranslation(page)
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.locator('aside .domains').getByRole('link', { name: '产品界面' }).click()
  await expect(page.locator('h1')).toHaveText('产品界面')
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('button', { name: '设计基础', exact: true }).click()
  await page.locator('aside').getByRole('link', { name: '色彩', exact: true }).click()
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
  await (await revealNavLink(page, '#switch')).click()
  const toggle = page.getByRole('switch')
  await toggle.click()
  await expect(toggle).not.toBeChecked()
})
test('all pages render and examples work', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/')
  const visited = new Set<string>()
  for (const domain of domains) {
    await page.locator(`header .domains a[href="#${domain.id}"]`).click()
    await expect(page.locator('.doc > h1')).toHaveText(domain.en)
    for (const group of domain.groups) {
      const button = page.locator('aside').getByRole('button', { name: group.en, exact: true })
      if ((await button.getAttribute('aria-expanded')) === 'false') await button.click()
      for (const key of group.links) {
        const link = page.locator(`aside section a:is([href="#${key}"],[href="#${domain.id}/${key}"])`)
        await link.click()
        await expect(link).toHaveAttribute('aria-current', 'page')
        await expect(page.locator('.doc > h1')).toHaveText(entries.find((p) => p.key === key)!.title)
        await expect(page.locator('main .doc > :nth-child(3)')).toBeVisible()
        visited.add(key)
      }
    }
  }
  expect(visited).toEqual(new Set(entries.map((p) => p.key)))
  await (await revealNavLink(page, '#ai-chat')).click()
  await page.getByLabel('Message', { exact: true }).fill('CPU?')
  await page.getByLabel('Send', { exact: true }).click()
  await expect(page.getByRole('log')).toContainText('32%')
  expect(errors).toEqual([])
})
test('automated accessibility checks', async ({ page }) => {
  test.setTimeout(120000)
  await page.goto('/')
  for (const hash of [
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
    ...guidance.guides.map((entry) => entry.page),
  ]) {
    if (hash !== 'overview') {
      await (await revealNavLink(page, `#${hash}`)).click()
      await expect(page.locator(`aside a[href="#${hash}"]`)).toHaveAttribute('aria-current', 'page')
    }
    if (hash === 'dialog') await page.getByRole('button', { name: 'View server' }).click()
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect.soft(violations.map((v) => [hash, v.id, v.nodes.map((n) => n.target)])).toEqual([])
    await page.keyboard.press('Escape')
  }
})
