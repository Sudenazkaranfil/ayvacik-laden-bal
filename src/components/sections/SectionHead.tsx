import type { ReactNode } from 'react';

interface Props {
  no: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
  center?: boolean;
  id?: string;
}

/** Defter tarzı bölüm başlığı: "02 — Neden Laden Bal?" */
export function SectionHead({ no, eyebrow, title, lead, dark, center, id }: Props) {
  return (
    <div className={`reveal mb-6 max-w-[42rem] ${center ? 'mx-auto text-center' : ''}`}>
      <p className={`eyebrow mb-2 ${dark ? 'text-honey-light' : 'text-honey-ink'}`}>
        <span className="font-display text-base tracking-normal normal-case italic">{no}</span>
        <span aria-hidden className={`h-px w-4 ${dark ? 'bg-honey-light/60' : 'bg-honey/60'}`} />
        {eyebrow}
      </p>
      <h2 id={id} className={`text-[2.25rem] leading-[1.1] sm:text-[3rem] ${dark ? 'text-paper' : 'text-ink'}`}>
        {title}
      </h2>
      {lead && <p className={`mt-2 text-base leading-relaxed sm:text-lg ${dark ? 'text-paper/75' : 'text-muted'}`}>{lead}</p>}
    </div>
  );
}
