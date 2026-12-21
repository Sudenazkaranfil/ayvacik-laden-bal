import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FLORA_ITEMS } from '../data/content';
import { Calendar, ShieldCheck, Sparkles, Heart, Coffee, Sun } from 'lucide-react';

export const HarvestCalendar: React.FC = () => {
  const [selectedFlora, setSelectedFlora] = useState<string>('laden');

  const months = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

  const currentActiveFlora = FLORA_ITEMS.find((f) => f.id === selectedFlora) || FLORA_ITEMS[0];

  return (
    <section id="takvim" className="py-20 lg:py-28 bg-[#172819] text-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#e6a227] uppercase block mb-2">
            Hasat Takvimi &amp; Ayvacık Florası
          </span>
          <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight mb-3">
            Doğanın ritmiyle çalışıyoruz.
          </h2>
          <p className="text-stone-300 text-sm sm:text-base font-light">
            Mevsimden mevsime arılarımızla birlikte yürüyen bir döngü.
          </p>
        </div>

        {/* Calendar Timeline Component */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.04] border border-white/10 shadow-xl mb-14">
          <div className="flex items-center gap-2 mb-6 text-xs text-[#e6a227] font-semibold uppercase tracking-wider">
            <Calendar className="w-4 h-4" />
            <span>Yıllık Arıcılık &amp; Hasat Çizelgesi</span>
          </div>

          {/* Month Labels */}
          <div className="grid grid-cols-12 gap-1 sm:gap-2 mb-4 text-center">
            {months.map((m, idx) => (
              <div
                key={m}
                className={`py-1.5 rounded text-[11px] sm:text-xs font-medium ${
                  idx >= 5 && idx <= 8
                    ? 'bg-[#c8830a]/20 text-[#e6a227] font-semibold'
                    : 'text-stone-400'
                }`}
              >
                {m}
              </div>
            ))}
          </div>

          {/* Timeline Bars */}
          <div className="space-y-4">
            {/* 1. Arı Bakımı */}
            <div>
              <div className="flex justify-between text-xs text-stone-300 mb-1.5 font-medium">
                <span className="flex items-center gap-1.5">
                  <span>🐝</span> Arı Bakımı &amp; Kovan Kontrolleri
                </span>
                <span className="text-stone-400">Şubat — Kasım</span>
              </div>
              <div className="grid grid-cols-12 gap-1 sm:gap-2 h-7 rounded-lg bg-black/30 p-1">
                <div className="col-start-2 col-span-10 rounded bg-[#5a7d5e]/70 border border-[#5a7d5e] flex items-center justify-center text-[10px] text-white font-medium">
                  Organik Kovan Bakımı &amp; Çoğaltma
                </div>
              </div>
            </div>

            {/* 2. Bal Sezonu */}
            <div>
              <div className="flex justify-between text-xs text-stone-300 mb-1.5 font-medium">
                <span className="flex items-center gap-1.5">
                  <span>🌸</span> Bal Sezonu (Ayvacık Yaylaları Nektar Akımı)
                </span>
                <span className="text-[#e6a227]">Haziran — Eylül</span>
              </div>
              <div className="grid grid-cols-12 gap-1 sm:gap-2 h-7 rounded-lg bg-black/30 p-1">
                <div className="col-start-6 col-span-4 rounded bg-[#c8830a]/80 border border-[#c8830a] flex items-center justify-center text-[10px] text-white font-semibold shadow-md shadow-[#c8830a]/30">
                  Yoğun Çiçek &amp; Çam Nektarı Toplama
                </div>
              </div>
            </div>

            {/* 3. Bal Sağımı */}
            <div>
              <div className="flex justify-between text-xs text-stone-300 mb-1.5 font-medium">
                <span className="flex items-center gap-1.5">
                  <span>🍯</span> Bal Sağımı (Yılda Tek Hasat)
                </span>
                <span className="text-amber-300 font-bold">Ağustos Sonu — Eylül Başı</span>
              </div>
              <div className="grid grid-cols-12 gap-1 sm:gap-2 h-7 rounded-lg bg-black/30 p-1">
                <div className="col-start-8 col-span-2 rounded bg-gradient-to-r from-[#c8830a] to-[#e6a227] text-white flex items-center justify-center text-[10px] font-bold shadow-lg shadow-[#c8830a]/50 ring-2 ring-white/30">
                  Hasat &amp; Dolum
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* The 8 Flora Plants Interactive Guide */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <span className="text-xs font-semibold tracking-widest text-[#e6a227] uppercase">
                Ayvacık Yaylaları Zenginliği
              </span>
              <h3 className="font-serif-title text-2xl sm:text-3xl text-white font-light mt-1">
                Arılarımızın Ziyaret Ettiği 8 Bitki Rehberi
              </h3>
            </div>
            <p className="text-xs text-stone-400">
              Bitkilerin üzerine tıklayarak bala kattığı aroma ve şifa özelliklerini keşfedin.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {FLORA_ITEMS.map((item) => {
              const isSelected = selectedFlora === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedFlora(item.id)}
                  className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer flex items-center gap-3 ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#c8830a] to-[#e6a227] text-white border-white/50 shadow-lg shadow-[#c8830a]/30 scale-[1.03]'
                      : 'bg-white/[0.04] text-stone-200 border-white/10 hover:bg-white/[0.08] hover:border-white/25'
                  }`}
                >
                  <span className="text-2xl shrink-0">{item.icon}</span>
                  <div className="min-w-0">
                    <p className="font-semibold text-sm leading-tight truncate">{item.name}</p>
                    <p className={`text-[11px] truncate ${isSelected ? 'text-amber-100 font-medium' : 'text-stone-400'}`}>
                      {item.season}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Flora Rich Showcase Box */}
          <AnimatePresence mode="wait">
            {currentActiveFlora && (
              <motion.div
                key={currentActiveFlora.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="p-6 rounded-2xl bg-gradient-to-r from-white/[0.07] to-white/[0.03] border border-[#c8830a]/40 shadow-xl backdrop-blur-md"
              >
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                  {/* Left: Botanical Profile */}
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-14 h-14 rounded-2xl bg-[#c8830a]/20 border border-[#c8830a]/40 flex items-center justify-center text-3xl shrink-0 shadow-inner">
                      {currentActiveFlora.icon}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h4 className="font-serif-title text-xl sm:text-2xl text-white font-normal">
                          {currentActiveFlora.name}
                        </h4>
                        <span className="text-xs italic text-stone-300 font-serif">
                          ({currentActiveFlora.latinName})
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#5a7d5e]/30 text-[#82b587] border border-[#5a7d5e]/40">
                          {currentActiveFlora.season}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-stone-200 font-light leading-relaxed max-w-2xl">
                        {currentActiveFlora.description}
                      </p>
                    </div>
                  </div>

                  {/* Right: Flavor Note & Healing Benefit Tags */}
                  <div className="w-full lg:w-auto lg:min-w-[280px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-6">
                    {currentActiveFlora.flavorNote && (
                      <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-start gap-2.5">
                        <Coffee className="w-4 h-4 text-[#e6a227] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[10px] uppercase font-mono tracking-wider text-stone-400 block">
                            Bala Kattığı Aroma
                          </span>
                          <span className="text-xs text-white font-medium">
                            {currentActiveFlora.flavorNote}
                          </span>
                        </div>
                      </div>
                    )}

                    {currentActiveFlora.healingBenefit && (
                      <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-start gap-2.5">
                        <Heart className="w-4 h-4 text-[#82b587] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[10px] uppercase font-mono tracking-wider text-stone-400 block">
                            Şifa &amp; Doğal Fayda
                          </span>
                          <span className="text-xs text-stone-200 font-medium">
                            {currentActiveFlora.healingBenefit}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Chemical Free Official Commitment */}
        <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-center gap-3 text-xs sm:text-sm text-[#82b587] font-medium text-center">
          <ShieldCheck className="w-5 h-5 text-[#82b587] shrink-0" />
          <span>Bal sezonunun başından itibaren kesinlikle kimyasal ilaç kullanılmamaktadır.</span>
        </div>
      </div>
    </section>
  );
};
