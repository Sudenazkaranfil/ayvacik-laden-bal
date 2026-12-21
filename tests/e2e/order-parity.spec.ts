import { expect, test, type Page } from '@playwright/test';

/**
 * İlk sürüm ile bu sürümün sipariş penceresi aynı girdilerle aynı WhatsApp
 * bağlantısını üretmeli. İki site yan yana açılır, form doldurulur, href'ler karşılaştırılır.
 */
const LEGACY = 'http://localhost:4174/';
const PRODUCTS = ['Süzme & Petek Balı', 'Doğal Petek Balı', 'Saf Süzme Balı'];
const CASES = [
  { product: null, city: '', note: '' },
  { product: 1, city: 'İzmir', note: '' },
  { product: 2, city: '  Çanakkale  ', note: '2 kavanoz, kapıya bırakın lütfen & teşekkürler' },
  { product: 0, city: '', note: 'Çok satırlı\nnot: #1 ?=%' },
  { product: 1, city: '   ', note: '   ' },
] as const;

async function legacyHref(page: Page, c: (typeof CASES)[number]) {
  await page.goto(LEGACY);
  await page.locator('#hero-order-cta').click();
  const modal = page.locator('div.fixed.inset-0').filter({ hasText: 'Laden Balı Siparişi' });
  if (c.product !== null) await modal.getByRole('button', { name: PRODUCTS[c.product] }).click();
  await modal.getByPlaceholder('Örn: İstanbul').fill(c.city);
  await modal.locator('textarea').fill(c.note);
  return modal.locator('a[href^="https://wa.me/"]').getAttribute('href');
}

async function newHref(page: Page, c: (typeof CASES)[number]) {
  await page.goto('/');
  await page.locator('#hero-order-cta').click();
  const dialog = page.getByRole('dialog', { name: 'Laden Balı Siparişi' });
  await expect(dialog).toBeVisible();
  if (c.product !== null) await dialog.getByText(PRODUCTS[c.product], { exact: true }).click();
  await dialog.getByLabel('Teslimat Şehri').fill(c.city);
  await dialog.getByLabel('Sipariş Notu').fill(c.note);
  return dialog.locator('a[href^="https://wa.me/"]').getAttribute('href');
}

for (const [i, c] of CASES.entries()) {
  test(`WhatsApp mesajı ilk sürümle birebir aynı #${i + 1}`, async ({ browser }) => {
    const [a, b] = await Promise.all([browser.newPage(), browser.newPage()]);
    const [oldHref, newHrefVal] = await Promise.all([legacyHref(a, c), newHref(b, c)]);
    expect(oldHref).toBeTruthy();
    expect(newHrefVal).toBe(oldHref);
  });
}

test('ürün kartından açılınca o ürün seçili gelir (ilk sürümle aynı)', async ({ browser }) => {
  const [a, b] = await Promise.all([browser.newPage(), browser.newPage()]);
  await a.goto(LEGACY);
  await a.locator('#urunler').getByRole('button', { name: /Sipariş Ver/ }).nth(2).click();
  // İlk sürümün penceresi önce ilk ürünle açılıp bir sonraki render'da seçimi günceller: güncellenmesini bekle.
  const oldLink = a.locator('div.fixed.inset-0 a[href^="https://wa.me/"]');
  await expect(oldLink).toHaveAttribute('href', new RegExp(encodeURIComponent('Saf Süzme Balı')));
  const oldHref = await oldLink.getAttribute('href');
  await b.goto('/');
  await b.locator('#urunler').getByRole('button', { name: /Sipariş Ver/ }).nth(2).click();
  const newHrefVal = await b.getByRole('dialog').locator('a[href^="https://wa.me/"]').getAttribute('href');
  expect(newHrefVal).toBe(oldHref);
});
