import { expect, test } from '@playwright/test';

const WIDTHS = [360, 390, 768, 1280, 1440];

for (const width of WIDTHS) {
  test(`${width}px: yatay taşma ve konsol hatası yok`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    // Sayfanın sonuna kadar kaydır (geç yüklenen görseller ve animasyonlar dahil)
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 30));
      }
    });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, 'yatay taşma (px)').toBeLessThanOrEqual(0);

    // Sipariş penceresi de taşmamalı
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator('#hero-order-cta').click();
    const box = await page.getByRole('dialog').boundingBox();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(width);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    expect(errors).toEqual([]);
  });
}

test('mobilde sabit sipariş butonu görünür, masaüstünde gizli', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('[data-wa="mobile"]')).toBeVisible();
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(page.locator('[data-wa="mobile"]')).toBeHidden();
});

test('üst menü yapışkan', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, 3000));
  const top = await page.locator('header').evaluate((el) => el.getBoundingClientRect().top);
  expect(top).toBe(0);
});

test('azaltılmış harekette animasyon yok', async ({ browser }) => {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  await page.goto('http://localhost:4173/');
  const names = await page.$$eval('.rise, .reveal, .drift, .glow, .spin-slow, .drip, .reveal-stagger > *, .grow-x', (els) => els.map((e) => getComputedStyle(e).animationName));
  expect(names.length).toBeGreaterThan(0);
  expect(new Set(names)).toEqual(new Set(['none']));
  await page.waitForTimeout(3000);
  await expect(page.getByTestId('pollen')).toHaveCount(0);
});

test('polenler sayfa yüklendikten sonra başlar, konsol hatası yok', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page.getByTestId('pollen')).toHaveAttribute('data-running', 'true', { timeout: 8000 });
  expect(errors).toEqual([]);
});
