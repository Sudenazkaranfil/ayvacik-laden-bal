/**
 * Sipariş penceresinin WhatsApp mesajı.
 * Eski sitedeki (src/components/OrderModal.tsx → buildWhatsAppUrl) mantığın
 * birebir kopyasıdır; değiştirmeyin. tests/unit/order.test.ts ve
 * tests/e2e/order-parity.spec.ts eşdeğerliği doğrular.
 */
export interface OrderInput {
  product: string;
  city?: string;
  note?: string;
}

export function buildOrderMessage({ product, city = '', note = '' }: OrderInput): string {
  let msg = `Merhaba Sadık Bey, Ayvacık Laden Balı siparişi vermek istiyorum.\nÜrün: ${product}`;
  if (city.trim()) {
    msg += `\nGönderim İli: ${city.trim()}`;
  }
  if (note.trim()) {
    msg += `\nNot: ${note.trim()}`;
  }
  return msg;
}

/** phone: başında 0 olan yerel numara (ör. 05459720349) → wa.me/905459720349 */
export function buildWhatsAppOrderUrl(phone: string, input: OrderInput): string {
  return `https://wa.me/9${phone}?text=${encodeURIComponent(buildOrderMessage(input))}`;
}
