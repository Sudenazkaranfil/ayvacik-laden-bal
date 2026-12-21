import React, { useState, useEffect } from 'react';
import { BUSINESS_INFO } from '../data/content';
import { MessageCircle, Instagram, X, ArrowRight } from 'lucide-react';

interface StickyBottomCtaProps {
  onOpenOrderModal: () => void;
}

export const StickyBottomCta: React.FC<StickyBottomCtaProps> = ({ onOpenOrderModal }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (isDismissed) return;
      // Show when scrolled past hero (e.g., 400px)
      setIsVisible(window.scrollY > 450);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDismissed]);

  return (
    <>
      {/* Floating WhatsApp Quick Action Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
        <div className="relative group">
          <button
            onClick={() => onOpenOrderModal()}
            className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 shadow-[#25D366]/40 cursor-pointer"
            aria-label="WhatsApp Sipariş"
          >
            <MessageCircle className="w-7 h-7 fill-white" />
          </button>
          {/* Tooltip */}
          <div className="absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-[#172819] text-white text-xs font-medium whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10">
            Hızlı Sipariş / Bilgi Al
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      {isVisible && !isDismissed && (
        <div className="fixed bottom-0 left-0 right-0 z-30 bg-[#172819]/95 backdrop-blur-md border-t border-[#c8830a]/40 py-3 px-4 sm:px-6 shadow-2xl transition-all duration-300 animate-in slide-in-from-bottom">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-white text-xs sm:text-sm">
              <span className="text-lg">🍯</span>
              <div>
                <strong className="text-[#e6a227] font-semibold">Güncel Hasat Dönemi:</strong>{' '}
                <span className="text-stone-300 font-light hidden sm:inline">
                  Stoklar sınırlıdır. Kovanımızdan doğrudan sofranıza saf bal.
                </span>
                <span className="text-stone-300 font-light sm:hidden">
                  Sınırlı hasat stoğu.
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => onOpenOrderModal()}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#c8830a] hover:bg-[#ad6d05] text-white text-xs font-semibold shadow transition-colors cursor-pointer"
              >
                <span>Sipariş Ver</span>
                <ArrowRight className="w-3 h-3" />
              </button>

              <button
                onClick={() => setIsDismissed(true)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Kapat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
