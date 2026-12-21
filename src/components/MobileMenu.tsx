'use client';

import { useState } from 'react';
import { BUSINESS, NAV } from '@/content/site';
import { CloseIcon, InstagramIcon, MenuIcon, PhoneIcon } from './icons';

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobil-menu"
        aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
        onClick={() => setOpen((o) => !o)}
        className="grid size-6 place-items-center rounded-full hover:bg-white/10"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>
      <div
        id="mobil-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-white/10 bg-forest px-3 pb-3 shadow-soft"
      >
        <nav aria-label="Mobil menü">
          <ul className="divide-y divide-white/10">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block py-1.5 font-display text-xl">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-2 grid grid-cols-2 gap-1 text-sm">
          <a href={`tel:${BUSINESS.phoneE164}`} className="flex min-h-6 items-center justify-center gap-1 rounded-xl border border-white/15">
            <PhoneIcon width={16} height={16} /> Ara
          </a>
          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-6 items-center justify-center gap-1 rounded-xl border border-white/15"
          >
            <InstagramIcon width={16} height={16} /> Instagram
          </a>
        </div>
      </div>
    </div>
  );
}
