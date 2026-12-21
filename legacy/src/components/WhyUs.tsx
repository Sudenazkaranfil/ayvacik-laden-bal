import React from 'react';
import { COMPARISON_DATA, TRUST_PILLARS } from '../data/content';
import { Award, ShieldAlert, CheckCircle2, XCircle, Sparkles } from 'lucide-react';

export const WhyUs: React.FC = () => {
  return (
    <section id="neden" className="py-20 lg:py-28 bg-[#172819] text-white relative overflow-hidden">
      {/* Background Decorative Ambient */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#c8830a]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#5a7d5e]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#e6a227] uppercase block mb-3">
            Neden Laden Bal?
          </span>
          <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight mb-4">
            Fark, kovandan değil,<br />
            <span className="italic text-[#e6a227]">yılların deneyiminden</span> geliyor.
          </h2>
          <p className="text-stone-300 text-sm sm:text-base font-light">
            Doğanın bize sunduğu saf lezzeti bozmadan, geleneksel arıcılık ilkelerine bağlı kalarak üretiyoruz.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {TRUST_PILLARS.map((pillar, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#c8830a]/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="font-serif-title text-4xl sm:text-5xl font-light text-[#c8830a] group-hover:text-[#e6a227] transition-colors mb-2">
                  {pillar.prefix || ''}{pillar.value}{pillar.suffix || ''}
                </div>
                <h3 className="font-serif-title text-xl text-white font-normal mb-3">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-300/80 leading-relaxed font-light">
                  {pillar.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-[#82b587]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{pillar.subtitle}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Clean Comparison Card: Endüstriyel Bal vs. Ayvacık Laden Balı */}
        <div className="max-w-4xl mx-auto rounded-2xl bg-stone-900/90 border border-white/10 p-6 sm:p-8 backdrop-blur-sm shadow-2xl">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#e6a227] mb-2 font-medium">
            <Sparkles className="w-4 h-4" />
            <span>Şeffaf Üretim Standartlarımız</span>
          </div>
          <h3 className="font-serif-title text-2xl sm:text-3xl text-white font-light mb-6">
            Piyasa Balları ile Ayvacık Laden Balı Farkı
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-stone-400 text-xs">
                  <th className="py-3 px-3 sm:px-4 font-normal">Kriter</th>
                  <th className="py-3 px-3 sm:px-4 font-normal text-rose-300/80">Endüstriyel Ballar</th>
                  <th className="py-3 px-3 sm:px-4 font-semibold text-[#e6a227]">Ayvacık Laden Balı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {COMPARISON_DATA.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-3 sm:px-4 font-medium text-stone-200">
                      {row.feature}
                    </td>
                    <td className="py-3.5 px-3 sm:px-4 text-stone-400 font-light flex items-center gap-2">
                      <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                      <span>{row.industrial}</span>
                    </td>
                    <td className="py-3.5 px-3 sm:px-4 text-emerald-300 font-medium">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{row.laden}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
