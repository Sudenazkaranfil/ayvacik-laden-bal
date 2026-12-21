import { BUSINESS } from '@/content/site';
import { OrderButton } from '../OrderButton';
import { InstagramIcon, PhoneIcon, PinIcon } from '../icons';

export function Contact() {
  return (
    <section id="siparis" aria-labelledby="siparis-t" className="relative overflow-hidden bg-forest py-10 text-paper lg:py-14">
      <div aria-hidden className="hex-pattern pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="container-page relative max-w-[48rem] text-center">
        <p className="eyebrow mb-2 justify-center text-honey-light">Sipariş &amp; İletişim</p>
        <h2 id="siparis-t" className="reveal text-[2.5rem] leading-[1.1] sm:text-[3.5rem]">
          Sofranıza Ayvacık&apos;tan <em className="text-honey-light">bir lezzet</em> gelsin.
        </h2>
        <p className="reveal mx-auto mt-2 max-w-[36rem] text-lg text-paper/75">
          WhatsApp veya Instagram üzerinden bize yazın, size en kısa sürede dönelim. Türkiye&apos;nin her yerine özenle
          paketleyerek kargo ile gönderiyoruz.
        </p>
        <div className="reveal mt-4 flex flex-wrap justify-center gap-1.5">
          <OrderButton className="flex min-h-6 items-center rounded-full bg-honey px-3 font-semibold text-forest hover:bg-honey-light">
            Sipariş Formunu Aç
          </OrderButton>
          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-6 items-center gap-1 rounded-full border border-paper/30 px-3 font-medium hover:border-paper/70"
          >
            <InstagramIcon width={18} height={18} /> Instagram DM
          </a>
          <a
            href={`tel:${BUSINESS.phoneE164}`}
            className="flex min-h-6 items-center gap-1 rounded-full border border-paper/30 px-3 font-medium hover:border-paper/70"
          >
            <PhoneIcon width={18} height={18} /> {BUSINESS.phoneFormatted}
          </a>
        </div>
        <ul className="mt-4 flex flex-col items-center gap-x-3 gap-y-0.5 text-sm text-paper/70 sm:flex-row sm:flex-wrap sm:justify-center">
          <li>Türkiye geneli güvenli kargo</li>
          <li aria-hidden className="hidden sm:block">·</li>
          <li>Kırılmaz darbe emici özenli paketleme</li>
          <li aria-hidden className="hidden sm:block">·</li>
          <li>Cam kavanoz</li>
        </ul>
        <p className="mt-4 inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] px-2 py-1.5 text-sm text-paper/80">
          <PinIcon width={16} height={16} className="shrink-0 text-honey-light" />
          {BUSINESS.location} · Arıcı İşletme No: {BUSINESS.registryNo} ({BUSINESS.producerName})
        </p>
      </div>
    </section>
  );
}
