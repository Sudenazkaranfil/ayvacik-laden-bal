import { PRODUCTS } from '@/content/site';
import { OrderButton } from '../OrderButton';
import { Photo } from '../Photo';
import { CheckIcon } from '../icons';
import { SectionHead } from './SectionHead';

export function Products() {
  return (
    <section id="urunler" aria-labelledby="urunler-t" className="py-10 lg:py-14">
      <div className="container-page">
        <SectionHead
          no="04"
          eyebrow="Ürünlerimiz"
          id="urunler-t"
          title="Yılda bir hasat, saf ve doğal."
          lead="Ayvacık yaylaları ve çevresinin 8 farklı kır çiçeği, laden ve çam nektarının tek bir kovan lezzetinde buluşması."
        />
        <ul className="reveal-stagger grid gap-3 md:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <li key={p.id} style={{ '--i': i } as React.CSSProperties} className="lift flex flex-col overflow-hidden rounded-card border border-line bg-white shadow-soft">
              <div className="zoom relative overflow-hidden">
                <Photo
                  name={p.image}
                  alt={p.imageAlt}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="aspect-[5/4] w-full object-cover"
                />
                <span className="absolute top-2 left-2 rounded-full bg-paper/95 px-1.5 py-0.5 text-xs font-semibold text-honey-ink">
                  {p.badge}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-3">
                <h3 className="text-[1.75rem] leading-tight">{p.name}</h3>
                <p className="mt-0.5 text-sm font-medium text-honey-ink">{p.weightInfo}</p>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{p.description}</p>
                <ul className="mt-2 mb-3 space-y-1 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-1">
                      <CheckIcon width={18} height={18} className="mt-px shrink-0 text-forest-3" />
                      {f}
                    </li>
                  ))}
                </ul>
                <OrderButton
                  product={p.name}
                  className="mt-auto flex min-h-6 w-full items-center justify-center rounded-xl border border-forest font-semibold text-forest transition-colors hover:bg-forest hover:text-paper"
                >
                  Sipariş Ver<span className="sr-only">: {p.name}</span>
                </OrderButton>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-2 text-xs text-muted">Ürün fotoğraflarındaki ürünler gerçektir; arka planlar dijital olarak düzenlenmiştir.</p>

        <div className="reveal mt-3 flex flex-col items-start justify-between gap-2 rounded-card border border-dashed border-honey/50 bg-paper-2 p-3 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-2xl">Toptan &amp; Kurumsal veya Özel Gramaj Talepleriniz İçin</p>
            <p className="text-sm text-muted">Doğrudan üretici ile iletişime geçebilir, sipariş detaylarınızı belirtebilirsiniz.</p>
          </div>
          <OrderButton className="flex min-h-6 shrink-0 items-center rounded-xl bg-forest px-3 font-semibold text-paper hover:bg-forest-3">
            Bilgi &amp; Sipariş
          </OrderButton>
        </div>
      </div>
    </section>
  );
}
