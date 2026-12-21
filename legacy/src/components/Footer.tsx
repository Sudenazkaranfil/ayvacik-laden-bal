import React from 'react';
import { SITE_IMAGES } from '../data/images';
import { BUSINESS_INFO } from '../data/content';
import { Phone, Instagram, MapPin, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#101911] text-stone-300 pt-16 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={SITE_IMAGES.logo}
                alt="Laden Bal Logo"
                className="h-10 w-auto rounded border border-[#c8830a]/40 bg-white/5 p-0.5"
                loading="lazy"
              />
              <span className="font-serif-title text-2xl font-light text-white tracking-wide">
                Laden Bal
              </span>
            </div>
            <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed max-w-sm">
              2006'dan bu yana Ayvacık köyleri ve yaylalarında geleneksel arıcılık yapıyoruz. İlaçsız ve katkısız, kovanımızdan doğrudan sofranıza.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#82b587]">
              <ShieldCheck className="w-4 h-4 text-[#82b587]" />
              <span>Arıcı İşletme No: <strong>{BUSINESS_INFO.registryNo}</strong> ({BUSINESS_INFO.producerName})</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold text-stone-200 uppercase tracking-wider mb-4">
              Sayfalar
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-400">
              {[
                { name: 'Hikayemiz', href: '#hikaye' },
                { name: 'Neden Biz?', href: '#neden' },
                { name: 'Hasat Takvimi', href: '#takvim' },
                { name: 'Ürünlerimiz', href: '#urunler' },
                { name: 'Kovan Galerisi', href: '#galeri' },
                { name: 'Sipariş Ver', href: '#siparis' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="hover:text-[#e6a227] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold text-stone-200 uppercase tracking-wider mb-4">
              İletişim &amp; Bilgi
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-stone-300">
              <li>
                <a
                  href={`tel:+9${BUSINESS_INFO.phone}`}
                  className="flex items-center gap-2.5 hover:text-[#e6a227] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#e6a227]" />
                  <span>{BUSINESS_INFO.phoneFormatted}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-[#e6a227] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#e6a227]" />
                  <span>{BUSINESS_INFO.instagram}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-stone-400">
                <MapPin className="w-4 h-4 text-stone-500" />
                <span>{BUSINESS_INFO.location} · Ayvacık Yaylaları</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400 font-light">
          <p>
            © {currentYear} Laden Bal · Ayvacık, Çanakkale · 2006'dan Beri · Arıcı İşletme No: {BUSINESS_INFO.registryNo}
          </p>
          <p className="flex items-center gap-1">
            <span>Tüm hakları saklıdır. Doğal &amp; Saf Bal.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
