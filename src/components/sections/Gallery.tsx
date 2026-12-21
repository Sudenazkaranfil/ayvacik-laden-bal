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
    <section id="galeri" aria-labelledby="galeri-t" className="border-t border-line bg-paper-2 py-10 lg:py-14">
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
        <ul className="grid grid-cols-2 gap-1 sm:gap-2 lg:grid-cols-3">
          {PHOTOS.map((p) => (
            <li key={p.name} className="reveal">
              <figure>
                <Photo name={p.name} alt={p.alt} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-square w-full rounded-xl object-cover" />
                <figcaption className="mt-1 font-display text-lg text-muted italic">{p.caption}</figcaption>
              </figure>
            </li>
          ))}
          <li className="reveal col-span-2 lg:col-span-1">
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hex-pattern flex h-full min-h-[12rem] flex-col justify-end rounded-xl bg-forest p-3 text-paper transition-colors hover:bg-forest-2 lg:aspect-square"
            >
              <InstagramIcon width={28} height={28} className="text-honey-light" />
              <span className="mt-1 font-display text-[1.75rem] leading-tight">Hasat günlerini Instagram&apos;da paylaşıyoruz</span>
              <span className="mt-0.5 text-sm text-paper/75">{BUSINESS.instagram} hesabını takip edin</span>
            </a>
          </li>
        </ul>
        <InstagramFeed />
      </div>
    </section>
  );
}
