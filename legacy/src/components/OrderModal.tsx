import React, { useState, useEffect } from 'react';
import { PRODUCTS, BUSINESS_INFO } from '../data/content';
import { X, MessageCircle, Instagram, Phone, Truck, ShieldCheck, Check } from 'lucide-react';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProduct?: string;
}

export const OrderModal: React.FC<OrderModalProps> = ({
  isOpen,
  onClose,
  initialProduct,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<string>(
    initialProduct || PRODUCTS[0].name
  );
  const [city, setCity] = useState<string>('');
  const [note, setNote] = useState<string>('');

  useEffect(() => {
    if (initialProduct) {
      setSelectedProduct(initialProduct);
    }
  }, [initialProduct]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Generate customized WhatsApp Link
  const buildWhatsAppUrl = () => {
    let msg = `Merhaba Sadık Bey, Ayvacık Laden Balı siparişi vermek istiyorum.\nÜrün: ${selectedProduct}`;
    if (city.trim()) {
      msg += `\nGönderim İli: ${city.trim()}`;
    }
    if (note.trim()) {
      msg += `\nNot: ${note.trim()}`;
    }
    return `https://wa.me/9${BUSINESS_INFO.phone}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-lg bg-[#fcfaf6] rounded-2xl shadow-2xl border border-[#e4d8c5] overflow-hidden text-[#291d12] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#172819] text-white p-5 flex items-center justify-between">
          <div>
            <h3 className="font-serif-title text-xl font-normal text-white">
              Laden Balı Siparişi
            </h3>
            <p className="text-xs text-stone-300">
              Kovanımızdan doğrudan sofranıza taze hasat
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form Content */}
        <div className="p-6 space-y-5">
          {/* Product Selection */}
          <div>
            <label className="text-xs font-semibold text-stone-700 uppercase tracking-wider block mb-2">
              Ürün Seçimi
            </label>
            <div className="space-y-2">
              {PRODUCTS.map((prod) => {
                const isSelected = selectedProduct === prod.name;
                return (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => setSelectedProduct(prod.name)}
                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#c8830a] bg-[#c8830a]/10 text-[#291d12] font-semibold'
                        : 'border-[#e4d8c5] bg-white text-stone-600 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-10 h-10 object-cover rounded-lg border border-[#e4d8c5]"
                      />
                      <div>
                        <p className="font-medium text-sm text-stone-900">{prod.name}</p>
                        <p className="text-[11px] text-stone-500">{prod.weightInfo}</p>
                      </div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-[#c8830a] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Shipping City */}
          <div>
            <label className="text-xs font-semibold text-stone-700 uppercase tracking-wider block mb-1.5">
              Teslimat Şehri (İsteğe Bağlı)
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Örn: İstanbul, Ankara, İzmir..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#e4d8c5] bg-white text-xs text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-[#c8830a]"
            />
          </div>

          {/* Optional Note */}
          <div>
            <label className="text-xs font-semibold text-stone-700 uppercase tracking-wider block mb-1.5">
              Sipariş Notu / Adet Talebiniz
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Kaç adet istediğinizi veya özel talebinizi yazabilirsiniz..."
              className="w-full px-3.5 py-2 rounded-xl border border-[#e4d8c5] bg-white text-xs text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-[#c8830a] resize-none"
            />
          </div>

          {/* Direct Send Action Buttons */}
          <div className="pt-2 space-y-2.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-sm flex items-center justify-center gap-2.5 shadow-md shadow-[#25D366]/20 transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp ile Hemen Gönder</span>
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] text-white font-medium text-xs flex items-center justify-center gap-2"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Instagram DM</span>
              </a>

              <a
                href={`tel:+9${BUSINESS_INFO.phone}`}
                className="py-2.5 px-3 rounded-xl border border-[#e4d8c5] bg-white hover:border-[#c8830a] text-stone-800 font-medium text-xs flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#c8830a]" />
                <span>Telefonla Ara</span>
              </a>
            </div>
          </div>

          {/* Assurance note */}
          <div className="pt-2 border-t border-[#e4d8c5]/60 flex items-center justify-center gap-4 text-[11px] text-stone-500">
            <span className="flex items-center gap-1">
              <Truck className="w-3 h-3 text-[#5a7d5e]" />
              Türkiye geneli kargo
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#5a7d5e]" />
              Kırılmaz özenli paket
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
