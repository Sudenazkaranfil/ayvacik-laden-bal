'use client';

import type { ReactNode } from 'react';

export const ORDER_EVENT = 'order:open';

export function openOrder(product?: string) {
  window.dispatchEvent(new CustomEvent<string | undefined>(ORDER_EVENT, { detail: product }));
}

interface Props {
  product?: string;
  className?: string;
  children: ReactNode;
  /** WhatsApp sayacı için konum etiketi (tests/e2e/whatsapp.spec.ts) */
  wa?: 'header' | 'hero' | 'mobile';
  id?: string;
}

/** Sipariş penceresini açan buton; bölümler server component kalabilsin diye ayrı. */
export function OrderButton({ product, className, children, wa, id }: Props) {
  return (
    <button
      type="button"
      id={id}
      className={className}
      data-wa={wa}
      aria-haspopup="dialog"
      onClick={() => openOrder(product)}
    >
      {children}
    </button>
  );
}
