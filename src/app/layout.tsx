import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { SEO, SITE_URL } from '@/content/site';
import './globals.css';

// next/font: yazı tipleri derlemede indirilip sitenin kendi sunucusundan servis edilir.
const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});
// Eski sitenin yazı tipleri (marka sürekliliği): Cormorant Garamond + Plus Jakarta Sans
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SEO.title,
  description: SEO.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: '/',
    siteName: 'Ayvacık Laden Bal',
    title: SEO.title,
    description: SEO.description,
  },
  twitter: { card: 'summary_large_image', title: SEO.title, description: SEO.description },
  verification: { google: 'uSh3oXpBlkISHIY_Lzo0JerqH6yeH2gqMtRLwZ6aAlc' },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: '#16261a', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
