/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * AdSlot — contenedor de publicidad con carga diferida (lazyOnload) y CLS = 0.
 *
 * Reglas:
 * - Solo se monta en rutas de contenido editorial (/blog, /guias).
 * - Solo si VITE_ENABLE_ADS === 'true' (por defecto desactivado hasta aprobación).
 * - min-height reservado para evitar Cumulative Layout Shift (CLS = 0):
 *   250px móvil / 90px tablet / 280px escritorio.
 * - Etiqueta discreta "Publicidad" para cumplimiento de políticas de AdSense.
 * - Carga diferida con IntersectionObserver (lazyOnload).
 */
import React, { useEffect, useRef, useState } from 'react';
import { ensureAdSenseScript, getAdSenseClientId, isAdsEnabled } from '../lib/adsense';

interface Props {
  /** Identificador del bloque o data-ad-slot de Google AdSense. */
  slot?: string;
  format?: 'auto' | 'fluid' | 'rectangle';
  lang?: 'es' | 'en';
  labelEs?: string;
  labelEn?: string;
}

const ADS_ENABLED = isAdsEnabled();
const ADSENSE_CLIENT_ID = getAdSenseClientId();

/** Solo páginas de contenido editorial: blog y guías (incluye detalle y listado). */
function isTrafficRoute(pathname: string): boolean {
  return /^\/(blog|guias)(\/|$)/.test(pathname);
}

export default function AdSlot({
  slot = 'in-article',
  format = 'auto',
  lang = 'es',
  labelEs = 'Publicidad',
  labelEn = 'Advertisement',
}: Props) {
  const [allowed, setAllowed] = useState(false);
  const [visible, setVisible] = useState(false);
  const pushedRef = useRef(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setAllowed(ADS_ENABLED && isTrafficRoute(window.location.pathname));
  }, []);

  useEffect(() => {
    if (!allowed || !ref.current || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [allowed]);

  useEffect(() => {
    if (!allowed || !visible || !ADSENSE_CLIENT_ID || pushedRef.current) return;
    pushedRef.current = true;
    let cancelled = false;

    ensureAdSenseScript(ADSENSE_CLIENT_ID).then(() => {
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

  const label = lang === 'en' ? labelEn : labelEs;

  return (
    <aside
      ref={ref}
      data-ad-slot={slot}
      aria-label={label}
      className="w-full my-8 min-h-[250px] md:min-h-[90px] lg:min-h-[280px] flex flex-col items-center justify-center border border-white/10 bg-white/[0.02] rounded-sm overflow-hidden"
    >
      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-stone-500 py-1 select-none">
        {label}
      </span>
      {visible && ADSENSE_CLIENT_ID ? (
        <ins
          className="adsbygoogle"
          style={{ display: 'block', width: '100%' }}
          data-ad-client={ADSENSE_CLIENT_ID}
          data-ad-slot={slot}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      ) : visible ? (
        <div className="text-center px-4 pb-2">
          <span className="block text-[11px] text-stone-500">
            {import.meta.env.DEV ? 'AdSlot listo (configura VITE_ADSENSE_CLIENT_ID)' : ''}
          </span>
        </div>
      ) : null}
    </aside>
  );
}
