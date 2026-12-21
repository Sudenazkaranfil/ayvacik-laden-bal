import React from 'react';
import { motion } from 'motion/react';
import { SITE_IMAGES } from '../data/images';
import { BUSINESS_INFO } from '../data/content';
import { ShieldCheck, CheckCircle } from 'lucide-react';

export const Story: React.FC = () => {
  return (
    <section id="hikaye" className="py-20 lg:py-28 bg-[#f8f4ec] text-[#291d12] relative overflow-hidden">
      {/* Subtle organic background warm glow */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-[#c8830a]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Authentic Story & Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <div>
              <span className="inline-block text-xs font-semibold tracking-[0.2em] text-[#5a7d5e] uppercase mb-2">
                Hikayemiz
              </span>
              <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-light text-[#291d12] leading-tight">
                2006'dan bu yana, <br />
                <span className="italic font-normal text-[#c8830a]">doğayla birlikte</span> büyüdük.
              </h2>
            </div>

            <div className="space-y-4 text-stone-700 text-sm sm:text-base leading-relaxed font-light">
              <p>
                Birkaç kovanla başlayan bu serüven, birbirlerini destekleyen bir ailenin emeğiyle bugünkü halini aldı. Ayvacık yaylaları ve çevresi artık sadece bir coğrafya değil, yurdumuz.
              </p>
              <p>
                Arılarımız laden, dilfil, hayıt, karaçaltı, liken, meşe, halat ve çam gibi bölgeye özgü sekiz farklı bitkiden nektar topluyor. Yılda yalnızca bir kez sağım yapılıyor; tüm bu nektarlar aynı kovanda buluşuyor ve eşsiz bir aroma ortaya çıkıyor.
              </p>
              <p>
                Bal sezonunun başından itibaren kesinlikle kimyasal ilaç kullanılmamaktadır. Doğaya saygı, her damlada hissedilir.
              </p>
            </div>

            {/* Stats Counter Row */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#e4d8c5]">
              <div className="p-3.5 rounded-xl bg-white/70 border border-[#e4d8c5]/80 shadow-sm hover:border-[#c8830a]/50 transition-colors">
                <span className="font-serif-title text-3xl sm:text-4xl font-light text-[#c8830a] block">
                  2006
                </span>
                <span className="text-xs text-stone-600 font-medium">Kuruluş Yılımız</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/70 border border-[#e4d8c5]/80 shadow-sm hover:border-[#c8830a]/50 transition-colors">
                <span className="font-serif-title text-3xl sm:text-4xl font-light text-[#c8830a] block">
                  50+
                </span>
                <span className="text-xs text-stone-600 font-medium">Doğal Kovan</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/70 border border-[#e4d8c5]/80 shadow-sm hover:border-[#c8830a]/50 transition-colors">
                <span className="font-serif-title text-3xl sm:text-4xl font-light text-[#c8830a] block">
                  1
                </span>
                <span className="text-xs text-stone-600 font-medium">Yılda Tek Sağım</span>
              </div>
            </div>

            {/* Official Registration Box */}
            <div className="p-4 rounded-xl bg-[#5a7d5e]/10 border border-[#5a7d5e]/30 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#5a7d5e]/20 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#5a7d5e]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold tracking-wider text-[#5a7d5e] uppercase">
                    T.C. Tarım ve Orman Bakanlığı Kayıtlı
                  </span>
                  <CheckCircle className="w-3.5 h-3.5 text-[#5a7d5e]" />
                </div>
                <p className="text-xs sm:text-sm text-[#291d12] font-medium mt-0.5">
                  Arıcı İşletme No: <strong className="font-bold text-[#172819]">170001019914</strong> · {BUSINESS_INFO.producerName}
                </p>
                <p className="text-[11px] text-stone-500">
                  Ayvacık İlçe Tarım ve Orman Müdürlüğü Arıcı Kayıt Sistemi (AKS) onaylı resmi işletme.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Authentic Photograph Frame with Ambient Glow */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#c8830a]/30 to-[#5a7d5e]/30 rounded-3xl blur-lg opacity-70 group-hover:opacity-100 transition-opacity" />
              
              {/* Photo Card - Clean, Static & Secure */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <div className="aspect-[4/5] relative">
                  <img
                    src={SITE_IMAGES.familyStory}
                    alt="Sadık Karanfil ve Ailesi - Ayvacık Yaylaları Laden Balı"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
