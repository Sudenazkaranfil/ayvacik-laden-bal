import { BUSINESS } from '@/content/site';
import { OrderButton } from '../OrderButton';
import { Photo } from '../Photo';
import { WhatsAppIcon } from '../icons';

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-forest text-paper">
      <div aria-hidden className="hex-pattern drift pointer-events-none absolute -inset-6 opacity-[0.07]" />
      <div className="container-page relative grid items-center gap-6 py-8 lg:grid-cols-[1.1fr_1fr] lg:gap-8 lg:py-12">
        <div>
          <p className="rise eyebrow mb-3 text-honey-light">
            Çanakkale · Ayvacık
            <span aria-hidden className="hidden h-px w-3 bg-honey-light/50 sm:block" />
            <span className="hidden sm:inline">{BUSINESS.region}</span>
          </p>
          <h1 id="hero-title" className="rise text-[3rem] leading-[1.02] sm:text-[4rem] lg:text-[4.5rem]" style={{ '--d': '80ms' } as React.CSSProperties}>
            Arının emeği,
            <br />
            <em className="text-honey-light">doğanın</em> armağanı.
          </h1>
          <p className="rise mt-3 max-w-[34rem] text-lg leading-relaxed text-paper/80" style={{ '--d': '160ms' } as React.CSSProperties}>
            Laden, dilfil, hayıt, karaçaltı, liken, meşe, halat ve çam&apos;dan toplanan — yılda bir kez hasat edilen,
            ilaçsız ve katkısız bal. Kovanlarımızdan doğrudan sofranıza.
          </p>
          <div className="rise mt-4 flex flex-wrap gap-2" style={{ '--d': '240ms' } as React.CSSProperties}>
            <OrderButton
              wa="hero"
              id="hero-order-cta"
              className="flex min-h-6 items-center gap-1 rounded-full bg-honey px-3 font-semibold text-forest shadow-soft transition-colors hover:bg-honey-light"
            >
              <WhatsAppIcon />
              WhatsApp ile Sipariş Ver
            </OrderButton>
            <a
              href="#urunler"
              className="flex min-h-6 items-center rounded-full border border-paper/30 px-3 font-medium transition-colors hover:border-paper/70"
            >
              Ürünleri Keşfet
            </a>
          </div>
          <div className="rise mt-5 max-w-[34rem] rounded-card border border-white/10 bg-white/[0.04] p-2 text-sm" style={{ '--d': '320ms' } as React.CSSProperties}>
            <p className="font-semibold text-honey-light">T.C. Tarım ve Orman Bakanlığı Kayıtlı</p>
            <p className="mt-0.5 text-paper/75">
              Arıcı İşletme No: <strong className="text-paper">{BUSINESS.registryNo}</strong> · {BUSINESS.producerName}
            </p>
          </div>
        </div>

        <figure className="rise relative mx-auto w-full max-w-[30rem]" style={{ '--d': '120ms' } as React.CSSProperties}>
          <div className="overflow-hidden rounded-t-[12rem] rounded-b-card border border-honey/30 shadow-2xl">
            <Photo
              name="gallery_3"
              priority
              alt="Kovan içi, ışık alan bal dolu petek çerçeveleri"
              sizes="(min-width: 1024px) 480px, 90vw"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <figcaption className="absolute -bottom-2 left-2 rounded-xl bg-paper px-2 py-1 font-display text-lg text-ink italic shadow-soft sm:-left-3">
            Kovan içi, hasat öncesi
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
