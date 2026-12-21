import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { MobileOrderBar } from '@/components/MobileOrderBar';
import { OrderDialog } from '@/components/OrderDialog';
import { Contact } from '@/components/sections/Contact';
import { Facts } from '@/components/sections/Facts';
import { Faq } from '@/components/sections/Faq';
import { Gallery } from '@/components/sections/Gallery';
import { Harvest } from '@/components/sections/Harvest';
import { Hero } from '@/components/sections/Hero';
import { Products } from '@/components/sections/Products';
import { Story } from '@/components/sections/Story';
import { WhyUs } from '@/components/sections/WhyUs';
import { buildJsonLd } from '@/lib/jsonld';

export default function Home() {
  return (
    <>
      <a href="#icerik" className="sr-only focus:not-sr-only focus:fixed focus:top-1 focus:left-1 focus:z-50 focus:rounded focus:bg-paper focus:px-2 focus:py-1">
        İçeriğe geç
      </a>
      <Header />
      <main id="icerik">
        <Hero />
        <Facts />
        <Story />
        <WhyUs />
        <Harvest />
        <Products />
        <Gallery />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileOrderBar />
      <OrderDialog />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
