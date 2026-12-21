import { BUSINESS, NAV } from '@/content/site';
import { OrderButton } from './OrderButton';
import { MobileMenu } from './MobileMenu';
import { PhoneIcon, WhatsAppIcon } from './icons';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-forest/95 text-paper backdrop-blur supports-[backdrop-filter]:bg-forest/85">
      <div className="container-page flex h-9 items-center justify-between gap-2">
        <a href="#top" className="flex items-center gap-1.5" title="Sayfanın başına dön">
          <img
            src="/img/logo-320.webp"
            alt=""
            width={44}
            height={42}
            className="size-[44px] rounded-full bg-white object-cover p-0.5"
          />
          <span className="leading-tight">
            <span className="block font-display text-[1.375rem] font-semibold">Laden Bal</span>
            <span className="block text-[0.6875rem] tracking-[0.12em] text-honey-light uppercase">
              Ayvacık · {BUSINESS.sinceYear}&apos;dan beri
            </span>
          </span>
        </a>

        <nav aria-label="Ana menü" className="hidden lg:block">
          <ul className="flex items-center gap-3 text-sm text-paper/80">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-honey-light">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={`tel:${BUSINESS.phoneE164}`}
            className="hidden items-center gap-1 rounded-full px-1.5 py-1 text-sm text-paper/80 hover:text-paper xl:flex"
          >
            <PhoneIcon width={16} height={16} />
            {BUSINESS.phoneFormatted}
          </a>
          <OrderButton
            wa="header"
            className="hidden min-h-5 items-center gap-1 rounded-full bg-honey px-2 text-sm font-semibold text-forest transition-colors hover:bg-honey-light md:flex"
          >
            <WhatsAppIcon width={18} height={18} />
            WhatsApp ile Sipariş
          </OrderButton>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
