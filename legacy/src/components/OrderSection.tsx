import React from 'react';
import { BUSINESS_INFO } from '../data/content';
import { Phone, Instagram, ShieldCheck, MapPin, Truck, Package, MessageCircle } from 'lucide-react';

interface OrderSectionProps {
  onOpenOrderModal: (productName?: string) => void;
}

export const OrderSection: React.FC<OrderSectionProps> = ({ onOpenOrderModal }) => {
  return (
    <section id="siparis" className="py-20 lg:py-28 bg-[#fcfaf6] text-[#291d12] relative border-t border-[#e4d8c5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs font-semibold tracking-[0.2em] text-[#5a7d5e] uppercase block mb-3">
          Sipariş &amp; İletişim
        </span>

        <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-light text-[#291d12] leading-tight mb-5">
          Sofranıza Ayvacık'tan<br />
          <span className="italic font-normal text-[#c8830a]">bir lezzet</span> gelsin.
        </h2>

        <p className="text-sm sm:text-base text-stone-600 font-light leading-relaxed max-w-xl mx-auto mb-10">
          WhatsApp veya Instagram üzerinden bize yazın, size en kısa sürede dönelim. Türkiye'nin her yerine özenle paketleyerek kargo ile gönderiyoruz.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          <button
            onClick={() => onOpenOrderModal()}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-medium text-sm shadow-lg shadow-[#25D366]/25 transition-all cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
            <span>WhatsApp ile Sipariş Ver</span>
          </button>

          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] text-white font-medium text-sm shadow-lg shadow-[#dc2743]/20 transition-all"
          >
            <Instagram className="w-5 h-5" />
            <span>Instagram DM ile Sipariş</span>
          </a>

          <a
            href={`tel:+9${BUSINESS_INFO.phone}`}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#e4d8c5] bg-white hover:border-[#c8830a] text-stone-800 hover:text-[#c8830a] font-medium text-sm transition-colors shadow-sm"
          >
            <Phone className="w-4 h-4 text-[#c8830a]" />
            <span>{BUSINESS_INFO.phoneFormatted}</span>
          </a>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-stone-500 mb-10">
          <span className="flex items-center gap-1.5">
            <Truck className="w-4 h-4 text-[#5a7d5e]" />
            Türkiye geneli güvenli kargo
          </span>
          <span className="flex items-center gap-1.5">
            <Package className="w-4 h-4 text-[#c8830a]" />
            Kırılmaz darbe emici özenli paketleme
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#5a7d5e]" />
            Sağlıklı doğal cam kavanoz
          </span>
        </div>

        {/* Beekeeper Badge */}
        <div className="inline-flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#e4d8c5] shadow-sm text-xs text-stone-600">
          <MapPin className="w-4 h-4 text-[#c8830a]" />
          <span>
            {BUSINESS_INFO.location} · <strong>Arıcı İşletme No:</strong> {BUSINESS_INFO.registryNo} ({BUSINESS_INFO.producerName})
          </span>
        </div>
      </div>
    </section>
  );
};
