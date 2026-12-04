/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * NativeConversionCard — tarjeta nativa al cierre de artículos y guías.
 * Para guías de trámites de Bolivia el CTA principal es la App móvil de
 * Trámites Bolivia (lista de espera / acceso anticipado), no productos ni
 * servicios comerciales. Para artículos de blog no-guía se mantiene una
 * sugerencia discreta de servicios.
 */
import React from 'react';
import { ArrowRight, Sparkles, Phone, AlertCircle } from 'lucide-react';
import { PortfolioEvents } from '../lib/analytics';

interface Props {
  lang: 'es' | 'en';
  title: string;
  category?: string;
  isGuide?: boolean;
}

interface AppCta {
  kind: 'app';
  href: string;
  labelEs: string;
  labelEn: string;
  copyEs: string;
  copyEn: string;
  headingEs: string;
  headingEn: string;
}

interface ServiceCta {
  kind: 'service';
  href: string;
  labelEs: string;
  labelEn: string;
  isStore: boolean;
}

type CtaDestination = AppCta | ServiceCta;

/** Destino contextual. Guías de trámites → App móvil de Trámites Bolivia. */
export function serviceForPost(title: string, isGuide: boolean): CtaDestination {
  const t = (title || '').toLowerCase();
  const has = (...words: string[]) => words.some(w => t.includes(w));

  // Trámites en Bolivia → App móvil Radar Trámites Bolivia (embudo principal).
  if (isGuide) {
    return {
      kind: 'app',
      href: '/app-tramites-bolivia',
      labelEs: 'Radar Trámites Bolivia',
      labelEn: 'Radar Bolivia Procedures',
      headingEs: 'Recibe alertas de tus trámites en el móvil',
      headingEn: 'Get procedure alerts on your phone',
      copyEs: 'Únete al acceso anticipado de Radar Trámites Bolivia: te avisamos cuando inicien o estén por vencer plazos de SOAT, licencia, cédula, pasaporte, impuestos y más. Nunca más pagues multas por olvidar una fecha.',
      copyEn: 'Join early access to Radar Trámites Bolivia: we alert you when deadlines start or are about to expire for SOAT, license, ID card, passport, taxes and more. Never pay fines for forgetting a date again.',
    };
  }
  // Guiones, hooks y Reels → pack de guiones (sutil, solo en artículos de blog).
  if (has('guion', 'guión', 'hook', 'script', 'reel', 'viral', 'copy')) {
    return { kind: 'service', href: '/tienda/pack-guiones-hooks-reels', labelEs: 'Pack de Guiones y Hooks', labelEn: 'Scripts & Hooks Pack', isStore: true };
  }
  // Color, LUTs y corrección → pack de LUTs.
  if (has('lut', 'color', 'colorización', 'gradación', 'corrección de color', 'davinci', 'premiere')) {
    return { kind: 'service', href: '/tienda/pack-luts-cinematograficos', labelEs: 'Pack de LUTs', labelEn: 'LUTs Pack', isStore: true };
  }
  // El resto enlaza a servicios reales (discreto, sin presión).
  if (has('ia', 'inteligencia artificial', 'ai', 'motion', 'animacion', 'animación')) {
    return { kind: 'service', href: '/servicios/animacion-ia', labelEs: 'Animación con IA', labelEn: 'AI animation', isStore: false };
  }
  if (has('edicion', 'edición', 'montaje', 'editing')) {
    return { kind: 'service', href: '/servicios/edicion-preexistente', labelEs: 'Edición de video', labelEn: 'Video editing', isStore: false };
  }
  if (has('foto', 'camara', 'cámara', 'luz', 'iluminacion', 'iluminación', 'photography')) {
    return { kind: 'service', href: '/servicios/cobertura-fotografica', labelEs: 'Cobertura fotográfica', labelEn: 'Photo coverage', isStore: false };
  }
  if (has('documental', 'reportaje', 'cobertura', 'periodism', 'documentary')) {
    return { kind: 'service', href: '/servicios/reportaje-impacto', labelEs: 'Reportajes de impacto', labelEn: 'Impact reportages', isStore: false };
  }
  return { kind: 'service', href: '/servicios/plan-capsulas-difusion', labelEs: 'Cápsulas y difusión', labelEn: 'Short-form video & distribution', isStore: false };
}

