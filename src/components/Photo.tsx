import manifest from '@/lib/image-manifest.json';
import type { ImageName } from '@/content/site';

interface PhotoProps {
  name: ImageName;
  alt: string;
  /** CSS sizes ifadesi */
  sizes: string;
  className?: string;
  priority?: boolean;
}

/**
 * Önceden üretilmiş AVIF/WebP görseller (scripts/optimize-images.mjs).
 * Statik dışa aktarımda next/image optimizasyonu çalışmadığı için <picture> kullanılır.
 */
export function Photo({ name, alt, sizes, className, priority }: PhotoProps) {
  const m = (manifest as Record<string, { width: number; height: number; widths: number[] }>)[name];
  const set = (ext: string) => m.widths.map((w) => `/img/${name}-${w}.${ext} ${w}w`).join(', ');
  const fallback = `/img/${name}-${m.widths.at(-1)}.webp`;
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <img
        src={fallback}
        srcSet={set('webp')}
        sizes={sizes}
        width={m.width}
        height={m.height}
        alt={alt}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  );
}
