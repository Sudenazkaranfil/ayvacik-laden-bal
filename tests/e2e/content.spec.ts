import { expect, test } from '@playwright/test';

test('WhatsApp en fazla 4 yerde: üst menü, giriş, sipariş penceresi, mobil buton', async ({ page }) => {
  await page.goto('/');
  const found = await page.$$eval('a, button', (els) =>
    els
      .filter((e) => /whatsapp/i.test(e.textContent ?? '') || (e.getAttribute('href') ?? '').includes('wa.me'))
      .map((e) => e.getAttribute('data-wa')),
  );
  expect(found.length).toBeLessThanOrEqual(4);
  expect(found.sort()).toEqual(['dialog', 'header', 'hero', 'mobile']);
});

test('SSS tıklayınca açılır; kargo, iade ve kırılma kuralları yazılı', async ({ page }) => {
  await page.goto('/');
  const item = page.locator('#sss details', { hasText: 'kırılır veya sızarsa' });
  await expect(item).not.toHaveAttribute('open', '');
  await item.locator('summary').click();
  await expect(item).toHaveAttribute('open', '');
  await expect(item).toContainText('koşulsuz olarak anında yeni ürününüz ücretsiz gönderilir');
  await expect(page.locator('#sss')).toContainText('ortalama 1–3 iş günü');
  await expect(page.locator('#sss')).toContainText('teslimden itibaren 14 gün içinde iade edebilirsiniz');
});

test('SEO: başlık, açıklama, canonical, OG görseli, tek h1', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Ayvacık Laden Bal/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Ayvacık/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://ayvacikladenbal.com.tr/');
  // Eski sitedeki Search Console doğrulama kodu korunmalı.
  await expect(page.locator('meta[name="google-site-verification"]')).toHaveAttribute(
    'content',
    'uSh3oXpBlkISHIY_Lzo0JerqH6yeH2gqMtRLwZ6aAlc',
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /opengraph-image/);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
});

test('JSON-LD: LocalBusiness + 3 Product, uydurma alan yok', async ({ page }) => {
  await page.goto('/');
  const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  const graph = data['@graph'] as Record<string, unknown>[];
  const biz = graph.find((n) => n['@type'] === 'LocalBusiness')!;
  expect(biz.telephone).toBe('+905459720349');
  expect(biz.foundingDate).toBe('2006');
  expect(graph.filter((n) => n['@type'] === 'Product')).toHaveLength(3);
  const text = JSON.stringify(data);
  for (const forbidden of ['aggregateRating', 'review', 'offers', 'price']) expect(text).not.toContain(forbidden);
});

test('robots.txt ve sitemap.xml', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('Sitemap: https://ayvacikladenbal.com.tr/sitemap.xml');
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('<loc>https://ayvacikladenbal.com.tr/</loc>');
});
