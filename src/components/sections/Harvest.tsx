import { CALENDAR, FLORA, MONTHS } from '@/content/site';
import { SectionHead } from './SectionHead';

const TONE = {
  leaf: 'bg-forest-3 text-paper',
  honey: 'bg-honey/85 text-forest',
  amber: 'bg-honey-light text-forest ring-2 ring-paper/40',
} as const;

export function Harvest() {
  return (
    <section id="takvim" aria-labelledby="takvim-t" className="relative overflow-hidden bg-forest py-10 text-paper lg:py-14">
      <div aria-hidden className="hex-pattern pointer-events-none absolute inset-0 opacity-[0.04]" />
      <div className="container-page relative">
        <SectionHead
          dark
          no="03"
          eyebrow="Hasat Takvimi & Ayvacık Florası"
          id="takvim-t"
          title="Doğanın ritmiyle çalışıyoruz."
          lead="Mevsimden mevsime arılarımızla birlikte yürüyen bir döngü."
        />

        {/* Yıllık çizelge */}
        <div className="reveal rounded-card border border-white/10 bg-white/[0.04] p-2 sm:p-3">
          <h3 className="eyebrow mb-2 text-honey-light">Yıllık Arıcılık &amp; Hasat Çizelgesi</h3>
          <div aria-hidden className="grid grid-cols-12 gap-0.5 text-center text-[0.6875rem] sm:text-xs">
            {MONTHS.map((m, i) => (
              <span key={m} className={`rounded py-0.5 ${i >= 5 && i <= 8 ? 'bg-honey/20 font-semibold text-honey-light' : 'text-paper/55'}`}>
                {m}
              </span>
            ))}
          </div>
          <ol className="mt-2 space-y-2">
            {CALENDAR.map((c) => (
              <li key={c.label}>
                <p className="mb-0.5 flex flex-wrap justify-between gap-x-2 text-sm">
                  <span className="text-paper/90">{c.label}</span>
                  <span className="font-semibold text-honey-light">{c.range}</span>
                </p>
                <div className="grid h-4 grid-cols-12 gap-0.5 rounded-lg bg-black/25 p-0.5">
                  <span
                    className={`grow-x flex min-w-0 items-center justify-center rounded px-0.5 text-[0.6875rem] font-semibold ${TONE[c.tone]}`}
                    style={{ gridColumn: `${c.start + 1} / ${c.end + 2}` }}
                  >
                    <span className="hidden truncate sm:inline">{c.bar}</span>
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* 8 bitki rehberi */}
        <h3 className="reveal mt-8 text-[2rem] leading-tight">Arılarımızın Ziyaret Ettiği 8 Bitki</h3>
        <ul className="reveal-stagger mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {FLORA.map((f, i) => (
            <li key={f.id} style={{ '--i': i % 4 } as React.CSSProperties} className="flex flex-col transition-colors hover:border-honey-light/50 hover:bg-white/[0.07] rounded-card border border-white/10 bg-white/[0.04] p-2.5">
              <div className="flex items-baseline justify-between gap-1">
                <h4 className="font-display text-[1.625rem] leading-tight">{f.name}</h4>
                <span className="shrink-0 rounded-full border border-honey-light/30 px-1 py-0.5 text-[0.6875rem] text-honey-light">
                  {f.season}
                </span>
              </div>
              {f.latinName && <p className="font-display text-base text-paper/55 italic">{f.latinName}</p>}
              <p className="mt-1 text-sm leading-relaxed text-paper/75">{f.description}</p>
              <dl className="mt-auto space-y-1 pt-2 text-sm">
                <div className="border-t border-white/10 pt-1">
                  <dt className="eyebrow text-[0.625rem] text-paper/50">Bala Kattığı Aroma</dt>
                  <dd className="text-paper">{f.flavorNote}</dd>
                </div>
                {f.atTable && (
                  <div>
                    <dt className="eyebrow text-[0.625rem] text-paper/50">Sofrada</dt>
                    <dd className="text-honey-light">{f.atTable}</dd>
                  </div>
                )}
              </dl>
            </li>
          ))}
        </ul>

        <p className="reveal mt-6 border-t border-white/10 pt-3 text-center text-sm text-paper/80">
          Kovanlarımızda kesinlikle kimyasal ilaç kullanılmamaktadır.
        </p>
      </div>
    </section>
  );
}
