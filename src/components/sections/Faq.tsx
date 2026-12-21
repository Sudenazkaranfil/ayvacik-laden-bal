import { BUSINESS, FAQ } from '@/content/site';
import { PlusIcon } from '../icons';
import { SectionHead } from './SectionHead';

export function Faq() {
  return (
    <section id="sss" aria-labelledby="sss-t" className="py-10 lg:py-14">
      <div className="container-page grid gap-6 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <SectionHead
            no="06"
            eyebrow="Merak Edilenler"
            id="sss-t"
            title="Sıkça Sorulan Sorular"
            lead="Ham balın doğallığı, tüketim şekli, saklama koşulları ve kargo güvenliği hakkında tüm detaylar."
          />
          <p className="reveal text-sm text-muted">
            Farklı bir sorunuz mu var? Arıcımız {BUSINESS.producerName}&apos;i{' '}
            <a href={`tel:${BUSINESS.phoneE164}`} className="font-semibold whitespace-nowrap text-ink underline decoration-honey underline-offset-4">
              {BUSINESS.phoneFormatted}
            </a>{' '}
            numarasından arayabilir veya{' '}
            <a href={BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-honey underline-offset-4">
              Instagram
            </a>
            &apos;dan yazabilirsiniz.
          </p>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {FAQ.map((f, i) => (
            <details key={f.id} name="sss" className="faq group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 py-2.5">
                <span>
                  <span className="block text-xs font-semibold tracking-[0.14em] text-honey-ink uppercase">{f.category}</span>
                  <span className="mt-0.5 block font-display text-[1.375rem] leading-snug sm:text-2xl">{f.question}</span>
                </span>
                <span className="grid size-5 shrink-0 place-items-center rounded-full border border-line transition-transform duration-300 group-open:rotate-45 group-open:border-honey group-open:bg-honey group-open:text-white">
                  <PlusIcon width={18} height={18} />
                </span>
              </summary>
              <p className="pr-6 pb-3 leading-relaxed text-muted">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
