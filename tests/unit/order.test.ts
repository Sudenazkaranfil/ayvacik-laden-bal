import { describe, expect, it } from 'vitest';
import { buildOrderMessage, buildWhatsAppOrderUrl } from '@/lib/order';

const HEAD = 'Merhaba Sadık Bey, Ayvacık Laden Balı siparişi vermek istiyorum.';

describe('buildOrderMessage', () => {
  it('yalnızca ürün', () => {
    expect(buildOrderMessage({ product: 'Doğal Petek Balı' })).toBe(`${HEAD}\nÜrün: Doğal Petek Balı`);
  });

  it('ürün + il + not, kenar boşlukları kırpılır', () => {
    expect(
      buildOrderMessage({ product: 'Saf Süzme Balı', city: '  İzmir ', note: ' 2 kavanoz\nkapıya bırakın  ' }),
    ).toBe(`${HEAD}\nÜrün: Saf Süzme Balı\nGönderim İli: İzmir\nNot: 2 kavanoz\nkapıya bırakın`);
  });

  it('yalnızca boşluktan oluşan il ve not eklenmez', () => {
    expect(buildOrderMessage({ product: 'X', city: '   ', note: '\n\t' })).toBe(`${HEAD}\nÜrün: X`);
  });

  it('il olmadan not', () => {
    expect(buildOrderMessage({ product: 'X', note: 'acil' })).toBe(`${HEAD}\nÜrün: X\nNot: acil`);
  });
});

describe('buildWhatsAppOrderUrl', () => {
  it('numara 90 ile başlar, mesaj encodeURIComponent ile kodlanır', () => {
    const url = buildWhatsAppOrderUrl('05459720349', { product: 'Süzme & Petek Balı', city: 'Ankara' });
    expect(url.startsWith('https://wa.me/905459720349?text=')).toBe(true);
    const text = decodeURIComponent(url.split('?text=')[1]);
    expect(text).toBe(`${HEAD}\nÜrün: Süzme & Petek Balı\nGönderim İli: Ankara`);
    expect(url).toContain('%26'); // & kodlanmış olmalı
  });

  it('eski sitenin ürettiği bilinen URL ile birebir aynı', () => {
    expect(buildWhatsAppOrderUrl('05459720349', { product: 'Doğal Petek Balı' })).toBe(
      'https://wa.me/905459720349?text=' +
        encodeURIComponent(`${HEAD}\nÜrün: Doğal Petek Balı`),
    );
  });
});
