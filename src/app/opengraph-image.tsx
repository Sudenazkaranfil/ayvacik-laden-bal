import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const dynamic = 'force-static';
export const alt = "Ayvacık Laden Bal — Ayvacık yaylalarından doğal bal, 2006'dan beri";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Paylaşım görseli: gerçek aile fotoğrafı + marka. Derleme sırasında üretilir. */
export default async function OgImage() {
  const photo = await readFile(path.join(process.cwd(), 'assets-src/images/family_story.jpg'));
  const src = `data:image/jpeg;base64,${photo.toString('base64')}`;
  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: '#16261a', color: '#fbf9f4' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '64px', width: '696px' }}>
          <div style={{ fontSize: 24, letterSpacing: 4, color: '#e8b04a' }}>ÇANAKKALE · AYVACIK</div>
          <div style={{ fontSize: 88, lineHeight: 1.05, marginTop: 24 }}>Ayvacık Laden Bal</div>
          <div style={{ fontSize: 34, marginTop: 24, color: 'rgba(251,249,244,0.8)' }}>
            Yılda tek hasat, petek ve süzme bal
          </div>
          <div style={{ fontSize: 28, marginTop: 40, color: '#e8b04a' }}>2006&apos;dan beri · aile arıcılığı</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={504} height={630} style={{ objectFit: 'cover' }} alt="" />
      </div>
    ),
    size,
  );
}
