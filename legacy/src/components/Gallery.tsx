import React from 'react';
import { SITE_IMAGES } from '../data/images';
import { BUSINESS_INFO } from '../data/content';
import { Instagram, ArrowUpRight } from 'lucide-react';

export const Gallery: React.FC = () => {
  return (
    <section id="galeri" className="py-20 bg-white text-[#291d12] border-t border-[#e4d8c5]/60 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-xl mx-auto mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#5a7d5e] uppercase block mb-2">
            Doğadan Kareler
          </span>
          <h3 className="font-serif-title text-3xl sm:text-4xl font-light text-[#291d12] mb-3">
            Instagram'da Takip Edin
          </h3>
          <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
            Hasat anlarını, arılarımızı ve Ayvacık'ın zengin doğasını paylaşıyoruz.{' '}
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#c8830a] font-semibold hover:underline"
            >
              {BUSINESS_INFO.instagram}
            </a>
          </p>
        </div>

        {/* 4 Authentic Gallery Photos */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto mb-10">
          {SITE_IMAGES.gallery.map((img, idx) => (
            <a
              key={idx}
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden border border-[#e4d8c5] shadow-sm bg-stone-100 block"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#172819]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white">
                <div className="flex items-center gap-1 text-xs font-medium bg-black/40 px-3 py-1.5 rounded-full backdrop-blur-sm">
                  <Instagram className="w-3.5 h-3.5 text-[#e6a227]" />
                  <span>İncele</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <a
          href={BUSINESS_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#e4d8c5] hover:border-[#c8830a] text-stone-800 hover:text-[#c8830a] text-sm font-medium transition-all shadow-sm bg-[#fcfaf6]"
        >
          <Instagram className="w-4 h-4 text-[#e6a227]" />
          <span>{BUSINESS_INFO.instagram} Takip Et</span>
          <ArrowUpRight className="w-4 h-4 text-stone-400" />
        </a>
      </div>
    </section>
  );
};
