import React from 'react';
import { motion } from 'motion/react';
import { PRODUCTS } from '../data/content';
import { Check, Sparkles, ArrowRight } from 'lucide-react';

interface ProductsProps {
  onOpenOrderModal: (productName?: string) => void;
}

export const Products: React.FC<ProductsProps> = ({ onOpenOrderModal }) => {
  return (
    <section id="urunler" className="py-20 lg:py-28 bg-white text-[#291d12] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-semibold tracking-[0.2em] text-[#5a7d5e] uppercase block mb-2">
            Ürünlerimiz
          </span>
          <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-light text-[#291d12] leading-tight mb-4">
            Yılda bir hasat, saf ve doğal.
          </h2>
          <p className="text-stone-600 text-sm sm:text-base font-light">
            Ayvacık yaylaları ve çevresinin 8 farklı kır çiçeği, laden ve çam nektarının tek bir kovan lezzetinde buluşması.
          </p>
        </motion.div>

        {/* 3 Products Grid with Staggered Motion */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="rounded-2xl border border-[#e4d8c5] bg-[#fcfaf6] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-2xl hover:border-[#c8830a]/60 transition-all duration-300 group"
            >
              {/* Product Image Box */}
              <div>
                <div className="relative aspect-square overflow-hidden bg-stone-100 border-b border-[#e4d8c5]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Badges */}
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-[#172819]/90 text-white backdrop-blur-sm shadow">
                      {product.badge}
                    </span>
                  </div>

                  <div className="absolute top-3.5 right-3.5 z-10">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#c0392b] text-white shadow animate-pulse">
                      {product.stockBadge}
                    </span>
                  </div>
                </div>

                {/* Product Body */}
                <div className="p-6">
                  <h3 className="font-serif-title text-2xl font-normal text-[#291d12] mb-1.5 group-hover:text-[#c8830a] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#5a7d5e] font-medium mb-3">
                    {product.tagline}
                  </p>
                  <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed mb-5">
                    {product.description}
                  </p>

                  {/* Highlights checklist */}
                  <ul className="space-y-2 border-t border-[#e4d8c5]/70 pt-4 mb-4">
                    {product.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-stone-700">
                        <Check className="w-3.5 h-3.5 text-[#5a7d5e] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Product Footer & Action */}
              <div className="p-6 pt-0 border-t border-[#e4d8c5]/40 mt-2">
                <div className="pt-3">
                  <button
                    onClick={() => onOpenOrderModal(product.name)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#c8830a] hover:bg-[#ad6d05] text-white text-xs sm:text-sm font-semibold shadow-md shadow-[#c8830a]/20 active:scale-95 transition-all cursor-pointer"
                  >
                    <span>Sipariş Ver</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Trust Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 p-5 rounded-xl bg-[#f8f4ec] border border-[#e4d8c5] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#c8830a]/15 text-[#c8830a] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#291d12]">
                Toptan &amp; Kurumsal veya Özel Gramaj Talepleriniz İçin
              </p>
              <p className="text-xs text-stone-500 font-light">
                Doğrudan üretici ile iletişime geçebilir, sipariş detaylarınızı belirtebilirsiniz.
              </p>
            </div>
          </div>

          <button
            onClick={() => onOpenOrderModal()}
            className="px-5 py-2.5 rounded-lg border border-[#c8830a] text-[#c8830a] hover:bg-[#c8830a] hover:text-white text-xs font-semibold transition-colors"
          >
            Bilgi &amp; Sipariş
          </button>
        </motion.div>
      </div>
    </section>
  );
};
