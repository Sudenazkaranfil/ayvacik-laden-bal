import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-forest px-3 text-center text-paper">
      <div>
        <p className="eyebrow text-honey-light">404</p>
        <h1 className="mt-1 text-[3rem]">Bu sayfa bulunamadı.</h1>
        <Link href="/" className="mt-3 inline-flex min-h-6 items-center rounded-full bg-honey px-3 font-semibold text-forest">
          Ana sayfaya dön
        </Link>
      </div>
    </main>
  );
}
