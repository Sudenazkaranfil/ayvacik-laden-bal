import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_ITEMS, BUSINESS_INFO } from '../data/content';
import { ChevronDown, HelpCircle, MessageCircle, Sparkles } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const whatsappInquiryUrl = `https://wa.me/90${BUSINESS_INFO.phone}?text=${encodeURIComponent(
    'Merhaba Sadık Bey, Laden Bal hakkında bilgi almak ve bir soru sormak istiyorum.'
  )}`;

  return (
    <section id="sss" className="py-20 lg:py-28 bg-[#fcfaf6] text-[#281b10] border-t border-[#e4d8c5]/70 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5a7d5e]/10 text-[#5a7d5e] text-xs font-semibold tracking-widest uppercase mb-3 border border-[#5a7d5e]/20">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Merak Edilenler</span>
          </div>
          <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-light text-[#291d12] leading-tight mb-4">
            Sıkça Sorulan Sorular
          </h2>
          <p className="text-stone-600 text-sm sm:text-base font-light">
            Ham balın doğallığı, tüketim şekli, saklama koşulları ve kargo güvenliği hakkında tüm detaylar.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 mb-12">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-[#c8830a]/70 bg-white shadow-lg shadow-[#c8830a]/5'
                    : 'border-[#e4d8c5] bg-[#f8f4ec]/60 hover:bg-white hover:border-[#c8830a]/40'
                }`}
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full py-5 px-6 sm:px-7 flex items-center justify-between text-left gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-[#c8830a]/10 text-[#c8830a] flex items-center justify-center text-xs font-semibold shrink-0">
                      {idx + 1}
                    </span>
                    <span className="font-serif-title text-base sm:text-lg text-[#291d12] font-medium leading-snug">
                      {item.question}
                    </span>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'bg-[#c8830a] text-white rotate-180'
                        : 'bg-stone-200/80 text-stone-600'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                    >
                      <div className="px-6 sm:px-7 pb-6 pt-1 text-sm text-stone-700 font-light leading-relaxed border-t border-[#e4d8c5]/50">
                        <p className="mt-2.5">{item.answer}</p>
                        {item.category && (
                          <div className="mt-4 flex items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#5a7d5e]/15 text-[#3a583e] border border-[#5a7d5e]/25">
                              {item.category}
                            </span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Direct WhatsApp Callout Banner */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-[#172819] to-[#243d26] text-white flex flex-col sm:flex-row items-center justify-between gap-5 shadow-xl border border-white/10 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#c8830a]/20 border border-[#c8830a]/40 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-[#e6a227]" />
            </div>
            <div>
              <p className="text-base font-serif-title font-medium text-white">
                Farklı bir sorunuz veya özel bir talebiniz mi var?
              </p>
              <p className="text-xs text-stone-300 font-light mt-0.5">
                Arıcımız Sadık Karanfil’e doğrudan WhatsApp üzerinden danışabilir, kovanlar ve hasat hakkında bilgi alabilirsiniz.
              </p>
            </div>
          </div>

          <a
            href={whatsappInquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-semibold shadow-lg shadow-[#25D366]/25 transition-all shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>WhatsApp'tan Sorun</span>
          </a>
        </div>
      </div>
    </section>
  );
};
