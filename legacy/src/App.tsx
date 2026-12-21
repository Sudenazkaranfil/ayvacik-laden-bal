import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { Story } from './components/Story';
import { WhyUs } from './components/WhyUs';
import { HarvestCalendar } from './components/HarvestCalendar';
import { Products } from './components/Products';
import { Gallery } from './components/Gallery';
import { OrderSection } from './components/OrderSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { OrderModal } from './components/OrderModal';
import { StickyBottomCta } from './components/StickyBottomCta';

export default function App() {
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedProductForOrder, setSelectedProductForOrder] = useState<string | undefined>(undefined);

  const handleOpenOrderModal = (productName?: string) => {
    setSelectedProductForOrder(productName);
    setOrderModalOpen(true);
  };

  const handleCloseOrderModal = () => {
    setOrderModalOpen(false);
    setSelectedProductForOrder(undefined);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfaf6] text-[#281b10]">
      {/* Navigation */}
      <Navbar onOpenOrderModal={handleOpenOrderModal} />

      {/* Main Page Sections */}
      <main className="flex-1">
        <Hero onOpenOrderModal={handleOpenOrderModal} />
        <TrustBar />
        <Story />
        <WhyUs />
        <HarvestCalendar />
        <Products onOpenOrderModal={handleOpenOrderModal} />
        <Gallery />
        <FaqSection />
        <OrderSection onOpenOrderModal={handleOpenOrderModal} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Order Popup Modal */}
      <OrderModal
        isOpen={orderModalOpen}
        onClose={handleCloseOrderModal}
        initialProduct={selectedProductForOrder}
      />

      {/* Sticky Bottom CTA and Floating Quick Button */}
      <StickyBottomCta onOpenOrderModal={() => handleOpenOrderModal()} />
    </div>
  );
}
