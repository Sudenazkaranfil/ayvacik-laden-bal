import React from 'react';
import { Shield, Sparkles, Home, Truck, CheckCircle2 } from 'lucide-react';

export const TrustBar: React.FC = () => {
  const trustItems = [
    {
      icon: Shield,
      title: 'İlaçsız Üretim',
      desc: 'Bal sezonunda kimyasal yok',
    },
    {
      icon: Sparkles,
      title: 'Katkısız & Doğal',
      desc: 'Ham, sırlı, canlı enzimler',
    },
    {
      icon: Home,
      title: 'Kaynağından Direkt',
      desc: 'Aracı yok, tek arıcı kovanı',
    },
    {
      icon: Truck,
      title: 'Türkiye Geneli Kargo',
      desc: 'Özenli ve kırılmaz cam ambalaj',
    },
  ];

  return (
    <div className="bg-[#c8830a] text-white shadow-md relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3 justify-center sm:justify-start group"
              >
                <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center shrink-0 group-hover:bg-white/25 transition-colors">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-xs sm:text-sm font-semibold tracking-wide text-white leading-tight">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-amber-100/90 font-light hidden sm:block">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
