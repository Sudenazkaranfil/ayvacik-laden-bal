import { BUSINESS } from '@/content/site';
import { Photo } from '../Photo';
import { SectionHead } from './SectionHead';

export function Story() {
  return (
    <section id="hikaye" aria-labelledby="hikaye-t" className="py-10 lg:py-14">
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center">
        <div className="relative mx-auto w-full max-w-[28rem] pb-6 lg:mx-0">
          <Photo
            name="family_story"
            alt="Sadık Karanfil ve ailesi, kovan başında arıcılık yaparken"
            sizes="(min-width: 1024px) 448px, 90vw"
            className="reveal aspect-[4/5] w-full rounded-card object-cover shadow-soft"
          />
          <Photo
            name="gallery_1"
            alt="Sadık Karanfil ve eşi"
            sizes="200px"
            className="reveal absolute right-0 bottom-0 w-[44%] rotate-2 rounded-xl border-[6px] border-paper object-cover shadow-soft sm:-right-3"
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
            <p>Bal sezonunun başından itibaren kesinlikle kimyasal ilaç kullanılmamaktadır. Doğaya saygı, her damlada hissedilir.</p>
          </div>
          <dl className="reveal mt-4 grid grid-cols-3 border-y border-line">
            {[
              ['2006', 'Kuruluş Yılımız'],
              ['50+', 'Doğal Kovan'],
              ['1', 'Yılda Tek Sağım'],
            ].map(([v, k], i) => (
              <div key={k} className={`flex flex-col-reverse py-2 ${i ? 'border-l border-line pl-2' : ''}`}>
                <dt className="mt-0.5 text-sm text-muted">{k}</dt>
                <dd className="font-display text-[2rem] leading-none text-honey-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="reveal mt-3 text-sm text-muted">
            Arıcı İşletme No: <strong className="text-ink">{BUSINESS.registryNo}</strong> · {BUSINESS.producerName} ·
            Ayvacık İlçe Tarım ve Orman Müdürlüğü Arıcı Kayıt Sistemi (AKS) onaylı resmi işletme.
          </p>
        </div>
      </div>
    </section>
  );
}
