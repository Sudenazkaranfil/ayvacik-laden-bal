import { BUSINESS } from '@/content/site';
import { Bee } from '../Bee';
import { OrderButton } from '../OrderButton';
import { Photo } from '../Photo';
import { PollenField } from '../PollenField';
import { WhatsAppIcon } from '../icons';

const d = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-forest text-paper">
      <div aria-hidden className="hex-pattern drift pointer-events-none absolute -inset-6 opacity-[0.08]" />
      <div
        aria-hidden
        className="glow pointer-events-none absolute top-[10%] right-[-10%] size-[44rem] rounded-full bg-[radial-gradient(circle,rgb(232_176_74/0.35),transparent_65%)]"
      />
      <PollenField />
      <Bee />

      <div className="container-page relative grid items-center gap-6 py-8 lg:grid-cols-[1.1fr_1fr] lg:gap-8 lg:py-12">
        <div>
          <p className="rise eyebrow mb-3 text-honey-light">
            Çanakkale · Ayvacık
            <span aria-hidden className="hidden h-px w-3 bg-honey-light/50 sm:block" />
            <span className="hidden sm:inline">{BUSINESS.region}</span>
          </p>
          <h1 id="hero-title" className="rise text-[3rem] leading-[1.02] font-semibold sm:text-[4rem] lg:text-[4.75rem]" style={d(80)}>
            Arının emeği,
            <br />
            <em className="text-honey-light">doğanın</em> armağanı.
          </h1>
          <p className="rise mt-3 max-w-[34rem] text-lg leading-relaxed text-paper/80" style={d(160)}>
            Laden, dilfil, hayıt, karaçaltı, liken, meşe, halat ve çam&apos;dan toplanan — yılda bir kez hasat edilen,
            ilaçsız ve katkısız bal. Kovanlarımızdan doğrudan sofranıza.
          </p>
          <div className="rise mt-4 flex flex-wrap gap-2" style={d(240)}>
            <OrderButton
              wa="hero"
              id="hero-order-cta"
              className="flex min-h-6 items-center gap-1 rounded-full bg-honey px-3 font-semibold text-forest shadow-[0_8px_30px_-8px_rgb(232_176_74/0.7)] transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-honey-light"
            >
              <WhatsAppIcon />
              WhatsApp ile Sipariş Ver
            </OrderButton>
            <a
              href="#urunler"
              className="flex min-h-6 items-center rounded-full border border-paper/30 px-3 font-medium transition-colors hover:border-honey-light hover:text-honey-light"
            >
              Ürünleri Keşfet
            </a>
          </div>
          <div className="rise mt-5 flex max-w-[34rem] items-center gap-2 text-sm" style={d(320)}>
            <svg aria-hidden viewBox="0 0 24 24" width="40" height="40" className="shrink-0 text-honey-light">
              <path d="M12 1.5 21 6.75v10.5L12 22.5 3 17.25V6.75z" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <path d="m8 12.2 2.8 2.8L16.5 9.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p>
              <span className="block font-semibold text-honey-light">T.C. Tarım ve Orman Bakanlığı Kayıtlı</span>
              <span className="text-paper/75">
                Arıcı İşletme No: <strong className="text-paper">{BUSINESS.registryNo}</strong> · {BUSINESS.producerName}
              </span>
            </p>
          </div>
        </div>

        <figure className="rise relative mx-auto w-full max-w-[26rem] pb-4" style={d(120)}>
          {/* Arkada yavaşça dönen altın altıgen */}
          <svg aria-hidden viewBox="0 0 100 100" className="spin-slow absolute -inset-[12%] text-honey-light/40">
            <path d="M50 2 92 26v48L50 98 8 74V26z" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="1.5 2.5" />
          </svg>
          <div className="relative bg-honey/70 p-[6px] hex-clip">
            <Photo
              name="gallery_3"
              priority
              alt="Kovan içi, ışık alan bal dolu petek çerçeveleri"
              sizes="(min-width: 1024px) 416px, 86vw"
              className="hex-clip aspect-[0.866] w-full object-cover"
            />
          </div>
          <figcaption className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full bg-paper px-2 py-1 font-display text-lg whitespace-nowrap text-ink italic shadow-soft">
            Kovan içi, hasat öncesi
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
