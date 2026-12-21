'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { BUSINESS, PRODUCTS } from '@/content/site';
import { buildOrderMessage, buildWhatsAppOrderUrl } from '@/lib/order';
import { ORDER_EVENT } from './OrderButton';
import { CheckIcon, CloseIcon, InstagramIcon, PhoneIcon, WhatsAppIcon } from './icons';

/**
 * Sipariş penceresi: native <dialog> (odak tuzağı, Esc ve erişilebilirlik tarayıcıdan).
 * Davranış eski OrderModal ile aynıdır: ürün verilirse seçilir, verilmezse önceki seçim korunur.
 */
export function OrderDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [product, setProduct] = useState(PRODUCTS[0].name);
  const [city, setCity] = useState('');
  const [note, setNote] = useState('');
  const uid = useId();

  useEffect(() => {
    const onOpen = (e: Event) => {
      const wanted = (e as CustomEvent<string | undefined>).detail;
      if (wanted) setProduct(wanted);
      ref.current?.showModal();
    };
    window.addEventListener(ORDER_EVENT, onOpen);
    return () => window.removeEventListener(ORDER_EVENT, onOpen);
  }, []);

  const close = () => ref.current?.close();
  const input = { product, city, note };

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${uid}-t`}
      className="order m-auto w-[calc(100%-32px)] max-w-[34rem] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-card bg-paper p-0 text-ink shadow-2xl"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="flex items-start justify-between gap-2 bg-forest px-3 py-2.5 text-paper">
        <div>
          <h2 id={`${uid}-t`} className="text-[1.625rem] leading-tight">
            Laden Balı Siparişi
          </h2>
          <p className="text-sm text-paper/75">Kovanımızdan doğrudan sofranıza taze hasat</p>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Kapat"
          className="grid size-5 place-items-center rounded-full text-paper/80 hover:bg-white/10 hover:text-paper"
        >
          <CloseIcon />
        </button>
      </div>

      <form className="space-y-3 p-3" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className="mb-1 text-xs font-semibold tracking-[0.14em] text-muted uppercase">Ürün Seçimi</legend>
          <div className="space-y-1">
            {PRODUCTS.map((p) => {
              const checked = product === p.name;
              return (
                <label
                  key={p.id}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl border p-1.5 transition-colors ${
                    checked ? 'border-honey bg-honey/10' : 'border-line bg-white hover:border-muted/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="product"
                    value={p.name}
                    checked={checked}
                    onChange={() => setProduct(p.name)}
                    className="sr-only"
                  />
                  <img
                    src={`/img/${p.image}-320.webp`}
                    alt=""
                    width={48}
                    height={48}
                    loading="lazy"
                    className="size-6 rounded-lg object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{p.name}</span>
                    <span className="block text-xs text-muted">{p.weightInfo}</span>
                  </span>
                  <span
                    aria-hidden
                    className={`grid size-3 shrink-0 place-items-center rounded-full border ${
                      checked ? 'border-honey bg-honey text-white' : 'border-line'
                    }`}
                  >
                    {checked && <CheckIcon width={14} height={14} />}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label htmlFor={`${uid}-city`} className="mb-1 block text-xs font-semibold tracking-[0.14em] text-muted uppercase">
            Teslimat Şehri (İsteğe Bağlı)
          </label>
          <input
            id={`${uid}-city`}
            name="city"
            type="text"
            autoComplete="address-level1"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Örn: İstanbul, Ankara, İzmir..."
            className="w-full rounded-xl border border-line bg-white px-2 py-1.5 text-base placeholder:text-muted/70 focus:border-honey focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor={`${uid}-note`} className="mb-1 block text-xs font-semibold tracking-[0.14em] text-muted uppercase">
            Sipariş Notu / Adet Talebiniz
          </label>
          <textarea
            id={`${uid}-note`}
            name="note"
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Kaç adet istediğinizi veya özel talebinizi yazabilirsiniz..."
            className="w-full resize-none rounded-xl border border-line bg-white px-2 py-1.5 text-base placeholder:text-muted/70 focus:border-honey focus:outline-none"
          />
        </div>

        <div className="rounded-xl border border-dashed border-line bg-paper-2 p-2">
          <p className="mb-0.5 text-xs font-semibold tracking-[0.14em] text-muted uppercase">Gönderilecek mesaj</p>
          <p className="text-sm whitespace-pre-line text-ink/85" data-testid="order-preview">
            {buildOrderMessage(input)}
          </p>
        </div>

        <a
          href={buildWhatsAppOrderUrl(BUSINESS.phone, input)}
          target="_blank"
          rel="noopener noreferrer"
          data-wa="dialog"
          className="flex min-h-6 w-full items-center justify-center gap-1.5 rounded-xl bg-forest px-2 font-semibold text-paper transition-colors hover:bg-forest-3"
        >
          <WhatsAppIcon className="text-[#4fd97b]" />
          WhatsApp ile Hemen Gönder
        </a>

        <div className="grid grid-cols-2 gap-1">
          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-6 items-center justify-center gap-1 rounded-xl border border-line bg-white text-sm font-medium hover:border-honey"
          >
            <InstagramIcon width={16} height={16} className="text-honey-ink" />
            Instagram DM
          </a>
          <a
            href={`tel:${BUSINESS.phoneE164}`}
            className="flex min-h-6 items-center justify-center gap-1 rounded-xl border border-line bg-white text-sm font-medium hover:border-honey"
          >
            <PhoneIcon width={16} height={16} className="text-honey-ink" />
            Telefonla Ara
          </a>
        </div>

        <p className="border-t border-line pt-2 text-center text-xs text-muted">
          Türkiye geneli kargo · Kırılmaz özenli paket
        </p>
      </form>
    </dialog>
  );
}
