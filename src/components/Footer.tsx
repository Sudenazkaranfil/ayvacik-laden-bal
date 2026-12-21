import { BUSINESS, NAV } from '@/content/site';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#0f1b12] pt-8 pb-12 text-sm text-paper/70 md:pb-4">
      <div className="container-page grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl text-paper">Laden Bal</p>
          <p className="mt-1 max-w-[28rem] leading-relaxed">
            2006&apos;dan bu yana Ayvacık köyleri ve yaylalarında geleneksel arıcılık yapıyoruz. İlaçsız ve katkısız,
            kovanımızdan doğrudan sofranıza.
          </p>
          <p className="mt-1">
            Arıcı İşletme No: <strong className="text-paper">{BUSINESS.registryNo}</strong> ({BUSINESS.producerName})
          </p>
        </div>
        <nav aria-label="Alt menü">
          <p className="eyebrow mb-1 text-honey-light">Sayfalar</p>
          <ul className="space-y-0.5">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-paper">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-1 text-honey-light">İletişim &amp; Bilgi</p>
          <ul className="space-y-0.5">
            <li>
              <a href={`tel:${BUSINESS.phoneE164}`} className="hover:text-paper">
                {BUSINESS.phoneFormatted}
              </a>
            </li>
            <li>
              <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
                {BUSINESS.instagram}
              </a>
            </li>
            <li>{BUSINESS.location} · Ayvacık Yaylaları</li>
          </ul>
        </div>
      </div>
      <div className="container-page mt-6 flex flex-col gap-0.5 border-t border-white/10 pt-2 text-xs text-paper/60 sm:flex-row sm:justify-between">
        <p>
          © {year} Laden Bal · Ayvacık, Çanakkale · 2006&apos;dan Beri · Arıcı İşletme No: {BUSINESS.registryNo}
        </p>
        <p>Tüm hakları saklıdır. Doğal &amp; Saf Bal.</p>
      </div>
    </footer>
  );
}
