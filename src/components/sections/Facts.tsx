const FACTS = [
  { k: 'Flora', v: '8 Doğal Bitki' },
  { k: 'Hasat', v: 'Yılda 1 Kez Sağım' },
  { k: 'İlaç', v: '%0 Kimyasal' },
  { k: 'İşlem', v: '%0 Isıl İşlem' },
];

/** Bal rengi bant + altından süzülen bal damlaları. */
export function Facts() {
  return (
    <section aria-label="Kısa bilgiler" className="relative z-10 bg-honey text-forest">
      <dl className="container-page grid grid-cols-2 lg:grid-cols-4">
        {FACTS.map((f, i) => (
          <div key={f.k} className={`py-3 ${i % 2 ? 'pl-2' : 'pr-2'} lg:px-3 ${i ? 'lg:border-l lg:border-forest/15' : 'lg:pl-0'}`}>
            <dt className="eyebrow text-[0.6875rem] text-forest">{f.k}</dt>
            <dd className="mt-0.5 font-display text-[1.625rem] font-semibold">{f.v}</dd>
          </div>
        ))}
      </dl>
      {/* Bal damlaları */}
      <svg aria-hidden viewBox="0 0 1440 48" preserveAspectRatio="none" className="absolute inset-x-0 top-full h-6 w-full text-honey">
        <path fill="currentColor" d="M0 0h1440v8c-40 0-60 6-80 6s-30-6-70-6H0z" />
        {[
          [90, 22, 0],
          [310, 34, 1.2],
          [520, 18, 2.4],
          [760, 40, 0.6],
          [980, 26, 1.8],
          [1210, 36, 3],
          [1370, 20, 0.9],
        ].map(([x, len, dl]) => (
          <path
            key={x}
            className="drip"
            style={{ '--d': `${dl}s` } as React.CSSProperties}
            fill="currentColor"
            d={`M${x - 9} 6 C${x - 9} ${len * 0.6} ${x - 6} ${len} ${x} ${len} S${x + 9} ${len * 0.6} ${x + 9} 6Z`}
          />
        ))}
      </svg>
    </section>
  );
}
