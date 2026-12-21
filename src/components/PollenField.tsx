'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Giriş bölümünde uçuşan polenler (ilk sürümdeki PollenCanvas'ın hafifletilmiş hâli).
 *
 * Performans:
 * - Sayfa yüklenip tarayıcı boşa çıkınca başlar (LCP/TBT'yi etkilemez).
 * - Parlama görüntüsü bir kez hazırlanır; her karede gradyan oluşturulmaz.
 * - Bölüm ekranda değilse veya sekme gizliyse döngü durur.
 * - Cihaz piksel oranı 1,5 ile sınırlı; parçacık sayısı alana göre, en çok 56.
 * - prefers-reduced-motion: reduce ise hiç çizilmez.
 */
export function PollenField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const start = () => setEnabled(true);
    const idle = (cb: () => void) =>
      'requestIdleCallback' in window ? window.requestIdleCallback(cb, { timeout: 2500 }) : globalThis.setTimeout(cb, 1200);
    if (document.readyState === 'complete') idle(start);
    else window.addEventListener('load', () => idle(start), { once: true });
    const onChange = () => mq.matches && setEnabled(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Hazır parlama görüntüsü: bal sarısı hale + açık çekirdek
    const sprite = document.createElement('canvas');
    const S = 64;
    sprite.width = sprite.height = S;
    const sctx = sprite.getContext('2d')!;
    const g = sctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    g.addColorStop(0, 'rgba(255,246,214,1)');
    g.addColorStop(0.18, 'rgba(250,200,90,0.95)');
    g.addColorStop(0.45, 'rgba(232,166,50,0.35)');
    g.addColorStop(1, 'rgba(232,166,50,0)');
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, S, S);

    const count = Math.min(Math.floor((w * h) / 15000), 56);
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const ps = Array.from({ length: count }, () => ({
      x: rnd(0, w),
      y: rnd(0, h),
      r: rnd(5, 12),
      vx: rnd(-0.2, 0.2),
      vy: -rnd(0.15, 0.55),
      a: rnd(0.3, 0.9),
      da: rnd(0.004, 0.012) * (Math.random() > 0.5 ? 1 : -1),
      ph: rnd(0, Math.PI * 2),
    }));

    let mx = -999;
    let my = -999;
    const host = canvas.parentElement!;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    };
    const onLeave = () => {
      mx = my = -999;
    };
    if (fine) {
      host.addEventListener('pointermove', onMove, { passive: true });
      host.addEventListener('pointerleave', onLeave);
    }

    let raf = 0;
    let visible = true;
    let t = 0;
    const frame = () => {
      t += 1;
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.x += p.vx + Math.sin(t * 0.01 + p.ph) * 0.3;
        p.y += p.vy;
        p.a += p.da;
        if (p.a > 0.95 || p.a < 0.25) p.da = -p.da;
        const dx = p.x - mx;
        const dy = p.y - my;
        const d2 = dx * dx + dy * dy;
        if (d2 < 14400) {
          const d = Math.sqrt(d2) || 1;
          const f = ((120 - d) / 120) * 1.6;
          p.x += (dx / d) * f;
          p.y += (dy / d) * f;
        }
        if (p.y < -12) {
          p.y = h + 12;
          p.x = rnd(0, w);
        }
        if (p.x < -12) p.x = w + 12;
        else if (p.x > w + 12) p.x = -12;
        ctx.globalAlpha = p.a;
        ctx.drawImage(sprite, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    const play = () => {
      cancelAnimationFrame(raf);
      if (visible && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      play();
    });
    io.observe(canvas);
    const onVis = () => play();
    document.addEventListener('visibilitychange', onVis);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    play();
    canvas.dataset.running = 'true';

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <canvas ref={ref} aria-hidden data-testid="pollen" className="pollen-in pointer-events-none absolute inset-0 h-full w-full" />;
}
