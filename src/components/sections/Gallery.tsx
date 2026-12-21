import { BUSINESS, type ImageName } from '@/content/site';
import { InstagramFeed } from '../InstagramFeed';
import { Photo } from '../Photo';
import { InstagramIcon } from '../icons';
import { SectionHead } from './SectionHead';

const PHOTOS: { name: ImageName; alt: string; caption: string }[] = [
  { name: 'gallery_2', alt: 'Taş zemin üzerinde ahşap arı kovanı', caption: 'Kovanlarımızdan biri' },
  { name: 'gallery_4', alt: 'Bal dolu petek çerçevesi', caption: 'Sırlanmış petek' },
];

export function Gallery() {
  return (
    <section id="galeri" aria-labelledby="galeri-t" className="border-t border-line bg-paper-2 py-10 lg:pt-14 lg:pb-20">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <SectionHead
            no="—"
            eyebrow="Doğadan Kareler"
            id="galeri-t"
            title="Instagram'da Takip Edin"
            lead="Hasat anlarını, arılarımızı ve Ayvacık'ın zengin doğasını paylaşıyoruz."
          />
          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-6 flex min-h-6 shrink-0 items-center gap-1 self-start rounded-full border border-ink/20 px-2 font-medium hover:border-ink/60 sm:self-auto"
          >
            <InstagramIcon width={18} height={18} />
            {BUSINESS.instagram}
          </a>
        </div>
        {/* Petek dizilimi: altıgen fotoğraflar */}
        <ul className="reveal-stagger mx-auto grid max-w-[56rem] grid-cols-2 gap-x-2 lg:grid-cols-3">
          {PHOTOS.map((p, i) => (
            <li key={p.name} style={{ '--i': i } as React.CSSProperties} className={i === 1 ? 'lg:translate-y-[28%]' : ''}>
              <figure className="zoom">
                <div className="hex-clip overflow-hidden">
                  <Photo name={p.name} alt={p.alt} sizes="(min-width: 1024px) 290px, 46vw" className="hex-clip aspect-[0.866] w-full object-cover" />
                </div>
                <figcaption className="mt-1 text-center font-display text-lg text-muted italic">{p.caption}</figcaption>
              </figure>
            </li>
          ))}
          <li style={{ '--i': 2 } as React.CSSProperties} className="col-span-2 mx-auto mt-1 w-1/2 lg:col-span-1 lg:mt-0 lg:w-full">
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hex-clip group flex aspect-[0.866] flex-col items-center justify-center bg-forest px-3 text-center text-paper transition-colors hover:bg-forest-3"
            >
              <InstagramIcon width={32} height={32} className="text-honey-light transition-transform duration-500 group-hover:scale-110" />
              <span className="mt-1 font-display text-[1.375rem] leading-tight sm:text-[1.75rem]">Hasat günleri Instagram&apos;da</span>
              <span className="mt-0.5 text-sm text-paper/75">{BUSINESS.instagram}</span>
            </a>
          </li>
        </ul>
        <InstagramFeed />
      </div>
    </section>
  );
}
