import React, { useState, useEffect } from 'react';
import { SITE_IMAGES } from '../data/images';
import { BUSINESS_INFO } from '../data/content';
import { Menu, X, Phone, Instagram, ShieldCheck, ChevronRight } from 'lucide-react';

interface NavbarProps {
  onOpenOrderModal: (productName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenOrderModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 40);

      const winHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (winHeight > 0) {
        setScrollProgress((scrollY / winHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Hikayemiz', href: '#hikaye' },
    { name: 'Neden Biz?', href: '#neden' },
    { name: 'Hasat Takvimi', href: '#takvim' },
    { name: 'Ürünlerimiz', href: '#urunler' },
    { name: 'Galeri', href: '#galeri' },
    { name: 'SSS', href: '#sss' },
    { name: 'İletişim', href: '#siparis' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-[#c8830a] via-[#e6a227] to-[#c8830a] z-[100] transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#172819]/95 backdrop-blur-md py-3 shadow-xl border-b border-[#29422a]/40'
            : 'bg-[#172819] py-4 md:py-5 border-b border-[#243d26]/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group focus:outline-none"
            id="nav-brand-link"
          >
            <div className="relative overflow-hidden rounded-md border border-[#c8830a]/40 shadow-sm p-0.5 bg-[#203622] transition-transform duration-300 group-hover:scale-105">
              <img
                src={SITE_IMAGES.logo}
                alt="Laden Bal Logo"
                className="h-9 md:h-11 w-auto object-cover rounded"
                loading="eager"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif-title text-xl md:text-2xl font-semibold text-white tracking-wide group-hover:text-[#e6a227] transition-colors">
                  Laden Bal
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-medium bg-[#5a7d5e]/30 text-[#82b587] border border-[#5a7d5e]/40">
                  Doğal & Ham
                </span>
              </div>
              <p className="text-[11px] text-stone-300/70 tracking-wider uppercase font-light">
                Ayvacık Yaylaları · 2006'dan Beri
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-[14px] font-normal text-stone-200/80 hover:text-[#e6a227] transition-colors tracking-wide relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#c8830a] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:+9${BUSINESS_INFO.phone}`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-stone-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              title="Doğrudan Ara"
            >
              <Phone className="w-3.5 h-3.5 text-[#e6a227]" />
              <span>{BUSINESS_INFO.phoneFormatted}</span>
            </a>

            <button
              onClick={() => onOpenOrderModal()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide text-white bg-[#c8830a] hover:bg-[#ad6d05] active:scale-95 shadow-md shadow-[#c8830a]/20 transition-all cursor-pointer"
              id="nav-order-btn"
            >
              <span>Sipariş Ver</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => onOpenOrderModal()}
              className="px-3 py-1.5 rounded text-xs font-medium text-white bg-[#c8830a]"
            >
              Sipariş
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-white/90 hover:text-white hover:bg-white/10 focus:outline-none"
              aria-label="Menü"
              id="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity">
          <div className="fixed inset-y-0 right-0 w-4/5 max-w-sm bg-[#142316] text-white p-6 shadow-2xl flex flex-col justify-between border-l border-white/10 animate-in slide-in-from-right duration-300">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <img
                    src={SITE_IMAGES.logo}
                    alt="Logo"
                    className="h-8 w-auto rounded border border-[#c8830a]/30"
                  />
                  <span className="font-serif-title text-xl font-medium text-white">Laden Bal</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="py-2.5 px-3 rounded-lg text-base font-normal text-stone-200 hover:text-[#e6a227] hover:bg-white/5 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-xs text-[#82b587]">
                <ShieldCheck className="w-4 h-4 text-[#82b587]" />
                <span>İşletme No: {BUSINESS_INFO.registryNo}</span>
              </div>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] text-white text-sm font-medium"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram DM</span>
              </a>

              <a
                href={`tel:+9${BUSINESS_INFO.phone}`}
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white/10 hover:bg-white/15 text-stone-200 text-sm font-medium"
              >
                <Phone className="w-4 h-4 text-[#e6a227]" />
                <span>{BUSINESS_INFO.phoneFormatted}</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenOrderModal();
                }}
                className="w-full py-3 rounded-lg bg-[#c8830a] hover:bg-[#ad6d05] text-white font-semibold text-sm shadow-lg shadow-[#c8830a]/20"
              >
                Hemen Sipariş Ver
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