export default function NativeConversionCard({ lang, title, category, isGuide }: Props) {
  const es = lang === 'es';
  const cta = serviceForPost(title, Boolean(isGuide));

  let heading: string;
  let copy: string;
  let label: string;
  let href: string;
  let isApp = false;
  let isStore = false;

  if (cta.kind === 'app') {
    isApp = true;
    href = cta.href;
    label = es ? cta.labelEs : cta.labelEn;
    heading = es ? cta.headingEs : cta.headingEn;
    copy = es ? cta.copyEs : cta.copyEn;
  } else {
    isStore = cta.isStore;
    href = cta.href;
    label = es ? cta.labelEs : cta.labelEn;
    heading = es ? 'Lleva esto a tu marca' : 'Put this to work for your brand';
    copy = es
      ? `Trabajo de forma personalizada en La Paz y todo Bolivia. Cotiza ${cta.labelEs.toLowerCase()} con precios claros y entrega en 3 a 5 días.`
      : `I work one-on-one in La Paz and across Bolivia. Quote ${cta.labelEn.toLowerCase()} with clear prices and a 3 to 5 day turnaround.`;
  }

  return (
    <aside className="mt-10 bg-gold/[0.04] border border-gold/25 rounded-sm p-5 md:p-6 space-y-4">
      <span className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gold">
        <Sparkles className="w-3.5 h-3.5" />
        {es ? 'Recomendado para ti' : 'Recommended for you'}
      </span>
      <div className="space-y-2">
        <h3 className="text-lg font-bold text-white font-display">{heading}</h3>
        <p className="text-sm text-stone-300 leading-relaxed">{copy}</p>
      </div>
      {isApp ? (
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={href}
            onClick={() => PortfolioEvents.viewItem(label)}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 bg-[#25D366] hover:bg-[#1ebe5b] text-black font-bold rounded-sm transition-colors"
          >
            <Phone className="w-4 h-4" />
            {es ? 'Unirme al acceso anticipado' : 'Join early access'}
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={href}
            className="text-xs font-mono font-bold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors"
          >
            {es ? 'Más sobre la App →' : 'More about the App →'}
          </a>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={href}
            onClick={() => isStore ? PortfolioEvents.viewItem(label) : PortfolioEvents.selectService(label, undefined)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold hover:bg-gold-hover text-black font-bold rounded-sm transition-colors"
          >
            {es
              ? (isStore ? `Ver ${label.toLowerCase()}` : `Cotizar ${label.toLowerCase()}`)
              : (isStore ? `View ${label.toLowerCase()}` : `Quote ${label.toLowerCase()}`)}
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={isStore ? '/tienda' : '/servicios'}
            className="text-xs font-mono font-bold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors"
          >
            {isStore
              ? (es ? 'Ver toda la tienda →' : 'See the whole store →')
              : (es ? 'Ver todos los servicios →' : 'See all services →')}
          </a>
        </div>
      )}
      {!isApp && category && (
        <p className="text-[10px] font-mono text-stone-500">
          {es ? 'Relacionado con' : 'Related to'}: {category}
        </p>
      )}
      {isApp && (
        <p className="text-[10px] font-mono text-stone-500 flex items-center gap-1.5">
          <AlertCircle className="w-3 h-3 text-stone-500" />
          {es ? 'La App es un proyecto independiente; no representa a entidades estatales de Bolivia.' : 'The App is an independent project; it does not represent Bolivian public entities.'}
        </p>
      )}
    </aside>
  );
}
