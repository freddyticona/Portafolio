/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * AdSlot — contenedor de publicidad con carga diferida (lazyOnload).
 *
 * Reglas estrictas (skill monetizacion-hibrida):
 * - Solo se monta en rutas de tráfico (/blog, /guias).
 * - Solo si VITE_ENABLE_ADS === 'true' (por defecto NO está activo).
 * - min-height reservado para CLS = 0: 250px móvil / 90px tablet / 280px escritorio.
 * - Carga diferida con IntersectionObserver (lazyOnload).
 * - Ningún script externo se carga desde este componente sin esas dos condiciones.
 */
import React, { useEffect, useRef, useState } from 'react';

interface Props {
  /** Identificador del bloque o data-ad-slot de Google AdSense. */
  slot?: string;
  format?: 'auto' | 'fluid' | 'rectangle';
  labelEs?: string;
  labelEn?: string;
}

const ADS_ENABLED = import.meta.env.VITE_ENABLE_ADS === 'true';
const ADSENSE_ID = (import.meta.env.VITE_ADSENSE_ID || '').trim();

/** Solo páginas de tráfico: blog y guías (incluye detalle y listado). */
function isTrafficRoute(pathname: string): boolean {
  return /^\/(blog|guias)(\/|$)/.test(pathname);
}

function ensureAdSenseScript(clientId: string): Promise<void> {
  if (typeof document === 'undefined') return Promise.resolve();
  const existing = document.querySelector<HTMLScriptElement>('script[data-adsense-loader="true"]');
  if (existing) return Promise.resolve();

  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`;
    script.crossOrigin = 'anonymous';
    script.dataset.adsenseLoader = 'true';
    script.onload = () => resolve();
    script.onerror = () => resolve();
    document.head.appendChild(script);
  });
}

export default function AdSlot({
  slot = 'in-article',
  format = 'auto',
  labelEs = 'Espacio publicitario',
  labelEn = 'Advertisement',
}: Props) {
  const [allowed, setAllowed] = useState(false);
  const [visible, setVisible] = useState(false);
  const pushedRef = useRef(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Doble guard: flag de entorno + ruta. Sin ambos, no se monta nada.
    setAllowed(ADS_ENABLED && isTrafficRoute(window.location.pathname));
  }, []);

  useEffect(() => {
    if (!allowed || !ref.current || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: '200px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [allowed]);

  useEffect(() => {
    if (!allowed || !visible || !ADSENSE_ID || pushedRef.current) return;
    pushedRef.current = true;
    let cancelled = false;

    ensureAdSenseScript(ADSENSE_ID).then(() => {
      if (cancelled) return;
      try {
        const w = window as unknown as { adsbygoogle?: unknown[] };
        w.adsbygoogle = w.adsbygoogle || [];
        w.adsbygoogle.push({});
      } catch {
        // Silencioso si el bloqueador de anuncios impide la ejecución.
      }
    });

    return () => {
      cancelled = true;
    };
  }, [allowed, visible, slot]);

  if (!allowed) return null;

  return (
    <aside
      ref={ref}
      data-ad-slot={slot}
      aria-label={labelEs}
      className="w-full my-8 min-h-[250px] md:min-h-[90px] lg:min-h-[280px] flex flex-col items-center justify-center border border-white/10 bg-white/[0.02] rounded-sm overflow-hidden"
    >
      {visible && ADSENSE_ID ? (
        <>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-stone-600 py-1">
            {labelEs} · {labelEn}
          </span>
          <ins
            className="adsbygoogle"
            style={{ display: 'block', width: '100%' }}
            data-ad-client={ADSENSE_ID}
            data-ad-slot={slot}
            data-ad-format={format}
            data-full-width-responsive="true"
          />
        </>
      ) : visible ? (
        <div className="text-center space-y-1 px-4">
          <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-stone-500">
            {labelEs} · {labelEn}
          </span>
          <span className="block text-[11px] text-stone-600">
            {import.meta.env.DEV ? 'AdSlot activo (configura VITE_ADSENSE_ID)' : ''}
          </span>
        </div>
      ) : null}
    </aside>
  );
}
