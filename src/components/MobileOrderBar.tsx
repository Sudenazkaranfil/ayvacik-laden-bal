import { OrderButton } from './OrderButton';
import { WhatsAppIcon } from './icons';

/** Mobilde ekranın altında sabit sipariş butonu (md ve üstünde gizli). */
export function MobileOrderBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-2 pt-1 pb-[max(8px,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <OrderButton
        wa="mobile"
        className="flex min-h-6 w-full items-center justify-center gap-1 rounded-xl bg-forest font-semibold text-paper"
      >
        <WhatsAppIcon className="text-[#4fd97b]" />
        WhatsApp ile Sipariş Ver
      </OrderButton>
    </div>
  );
}
