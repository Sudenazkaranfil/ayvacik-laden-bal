import { PILLARS, PRACTICES } from '@/content/site';
import { CheckIcon, HexIcon } from '../icons';
import { SectionHead } from './SectionHead';

export function WhyUs() {
  return (
    <section id="neden" aria-labelledby="neden-t" className="border-t border-line bg-paper-2 py-10 lg:py-14">
      <div className="container-page">
        <SectionHead
          no="02"
          eyebrow="Neden Laden Bal?"
          id="neden-t"
          title={
            <>
              Fark, kovandan değil, <em className="text-honey-ink">yılların deneyiminden</em> geliyor.
            </>
          }
          lead="Doğanın bize sunduğu saf lezzeti bozmadan, geleneksel arıcılık ilkelerine bağlı kalarak üretiyoruz."
        />
        <ul className="reveal-stagger grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <li key={p.title} style={{ '--i': i } as React.CSSProperties} className="lift rounded-card border border-line bg-paper p-3">
              <HexIcon width={40} height={40} className="draw text-honey" />
              <p className="mt-2 eyebrow text-[0.6875rem] text-muted">{p.subtitle}</p>
              <h3 className="mt-0.5 text-2xl">{p.title}</h3>
              <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{p.description}</p>
            </li>
          ))}
        </ul>

        <div className="reveal ruled mt-6 rounded-card border border-line bg-paper p-3 sm:p-4">
          <h3 className="text-[1.75rem]">Üretim notlarımız</h3>
          <ul className="mt-2 grid gap-x-4 sm:grid-cols-2">
            {PRACTICES.map((r) => (
              <li key={r.label} className="flex gap-1.5 py-1">
                <CheckIcon className="mt-0.5 shrink-0 text-forest-3" />
                <div>
                  <p className="text-sm font-semibold">{r.label}</p>
                  <p className="text-[0.9375rem] text-muted">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
