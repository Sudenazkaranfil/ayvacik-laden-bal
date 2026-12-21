import { BUSINESS, PRODUCTS, SEO, SITE_URL } from '@/content/site';

/**
 * Yalnızca sitede zaten yazan gerçek bilgiler. Fiyat, puan, yorum veya adres
 * ayrıntısı uydurulmaz; Product kayıtlarında bu yüzden offers/aggregateRating yoktur.
 */
export function buildJsonLd() {
  const businessId = `${SITE_URL}/#isletme`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': businessId,
        name: BUSINESS.brand,
        alternateName: BUSINESS.name,
        description: SEO.description,
        url: `${SITE_URL}/`,
        telephone: BUSINESS.phoneE164,
        image: `${SITE_URL}/img/family_story-640.webp`,
        logo: `${SITE_URL}/img/logo-590.webp`,
        foundingDate: String(BUSINESS.sinceYear),
        founder: { '@type': 'Person', name: BUSINESS.producerName },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Ayvacık',
          addressRegion: 'Çanakkale',
          addressCountry: 'TR',
        },
        areaServed: { '@type': 'Country', name: 'Türkiye' },
        sameAs: [BUSINESS.instagramUrl],
      },
      ...PRODUCTS.map((p) => ({
        '@type': 'Product',
        '@id': `${SITE_URL}/#${p.id}`,
        name: p.name,
        description: p.description,
        image: `${SITE_URL}/img/${p.image}-600.webp`,
        brand: { '@type': 'Brand', name: BUSINESS.brand },
        manufacturer: { '@id': businessId },
        category: 'Bal',
      })),
    ],
  };
}
