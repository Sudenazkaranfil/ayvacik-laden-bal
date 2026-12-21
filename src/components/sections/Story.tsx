import { BUSINESS } from '@/content/site';
import { Photo } from '../Photo';
import { SectionHead } from './SectionHead';

export function Story() {
  return (
    <section id="hikaye" aria-labelledby="hikaye-t" className="py-10 lg:py-14">
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-start">
        <div className="reveal order-last mx-auto w-full max-w-[32rem] lg:order-none lg:max-w-none">
          <Photo
            name="family_story"
            alt="Sadık Karanfil ve ailesi, kovan başında arıcılık yaparken"
            sizes="(min-width: 1024px) 520px, 92vw"
            className="aspect-[4/5] w-full rounded-card object-cover shadow-soft"
          />
        </div>

        <div>
          <SectionHead
            no="01"
            eyebrow="Hikayemiz"
            id="hikaye-t"
            title={
              <>
                2006&apos;dan bu yana, <em className="text-honey-ink">doğayla birlikte</em> büyüdük.
              </>
            }
          />
          <div className="reveal space-y-2 text-lg leading-relaxed text-muted">
            <p>
              Birkaç kovanla başlayan bu serüven, birbirlerini destekleyen bir ailenin emeğiyle bugünkü halini aldı.
              Ayvacık yaylaları ve çevresi artık sadece bir coğrafya değil, yurdumuz.
            </p>
            <p>
              Arılarımız laden, dilfil, hayıt, karaçaltı, liken, meşe, halat ve çam gibi bölgeye özgü sekiz farklı
              bitkiden nektar topluyor. Yılda yalnızca bir kez sağım yapılıyor; tüm bu nektarlar aynı kovanda buluşuyor
              ve eşsiz bir aroma ortaya çıkıyor.
            </p>
            <p>Kovanlarımızda kesinlikle kimyasal ilaç kullanılmamaktadır. Doğaya saygı, her damlada hissedilir.</p>
          </div>
          <dl className="reveal mt-4 grid grid-cols-3 border-y border-line">
            {[
              ['2006', 'Kuruluş Yılımız'],
              ['50+', 'Doğal Kovan'],
              ['1', 'Yılda Tek Sağım'],
            ].map(([v, k], i) => (
              <div key={k} className={`flex flex-col-reverse justify-end py-2 ${i ? 'border-l border-line pl-2' : ''}`}>
                <dt className="mt-0.5 text-sm text-muted">{k}</dt>
                <dd className="font-display text-[2rem] leading-none text-honey-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="reveal mt-3 flex items-center gap-2">
            <span className="block size-10 shrink-0">
              <Photo
                name="gallery_1"
                alt="Sadık Karanfil ve eşi"
                sizes="80px"
                className="size-10 rounded-full border-2 border-honey/60 object-cover"
              />
            </span>
            <p className="text-sm text-muted">
            Arıcı İşletme No: <strong className="text-ink">{BUSINESS.registryNo}</strong> · {BUSINESS.producerName} ·
            Ayvacık İlçe Tarım ve Orman Müdürlüğü Arıcı Kayıt Sistemi (AKS) onaylı resmi işletme.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
