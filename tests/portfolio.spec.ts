import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const viewports = [
  { name: 'Small mobile', width: 320, height: 568 },
  { name: 'Standard mobile', width: 390, height: 844 },
  { name: 'Large mobile', width: 430, height: 932 },
  { name: 'Tablet', width: 768, height: 1024 },
  { name: 'Laptop', width: 1366, height: 768 },
  { name: 'Desktop', width: 1920, height: 1080 },
]

for (const viewport of viewports) {
  test(`${viewport.name}: responsive layout`, async ({ page }) => {
    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height,
    })

    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)

    await expect(page.locator('h1')).toBeVisible()

    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth >
      window.innerWidth + 1
    )

    expect(overflow).toBe(false)
  })
}

test('All five projects are displayed', async ({ page }) => {
  await page.goto('/')

  for (const name of [
    'CloudML Ops',
    'Network Traffic Classifier',
    'Voice FAQ Assistant',
    'CloudOps CI/CD',
    'MiniLang',
  ]) {
    await expect(
      page.getByRole('heading', { name, exact: true })
    ).toBeVisible()
  }
})

test('Navigation anchors exist and work', async ({ page }) => {
  await page.goto('/')

  const links = page.locator('nav a[href^="#"]')

  expect(await links.count()).toBe(5)

  for (const link of await links.all()) {
    const href = await link.getAttribute('href')

    expect(href).toBeTruthy()

    await expect(page.locator(href!)).toHaveCount(1)
    await link.click()

    await expect(page).toHaveURL(
      new RegExp(href + '$')
    )
  }
})

test('Technical case studies expand', async ({ page }) => {
  await page.goto('/')

  const studies = page.locator('details.case-study')

  await expect(studies).toHaveCount(5)

  for (const study of await studies.all()) {
    await study.locator('summary').click()
    await expect(study).toHaveAttribute('open', '')

    await study.locator('summary').click()
    await expect(study).not.toHaveAttribute('open', '')
  }
})

test('Project images load successfully', async ({ page }) => {
  await page.goto('/')

  await page.locator('details.case-study').evaluateAll(
    elements => elements.forEach(
      element => element.setAttribute('open', '')
    )
  )

  const images = page.locator('main img')

  expect(await images.count()).toBeGreaterThan(0)

  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded()

    await expect.poll(() =>
      image.evaluate(element => {
        const img = element as HTMLImageElement
        return img.complete && img.naturalWidth > 0
      })
    ).toBe(true)

    if (await image.evaluate(el => el.classList.contains('organization-logo'))) {
      await expect(image).toHaveAttribute('alt', '')
    } else {
      await expect(image).toHaveAttribute('alt', /\S+/)
    }
  }
})

test('Contact links are present', async ({ page }) => {
  await page.goto('/')

  const contact = page.locator('#contact')

  await expect(
    contact.locator('a[href^="mailto:"]')
  ).toBeVisible()

  await expect(
    contact.getByRole('link', { name: 'GitHub' })
  ).toHaveAttribute('href', 'https://github.com/1kab1')

  await expect(
    contact.getByRole('link', { name: 'LinkedIn' })
  ).toHaveAttribute('href', /linkedin\.com/)
})

test('New-tab links have safe attributes', async ({ page }) => {
  await page.goto('/')

  for (const link of await page.locator('a[target="_blank"]').all()) {
    await expect(link).toHaveAttribute('rel', /noopener/)
  }
})

test('Keyboard skip link works', async ({ page }) => {
  await page.goto('/')

  await page.keyboard.press('Tab')

  await expect(
    page.getByRole('link', { name: 'Skip to content' })
  ).toBeFocused()

  await page.keyboard.press('Enter')

  await expect(page.locator('#main')).toBeFocused()
})

test('No browser runtime errors', async ({ page }) => {
  const errors: string[] = []

  page.on('pageerror', error => errors.push(error.message))

  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)

  expect(errors).toEqual([])
})

for (const width of [390, 1366]) {
  test(`Accessibility audit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')

    await page.locator('details.case-study').evaluateAll(
      elements => elements.forEach(
        element => element.setAttribute('open', '')
      )
    )

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()

    expect(results.violations).toEqual([])
  })
}
