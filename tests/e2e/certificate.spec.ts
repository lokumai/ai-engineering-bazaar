import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { expect, test } from '@playwright/test'
import { CERTIFICATES, certificateRoute } from '../../src/lib/certificates'

/**
 * The certificate pages in the export: the address a QR code opens is there, it is the only way in,
 * and a code nobody was given opens nothing.
 */

const OUT = path.resolve(process.cwd(), 'out')
const [first] = CERTIFICATES

test('a code opens its own page, on a phone too, and its picture loads', async ({ page }) => {
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto(certificateRoute(first.code))
    await expect(page.getByRole('heading', { level: 1 })).toContainText(first.name)
    await expect(page.locator('main dl')).toContainText(first.code)
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `${width}px scrolls sideways`).toBeLessThanOrEqual(width)
    const drawn = await page.locator('.bz-cert-door img').evaluate(async (img: HTMLImageElement) => {
      await img.decode()
      return img.naturalWidth
    })
    expect(drawn).toBeGreaterThan(0)
  }
})

test('a code that was never given is the 404', async ({ page }) => {
  const response = await page.goto('/dogrula/AIP-2026-000000/')
  expect(response?.status()).toBe(404)
})

test('no page of the site leads to a certificate, and the sitemap names none', () => {
  const inside = path.join(OUT, 'dogrula')
  expect(existsSync(inside), 'the certificate pages were not exported').toBe(true)
  const leads: string[] = []
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (full === inside) continue
      if (entry.isDirectory()) walk(full)
      else if (/\.(html|xml|json)$/.test(entry.name) && readFileSync(full, 'utf8').includes('/dogrula/')) leads.push(path.relative(OUT, full))
    }
  }
  walk(OUT)
  expect(leads).toEqual([])
})
