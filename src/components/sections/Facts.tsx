const FACTS = [
  { k: 'Flora', v: '8 Doğal Bitki' },
  { k: 'Hasat', v: 'Yılda 1 Kez Sağım' },
  { k: 'İlaç', v: '%0 Kimyasal' },
  { k: 'İşlem', v: '%0 Isıl İşlem' },
];

/** Eski hero'daki dört bilgi; metinler aynı (teyit bekliyor). */
export function Facts() {
  return (
    <section aria-label="Kısa bilgiler" className="border-b border-line bg-paper-2">
      <dl className="container-page grid grid-cols-2 lg:grid-cols-4">
        {FACTS.map((f, i) => (
          <div key={f.k} className={`py-3 ${i % 2 ? 'pl-2' : 'pr-2'} lg:px-3 ${i ? 'lg:border-l lg:border-line' : 'lg:pl-0'}`}>
            <dt className="eyebrow text-[0.6875rem] text-muted">{f.k}</dt>
            <dd className="mt-0.5 font-display text-2xl">{f.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
