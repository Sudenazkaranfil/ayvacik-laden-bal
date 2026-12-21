import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SITE_IMAGES } from '../data/images';
import { BUSINESS_INFO } from '../data/content';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
  CheckCircle,
  Eye,
  Layers,
} from 'lucide-react';
import { PollenCanvas } from './PollenCanvas';

interface HeroProps {
  onOpenOrderModal: (productName?: string) => void;
}

interface VisualTab {
  id: 'suzme-petek' | 'petek' | 'suzme';
  label: string;
  badge: string;
  image: string;
  title: string;
  subtitle: string;
  meta: string;
}

export const Hero: React.FC<HeroProps> = ({ onOpenOrderModal }) => {
  const [activeTab, setActiveTab] = useState<'suzme-petek' | 'petek' | 'suzme'>('suzme-petek');

  const visualTabs: VisualTab[] = [
    {
      id: 'suzme-petek',
      label: 'Süzme & Petek',
      badge: 'İkisi Bir Arada',
      image: SITE_IMAGES.productSuzmePetek,
      title: 'Süzme & Petek Balı',
      subtitle: 'Kahvaltı sofranız için petek ve süzme balı bir arada',
      meta: 'Yılda Tek Sağım · İlaçsız & Katkısız',
    },
    {
      id: 'petek',
      label: 'Doğal Petek',
      badge: 'Ham & Sırlı',
      image: SITE_IMAGES.productPetek,
      title: 'Doğal Petek Balı',
      subtitle: 'Arının peteği sırladığı andaki gibi, tamamen el değmeden',
      meta: 'Doğal Petek · Isıl İşlemsiz',
    },
    {
      id: 'suzme',
      label: 'Saf Süzme',
      badge: '8 Çiçek & Çam',
      image: SITE_IMAGES.productSuzme,
      title: 'Saf Süzme Balı',
      subtitle: 'Sekiz farklı bitkinin nektarını taşıyan akışkan bal',
      meta: 'Soğuk Süzüm · Canlı Enzimler',
    },
  ];

  const currentVisual = visualTabs.find((t) => t.id === activeTab) || visualTabs[0];

  return (
    <section className="relative bg-[#172819] text-white pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden">
      {/* Interactive Golden Pollen Particles Canvas */}
      <PollenCanvas />

      {/* Hexagonal Honeycomb Geometric Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hero-hexagons" width="54" height="46.8" patternUnits="userSpaceOnUse" patternTransform="scale(2)">
              <polygon points="27,0 54,15.6 54,46.8 27,31.2 0,46.8 0,15.6" fill="none" stroke="#e6a227" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-hexagons)" />
        </svg>
      </div>

      {/* Animated Golden & Forest Ambient Glow Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.18, 0.32, 0.18],
          x: [0, 25, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 -left-36 w-[28rem] h-[28rem] bg-[#e6a227]/25 rounded-full blur-[130px] pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.16, 0.3, 0.16],
          x: [0, -25, 0],
          y: [0, 25, 0],
        }}
        transition={{ duration: 10.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-10 right-0 w-[32rem] h-[32rem] bg-[#5a7d5e]/25 rounded-full blur-[140px] pointer-events-none"
      />
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-[#c8830a]/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Copywriting, Terroir Coordinates & Editorial CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Authentic Location & Live Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex flex-wrap items-center gap-2.5 mb-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#203622]/90 border border-[#5a7d5e]/60 text-stone-200 text-xs tracking-wider shadow-lg shadow-black/20 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e6a227] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e6a227]"></span>
                </span>
                <span className="font-semibold text-[#e6a227]">Çanakkale · Ayvacık</span>
                <span className="text-stone-400">·</span>
                <span className="text-stone-300">Ayvacık Yaylaları ve Çevresi</span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
              className="font-serif-title text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-light text-white leading-[1.08] tracking-tight mb-6"
            >
              Arının emeği, <br />
              <span className="italic font-normal text-[#e6a227] relative drop-shadow-sm">
                doğanın
                <span className="absolute left-0 -bottom-1.5 w-full h-[2px] bg-gradient-to-r from-[#e6a227] via-[#c8830a] to-transparent opacity-80"></span>
              </span>{' '}
              armağanı.
            </motion.h1>

            {/* Exact authentic description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
              className="text-stone-200 text-base sm:text-lg font-light leading-relaxed max-w-xl mb-8 drop-shadow-sm"
            >
              Laden, dilfil, hayıt, karaçaltı, liken, meşe, halat ve çam'dan toplanan — yılda bir kez hasat edilen, ilaçsız ve katkısız bal. Kovanlarımızdan doğrudan sofranıza.
            </motion.p>

            {/* Interactive CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
              className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-9"
            >
              <button
                onClick={() => onOpenOrderModal()}
                className="relative group overflow-hidden inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#c8830a] to-[#e6a227] hover:from-[#b37307] hover:to-[#d4911e] text-white font-semibold text-sm tracking-wide shadow-xl shadow-[#c8830a]/30 active:scale-95 transition-all cursor-pointer"
                id="hero-order-cta"
              >
                {/* Shimmer light sweep */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
                <span className="relative z-10">Sipariş Ver</span>
                <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#urunler"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-stone-100 font-medium text-sm border border-white/20 backdrop-blur-md transition-all shadow-sm hover:border-[#e6a227]/50"
              >
                Ürünleri Keşfet
              </a>

              <a
                href="#takvim"
                className="inline-flex items-center justify-center px-4 py-3.5 text-stone-300 hover:text-[#e6a227] text-sm font-normal underline underline-offset-4 transition-colors"
              >
                Hasat Takvimi &amp; 8 Bitki
              </a>
            </motion.div>

            {/* Official Registration & AKS Details Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
              className="w-full max-w-xl p-4 rounded-xl bg-white/[0.06] border border-white/15 backdrop-blur-md flex items-start gap-3.5 shadow-lg shadow-black/20 mb-8"
            >
              <div className="p-2.5 rounded-lg bg-[#5a7d5e]/30 text-[#82b587] shrink-0 mt-0.5 border border-[#5a7d5e]/40">
                <ShieldCheck className="w-5 h-5 text-[#82b587]" />
              </div>
              <div className="text-left flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold tracking-wider text-[#82b587] uppercase">
                    T.C. Tarım ve Orman Bakanlığı Kayıtlı
                  </span>
                  <CheckCircle className="w-3.5 h-3.5 text-[#82b587]" />
                </div>
                <p className="text-xs sm:text-sm text-stone-100 mt-0.5">
                  Arıcı İşletme No: <strong className="font-bold text-white tracking-wide">170001019914</strong> · {BUSINESS_INFO.producerName}
                </p>
                <p className="text-[11px] text-stone-300 mt-0.5">
                  Ayvacık İlçe Tarım ve Orman Müdürlüğü Arıcı Kayıt Sistemi (AKS) onaylı resmi aile arıcılığı.
                </p>
              </div>
            </motion.div>

            {/* Editorial 4-Pillar Spec Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl pt-4 border-t border-white/10 text-left"
            >
              <div className="border-l-2 border-[#e6a227] pl-3 py-0.5">
                <span className="text-[10px] uppercase tracking-wider text-stone-400 block font-mono">Flora</span>
                <span className="text-xs font-semibold text-white">8 Doğal Bitki</span>
              </div>
              <div className="border-l-2 border-[#e6a227] pl-3 py-0.5">
                <span className="text-[10px] uppercase tracking-wider text-stone-400 block font-mono">Hasat</span>
                <span className="text-xs font-semibold text-white">Yılda 1 Kez Sağım</span>
              </div>
              <div className="border-l-2 border-[#5a7d5e] pl-3 py-0.5">
                <span className="text-[10px] uppercase tracking-wider text-stone-400 block font-mono">İlaç</span>
                <span className="text-xs font-semibold text-emerald-300">%0 Kimyasal</span>
              </div>
              <div className="border-l-2 border-[#5a7d5e] pl-3 py-0.5">
                <span className="text-[10px] uppercase tracking-wider text-stone-400 block font-mono">İşlem</span>
                <span className="text-xs font-semibold text-emerald-300">%0 Isıl İşlem</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Interactive Botanical Stage with Switchable Perspectives & Rotating Seal */}
          <div className="lg:col-span-5 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="relative w-full max-w-md"
            >
              {/* Golden Ambient Behind-Glow */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#c8830a]/40 to-[#5a7d5e]/40 rounded-3xl blur-2xl opacity-70 pointer-events-none" />

              {/* Rotating Circular Artisan Seal (Zanaat Mührü) */}
              <div className="absolute -top-7 -left-7 z-30 hidden sm:block pointer-events-none select-none">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <motion.svg
                    animate={{ rotate: 360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                    className="w-full h-full text-[#e6a227]"
                    viewBox="0 0 100 100"
                  >
                    <path
                      id="seal-path"
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                      fill="none"
                    />
                    <text className="text-[9.5px] uppercase tracking-[0.24em] fill-[#e6a227] font-semibold">
                      <textPath href="#seal-path" startOffset="0%">
                        ✦ AYVACIK · KAZ DAĞLARI ✦ 2006'DAN BERİ ✦
                      </textPath>
                    </text>
                  </motion.svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-[#101911] border border-[#e6a227]/60 flex items-center justify-center text-xs shadow-lg">
                      <span className="text-amber-300">🐝</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Visual Frame with Smooth Crossfade */}
              <div className="relative z-10 rounded-3xl overflow-hidden border-2 border-amber-900/40 shadow-2xl bg-[#101911] aspect-[4/5] flex flex-col justify-between group">
                
                {/* Image Container */}
                <div className="relative w-full h-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentVisual.id}
                      src={currentVisual.image}
                      alt={currentVisual.title}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="w-full h-full object-cover object-top"
                      loading="eager"
                    />
                  </AnimatePresence>

                  {/* Dark Vignette Gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101911] via-[#101911]/25 to-black/30 pointer-events-none" />

                  {/* Top Badge Overlay */}
                  <div className="absolute top-4 right-4 z-20">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#c8830a] text-white shadow-lg shadow-black/40 border border-white/20 backdrop-blur-md">
                      {currentVisual.badge}
                    </span>
                  </div>
                </div>

                {/* Bottom Overlay: Active Perspective Details & Switcher Tabs */}
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 bg-gradient-to-t from-[#101911] via-[#101911]/95 to-transparent pt-10 z-20">
                  <div className="mb-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-serif-title font-medium text-white">
                        {currentVisual.title}
                      </h3>
                      <span className="text-[10px] text-[#e6a227] font-mono">
                        {currentVisual.meta}
                      </span>
                    </div>
                    <p className="text-xs text-stone-300 font-light mt-0.5 line-clamp-1">
                      {currentVisual.subtitle}
                    </p>
                  </div>

                  {/* 3 Perspective Switcher Buttons */}
                  <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-black/75 border border-white/15 backdrop-blur-md">
                    {visualTabs.map((tab) => {
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`py-2 px-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all cursor-pointer flex items-center justify-center text-center ${
                            isActive
                              ? 'bg-[#c8830a] text-white shadow-md font-semibold'
                              : 'text-stone-300 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          <span className="leading-tight truncate">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Floating Animated Badge - Top Right */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-2 sm:-right-4 z-20 hidden sm:flex items-center gap-2.5 p-3 rounded-xl bg-[#203622]/95 border border-[#5a7d5e]/60 shadow-xl text-xs text-white backdrop-blur-md"
              >
                <div className="w-8 h-8 rounded-lg bg-[#e6a227]/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[#e6a227]" />
                </div>
                <div>
                  <p className="font-semibold text-white">8 Doğal Çiçek</p>
                  <p className="text-[10px] text-stone-300">Tek Hasatta Harman</p>
                </div>
              </motion.div>

              {/* Floating Animated Badge - Bottom Right (Kenarda, kartın dış kenarında) */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-4 -right-2 sm:-right-4 z-20 hidden sm:flex items-center gap-2.5 p-3 rounded-xl bg-[#281b10]/95 border border-[#c8830a]/50 shadow-xl text-xs text-stone-200 backdrop-blur-md"
              >
                <div className="w-8 h-8 rounded-lg bg-[#c8830a]/20 flex items-center justify-center">
                  <Award className="w-4 h-4 text-[#e6a227]" />
                </div>
                <div>
                  <p className="font-semibold text-white">%100 İlaçsız &amp; Ham</p>
                  <p className="text-[10px] text-stone-300">Canlı Enzim Korumalı</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
